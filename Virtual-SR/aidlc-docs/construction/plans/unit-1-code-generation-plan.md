# Unit 1: Foundation & Auth — Code Generation Plan

## Unit Context
- **Stories**: 1.1, 1.2, 1.3, 1.4, 1.5, 2.1, 2.2, 2.3
- **Output locations**: `focushub/client/` (React), `focushub/server/` (Express)
- **Dependencies**: None (base unit)

## Execution Checklist

- [x] Step 1: Create monorepo root — `focushub/` with `docker-compose.yml`, `README.md`, `.gitignore`
- [x] Step 2: Scaffold server — `package.json`, `src/app.js`, `src/config/`, `src/middleware/`, `src/routes/`, `src/controllers/`, `src/services/`, `src/repositories/`, `src/socket/`, `src/utils/`, `prisma/schema.prisma`, `server/.env.example`
- [x] Step 3: Scaffold client — Vite React project structure, `tailwind.config.js`, `src/context/`, `src/services/`, `src/hooks/`, `src/pages/`, `src/components/`, `src/utils/`, `client/.env.example`
- [x] Step 4: `prisma/schema.prisma` — all 7 models
- [x] Step 5: `src/config/database.js`
- [x] Step 6: `src/config/logger.js`
- [x] Step 7: `src/middleware/errorHandler.js`
- [x] Step 8: `src/middleware/auth.js`
- [x] Step 9: `src/middleware/validate.js`
- [x] Step 10: `src/middleware/rateLimiter.js`
- [x] Step 11: `src/middleware/requestId.js`
- [x] Step 12: `src/app.js`
- [x] Step 13: `src/utils/jwt.js`
- [x] Step 14: `src/utils/crypto.js`
- [x] Step 15: `src/utils/levelUtils.js`
- [x] Step 16: `src/config/resend.js`
- [x] Step 17: `src/services/emailService.js`
- [x] Step 18: `src/repositories/userRepository.js`
- [x] Step 19: `src/services/authService.js`
- [x] Step 20: `src/controllers/authController.js`
- [x] Step 21: `src/routes/auth.routes.js`
- [x] Step 22: `src/routes/health.routes.js`
- [x] Step 23: `src/controllers/userController.js`
- [x] Step 24: `src/routes/user.routes.js`
- [x] Step 25: client `package.json`
- [x] Step 26: `client/src/main.jsx`
- [x] Step 27: `client/src/App.jsx`
- [x] Step 28: `client/src/services/api.js`
- [x] Step 29: `client/src/context/AuthContext.jsx`
- [x] Step 30: `client/src/context/SocketContext.jsx`
- [x] Step 31: `client/src/components/layout/Navbar.jsx`
- [x] Step 32: `client/src/components/layout/PublicLayout.jsx`
- [x] Step 33: `client/src/components/layout/AppLayout.jsx`
- [x] Step 34: `client/src/components/layout/PrivateRoute.jsx`
- [x] Step 35: `client/src/components/ui/Button.jsx`
- [x] Step 36: `client/src/components/ui/Input.jsx`
- [x] Step 37: `client/src/components/ui/Card.jsx`
- [x] Step 38: `client/src/components/ui/LoadingSpinner.jsx`
- [x] Step 39: Toast setup in main.jsx
- [x] Step 40: `client/src/pages/LoginPage.jsx`
- [x] Step 41: `client/src/pages/RegisterPage.jsx`
- [x] Step 42: `client/src/pages/ForgotPasswordPage.jsx`
- [x] Step 43: `client/src/pages/ResetPasswordPage.jsx`
- [x] Step 44: `client/src/pages/LandingPage.jsx`
- [x] Step 45: `client/src/components/landing/HeroSection.jsx`
- [x] Step 46: `client/src/components/landing/FeaturesSection.jsx`
- [x] Step 47: `client/src/components/landing/TestimonialsSection.jsx`
- [x] Step 48: `client/src/components/landing/StatsSection.jsx`
- [x] Step 49: `client/src/components/landing/Footer.jsx`
- [x] Step 50: `focushub/docker-compose.yml`
- [x] Step 51: `focushub/server/.env.example`
- [x] Step 52: `focushub/client/.env.example`
- [x] Step 53: `focushub/README.md`

## Story Traceability
- [x] Story 1.1 (Register) → Steps 18, 19, 20, 21, 41
- [x] Story 1.2 (Login) → Steps 13, 18, 19, 20, 21, 40
- [x] Story 1.3 (Logout) → Steps 29, 31
- [x] Story 1.4 (Forgot Password) → Steps 16, 17, 19, 20, 21, 42, 43
- [x] Story 1.5 (Protected Routes) → Steps 8, 34
- [x] Story 2.1 (Landing Hero) → Steps 44, 45
- [x] Story 2.2 (Navbar) → Steps 31, 32, 33
- [x] Story 2.3 (Features/Testimonials) → Steps 46, 47
