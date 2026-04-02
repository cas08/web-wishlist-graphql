import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import crypto from 'crypto';
import { env } from '../config/env.js';
import { userRepository, type UserRow } from '../repositories/user.repository.js';
import { tokenRepository } from '../repositories/token.repository.js';
import { emailService } from './email.service.js';
import { AppError } from '../middleware/error.middleware.js';
import type { User, UpdateProfileInput } from '@resource-center/shared';

function toPublicUser(row: UserRow): User {
  return {
    id: row.id,
    email: row.email,
    full_name: row.full_name,
    description: row.description ?? undefined,
    is_active: row.is_active,
    role: row.role as User['role'],
    email_confirmed: row.email_confirmed,
    created_at: row.created_at,
  };
}

function signAccessToken(userId: string, role: string): string {
  return jwt.sign({ userId, role }, env.JWT_SECRET as jwt.Secret, {
    expiresIn: env.JWT_EXPIRES_IN as unknown as number,
  });
}

function signRefreshToken(userId: string, role: string): string {
  return jwt.sign({ userId, role }, env.JWT_REFRESH_SECRET as jwt.Secret, {
    expiresIn: env.JWT_REFRESH_EXPIRES_IN as unknown as number,
  });
}

export const authService = {
  async register(input: { full_name: string; email: string; password: string }): Promise<User> {
    const existing = await userRepository.findByEmail(input.email);
    if (existing) {
      throw new AppError(409, 'Email already registered');
    }

    const password_hash = await bcrypt.hash(input.password, 12);
    const user = await userRepository.create({
      email: input.email,
      full_name: input.full_name,
      password_hash,
    });

    const token = crypto.randomUUID();
    const expires_at = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString();
    await tokenRepository.create({ user_id: user.id, token, type: 'verify', expires_at });
    await emailService.sendVerificationEmail(user.email, token);

    return toPublicUser(user);
  },

  async verifyEmail(token: string): Promise<void> {
    const row = await tokenRepository.findByToken(token);
    if (!row || row.type !== 'verify') {
      throw new AppError(400, 'Invalid or expired verification token');
    }
    if (new Date(row.expires_at) < new Date()) {
      throw new AppError(400, 'Verification token expired');
    }

    await userRepository.confirmEmail(row.user_id);
    await tokenRepository.markUsed(row.id);
  },

  async login(
    email: string,
    password: string,
  ): Promise<{ user: User; accessToken: string; refreshToken: string }> {
    const row = await userRepository.findByEmail(email);
    if (!row) {
      throw new AppError(401, 'Invalid email or password');
    }
    if (!row.email_confirmed) {
      throw new AppError(403, 'Please verify your email before logging in');
    }
    if (!row.is_active) {
      throw new AppError(403, 'Account is deactivated');
    }

    const valid = await bcrypt.compare(password, row.password_hash);
    if (!valid) {
      throw new AppError(401, 'Invalid email or password');
    }

    const accessToken = signAccessToken(row.id, row.role);
    const refreshToken = signRefreshToken(row.id, row.role);

    return { user: toPublicUser(row), accessToken, refreshToken };
  },

  async refresh(refreshToken: string): Promise<{ accessToken: string }> {
    try {
      const payload = jwt.verify(refreshToken, env.JWT_REFRESH_SECRET) as {
        userId: string;
        role: string;
      };
      const user = await userRepository.findById(payload.userId);
      if (!user || !user.is_active) throw new AppError(401, 'User not found or deactivated');
      const accessToken = signAccessToken(user.id, user.role);
      return { accessToken };
    } catch (err) {
      if (err instanceof AppError) throw err;
      throw new AppError(401, 'Invalid or expired refresh token');
    }
  },

  async me(userId: string): Promise<User> {
    const row = await userRepository.findById(userId);
    if (!row) {
      throw new AppError(404, 'User not found');
    }
    return toPublicUser(row);
  },

  async updateProfile(userId: string, input: UpdateProfileInput): Promise<User> {
    const row = await userRepository.findById(userId);
    if (!row) {
      throw new AppError(404, 'User not found');
    }
    const updated = await userRepository.update(userId, {
      full_name: input.full_name,
      description: input.description || null,
    });
    return toPublicUser(updated);
  },

  async changePassword(userId: string, currentPassword: string, newPassword: string): Promise<void> {
    const row = await userRepository.findById(userId);
    if (!row) {
      throw new AppError(404, 'User not found');
    }
    const valid = await bcrypt.compare(currentPassword, row.password_hash);
    if (!valid) {
      throw new AppError(400, 'Current password is incorrect');
    }
    const password_hash = await bcrypt.hash(newPassword, 12);
    await userRepository.update(userId, { password_hash });
  },

  async forgotPassword(email: string): Promise<void> {
    const row = await userRepository.findByEmail(email);
    // Always return silently to avoid user enumeration
    if (!row || !row.email_confirmed || !row.is_active) return;

    const token = crypto.randomUUID();
    const expires_at = new Date(Date.now() + 60 * 60 * 1000).toISOString(); // 1 hour
    await tokenRepository.create({ user_id: row.id, token, type: 'reset', expires_at });
    await emailService.sendPasswordResetEmail(row.email, token);
  },

  async resetPassword(token: string, newPassword: string): Promise<void> {
    const row = await tokenRepository.findByToken(token);
    if (!row || row.type !== 'reset') {
      throw new AppError(400, 'Invalid or expired reset token');
    }
    if (new Date(row.expires_at) < new Date()) {
      throw new AppError(400, 'Reset token has expired');
    }

    const password_hash = await bcrypt.hash(newPassword, 12);
    await userRepository.update(row.user_id, { password_hash });
    await tokenRepository.markUsed(row.id);
  },
};
