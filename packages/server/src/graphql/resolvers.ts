import { authService } from '../services/auth.service.js';
import { wishlistService } from '../services/wishlist.service.js';
import { wishitemService } from '../services/wishitem.service.js';
import { reservationService } from '../services/reservation.service.js';
import { adminService } from '../services/admin.service.js';
import { env } from '../config/env.js';
import { AppError } from '../middleware/error.middleware.js';

interface GqlContext {
  user: { userId: string; role: string } | null;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  res: any;
}

const COOKIE_OPTIONS = {
  httpOnly: true,
  secure: env.NODE_ENV === 'production',
  sameSite: 'lax' as const,
  path: '/',
};

function requireAuth(ctx: GqlContext) {
  if (!ctx.user) throw new AppError(401, 'Unauthorized');
  return ctx.user;
}

function requireAdmin(ctx: GqlContext) {
  const user = requireAuth(ctx);
  if (user.role !== 'admin') throw new AppError(403, 'Forbidden: admin access required');
  return user;
}

export const resolvers = {
  Query: {
    wishlists: async (_: unknown, args: { search?: string }) => {
      return wishlistService.getPublic({ search: args.search });
    },

    wishlist: async (_: unknown, args: { id: string }) => {
      return wishlistService.getById(args.id);
    },

    myWishlists: async (_: unknown, __: unknown, ctx: GqlContext) => {
      const user = requireAuth(ctx);
      return wishlistService.getByUser(user.userId);
    },

    wishItems: async (_: unknown, args: { wishlistId: string }) => {
      return wishitemService.getByWishlistId(args.wishlistId);
    },

    me: async (_: unknown, __: unknown, ctx: GqlContext) => {
      const user = requireAuth(ctx);
      return authService.me(user.userId);
    },

    // Admin
    adminUsers: async (_: unknown, args: { search?: string }, ctx: GqlContext) => {
      requireAdmin(ctx);
      return adminService.getUsers(args.search);
    },

    adminWishlists: async (_: unknown, args: { search?: string }, ctx: GqlContext) => {
      requireAdmin(ctx);
      return adminService.getWishlists(args.search);
    },
  },

  Mutation: {
    // Auth
    register: async (_: unknown, args: { input: { full_name: string; email: string; password: string } }) => {
      const user = await authService.register(args.input);
      return { user, accessToken: '' };
    },

    login: async (_: unknown, args: { email: string; password: string }, ctx: GqlContext) => {
      const result = await authService.login(args.email, args.password);

      ctx.res.cookie('accessToken', result.accessToken, {
        ...COOKIE_OPTIONS,
        maxAge: 15 * 60 * 1000,
      });
      ctx.res.cookie('refreshToken', result.refreshToken, {
        ...COOKIE_OPTIONS,
        maxAge: 7 * 24 * 60 * 60 * 1000,
      });

      return { user: result.user, accessToken: result.accessToken };
    },

    logout: async (_: unknown, __: unknown, ctx: GqlContext) => {
      ctx.res.clearCookie('accessToken', COOKIE_OPTIONS);
      ctx.res.clearCookie('refreshToken', COOKIE_OPTIONS);
      return true;
    },

    refresh: async (_: unknown, __: unknown, ctx: GqlContext) => {
      const token = (ctx.res.req as any).cookies?.refreshToken;
      if (!token) throw new AppError(401, 'No refresh token');
      const { accessToken } = await authService.refresh(token);

      ctx.res.cookie('accessToken', accessToken, {
        ...COOKIE_OPTIONS,
        maxAge: 15 * 60 * 1000,
      });

      return { accessToken };
    },

    verifyEmail: async (_: unknown, args: { token: string }) => {
      await authService.verifyEmail(args.token);
      return { message: 'Email verified successfully' };
    },

    updateProfile: async (_: unknown, args: { input: { full_name: string; description?: string } }, ctx: GqlContext) => {
      const user = requireAuth(ctx);
      return authService.updateProfile(user.userId, args.input);
    },

    changePassword: async (_: unknown, args: { currentPassword: string; newPassword: string }, ctx: GqlContext) => {
      const user = requireAuth(ctx);
      await authService.changePassword(user.userId, args.currentPassword, args.newPassword);
      return { message: 'Password changed successfully' };
    },

    forgotPassword: async (_: unknown, args: { email: string }) => {
      await authService.forgotPassword(args.email);
      return { message: 'If this email is registered, you will receive a reset link shortly.' };
    },

    resetPassword: async (_: unknown, args: { token: string; newPassword: string }) => {
      await authService.resetPassword(args.token, args.newPassword);
      return { message: 'Password reset successfully. You can now log in.' };
    },

    // Wishlists
    createWishlist: async (_: unknown, args: { input: any }, ctx: GqlContext) => {
      const user = requireAuth(ctx);
      return wishlistService.create(user.userId, args.input);
    },

    updateWishlist: async (_: unknown, args: { id: string; input: any }, ctx: GqlContext) => {
      const user = requireAuth(ctx);
      return wishlistService.update(args.id, user.userId, args.input);
    },

    deleteWishlist: async (_: unknown, args: { id: string }, ctx: GqlContext) => {
      const user = requireAuth(ctx);
      await wishlistService.delete(args.id, user.userId);
      return true;
    },

    toggleWishlist: async (_: unknown, args: { id: string }, ctx: GqlContext) => {
      const user = requireAuth(ctx);
      return wishlistService.toggle(args.id, user.userId);
    },

    // Wish items
    addWishItem: async (_: unknown, args: { wishlistId: string; input: any }, ctx: GqlContext) => {
      const user = requireAuth(ctx);
      return wishitemService.create(args.wishlistId, user.userId, args.input);
    },

    updateWishItem: async (
      _: unknown,
      args: { id: string; wishlistId: string; input: any },
      ctx: GqlContext,
    ) => {
      const user = requireAuth(ctx);
      return wishitemService.update(args.id, args.wishlistId, user.userId, args.input);
    },

    deleteWishItem: async (
      _: unknown,
      args: { id: string; wishlistId: string },
      ctx: GqlContext,
    ) => {
      const user = requireAuth(ctx);
      await wishitemService.delete(args.id, args.wishlistId, user.userId);
      return true;
    },

    toggleWishItem: async (
      _: unknown,
      args: { id: string; wishlistId: string },
      ctx: GqlContext,
    ) => {
      const user = requireAuth(ctx);
      return wishitemService.toggle(args.id, args.wishlistId, user.userId);
    },

    // Reservations
    reserveItem: async (
      _: unknown,
      args: { itemId: string; input: { reserver_name: string; note?: string; is_anonymous?: boolean } },
      ctx: GqlContext,
    ) => {
      return reservationService.reserve(args.itemId, args.input, ctx.user?.userId);
    },

    cancelReservation: async (_: unknown, args: { itemId: string }, ctx: GqlContext) => {
      const user = requireAuth(ctx);
      await reservationService.cancel(args.itemId, user.userId);
      return true;
    },

    // Admin
    adminToggleUser: async (_: unknown, args: { id: string }, ctx: GqlContext) => {
      requireAdmin(ctx);
      return adminService.toggleUser(args.id);
    },

    adminToggleWishlist: async (_: unknown, args: { id: string }, ctx: GqlContext) => {
      requireAdmin(ctx);
      return adminService.toggleWishlist(args.id);
    },

    adminDeleteWishlist: async (_: unknown, args: { id: string }, ctx: GqlContext) => {
      requireAdmin(ctx);
      await adminService.deleteWishlist(args.id);
      return true;
    },

    adminCancelReservation: async (_: unknown, args: { itemId: string }, ctx: GqlContext) => {
      requireAdmin(ctx);
      await adminService.cancelReservation(args.itemId);
      return true;
    },
  },

  Wishlist: {
    items: async (parent: { id: string }) => {
      return wishitemService.getByWishlistId(parent.id);
    },
  },
};
