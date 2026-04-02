import { Router } from 'express';
import { authController } from '../controllers/auth.controller.js';
import { authMiddleware } from '../middleware/auth.middleware.js';
import { validate } from '../middleware/validate.middleware.js';
import { RegisterSchema, LoginSchema, UpdateProfileSchema, ChangePasswordSchema, ForgotPasswordSchema, ResetPasswordSchema } from '@resource-center/shared';

const router = Router();

router.post('/register', validate(RegisterSchema), authController.register);
router.get('/verify-email', authController.verifyEmail);
router.post('/login', validate(LoginSchema), authController.login);
router.post('/logout', authController.logout);
router.post('/refresh', authController.refresh);
router.get('/me', authMiddleware, authController.me);
router.put('/profile', authMiddleware, validate(UpdateProfileSchema), authController.updateProfile);
router.put('/password', authMiddleware, validate(ChangePasswordSchema), authController.changePassword);
router.post('/forgot-password', validate(ForgotPasswordSchema), authController.forgotPassword);
router.post('/reset-password', validate(ResetPasswordSchema), authController.resetPassword);

export const authRoutes = router;
