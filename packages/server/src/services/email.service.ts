import { transporter } from '../config/mailer.js';
import { env } from '../config/env.js';

export const emailService = {
  async sendVerificationEmail(to: string, token: string): Promise<void> {
    const verifyUrl = `${env.CLIENT_URL}/verify-email?token=${token}`;

    await transporter.sendMail({
      from: env.EMAIL_FROM,
      to,
      subject: 'Verify your email — Wishlist Platform',
      html: `
        <h2>Welcome!</h2>
        <p>Click the link below to verify your email address:</p>
        <a href="${verifyUrl}">${verifyUrl}</a>
        <p>This link expires in 24 hours.</p>
      `,
    });
  },

  async sendPasswordResetEmail(to: string, token: string): Promise<void> {
    const resetUrl = `${env.CLIENT_URL}/reset-password?token=${token}`;

    await transporter.sendMail({
      from: env.EMAIL_FROM,
      to,
      subject: 'Reset your password — Wishlist Platform',
      html: `
        <h2>Password Reset</h2>
        <p>Click the link below to reset your password:</p>
        <a href="${resetUrl}">${resetUrl}</a>
        <p>This link expires in 1 hour.</p>
      `,
    });
  },
};
