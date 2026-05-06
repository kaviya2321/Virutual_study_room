# Unit 1: Foundation & Auth — Frontend Components

## Component Hierarchy

```
App
├── AuthProvider                    (AuthContext — user, token, login/logout/register)
│   └── SocketProvider              (SocketContext — socket instance)
│       └── Router
│           ├── PublicLayout        (Navbar + Outlet for public pages)
│           │   ├── LandingPage
│           │   │   ├── HeroSection
│           │   │   ├── FeaturesSection
│           │   │   ├── TestimonialsSection
│           │   │   ├── StatsSection
│           │   │   └── Footer
│           │   ├── LoginPage
│           │   │   └── LoginForm
│           │   ├── RegisterPage
│           │   │   └── RegisterForm
│           │   ├── ForgotPasswordPage
│           │   │   └── ForgotPasswordForm
│           │   └── ResetPasswordPage
│           │       └── ResetPasswordForm
│           └── PrivateRoute        (redirects to /login if not authenticated)
│               └── AppLayout       (Navbar + Sidebar + Outlet for protected pages)
│                   └── [other pages — Units 2–6]
```

---

## Component Specs

### AuthProvider
**State**: `{ user, token, isLoading }`
**Actions**: `login(email, password)`, `register(username, email, password)`, `logout()`
**Behavior**: Reads token from localStorage on mount; validates by calling GET /api/auth/me; sets user state

### SocketProvider
**State**: `{ socket, connected }`
**Behavior**: Creates Socket.IO client on mount with JWT auth handshake; reconnects on token change; disconnects on logout

### Navbar (shared)
**Props**: none (reads AuthContext)
**State**: `{ mobileMenuOpen }`
**Behavior**: Shows Login/Register when unauthenticated; shows avatar + username + logout when authenticated; collapses to hamburger on mobile (< 768px)

### LandingPage
**State**: none (static content)
**Sections**: HeroSection, FeaturesSection, TestimonialsSection, StatsSection, Footer
**Animations**: Framer Motion fade-in on scroll for each section

### HeroSection
**Props**: none
**Behavior**: "Start Studying" button → if authenticated navigate to /dashboard, else navigate to /register
**Animation**: Animated SVG study illustration (CSS keyframe float animation)

### LoginForm
**State**: `{ email, password, error, isLoading }`
**Validation**: email required + valid format; password required
**On submit**: calls `auth.login()` → on success navigate to /dashboard; on error show inline error
**Links**: "Forgot password?" → /forgot-password; "Register" → /register

### RegisterForm
**State**: `{ username, email, password, confirmPassword, error, isLoading }`
**Validation**: username 3–50 chars alphanumeric; email valid; password min 8; confirmPassword matches
**On submit**: calls `auth.register()` → on success navigate to /dashboard; on error show inline error

### ForgotPasswordForm
**State**: `{ email, submitted, error, isLoading }`
**Validation**: email required + valid format
**On submit**: calls POST /api/auth/forgot-password → always shows success message (no enumeration)

### ResetPasswordForm
**State**: `{ password, confirmPassword, error, success, isLoading }`
**Reads**: token from URL query param (?token=...)
**Validation**: password min 8; confirmPassword matches
**On submit**: calls POST /api/auth/reset-password → on success show "Password reset! Login now" + link

### PrivateRoute
**Props**: `{ children }`
**Behavior**: If `!isAuthenticated && !isLoading` → redirect to /login with `state.from` for post-login redirect

---

## Form Validation Rules (client-side)

| Field | Rule | Error Message |
|---|---|---|
| username | 3–50 chars, /^[a-zA-Z0-9_]+$/ | "Username must be 3–50 alphanumeric characters" |
| email | valid email regex | "Please enter a valid email address" |
| password | min 8 chars | "Password must be at least 8 characters" |
| confirmPassword | matches password | "Passwords do not match" |

---

## API Integration Points

| Component | Endpoint | Method |
|---|---|---|
| RegisterForm | /api/auth/register | POST |
| LoginForm | /api/auth/login | POST |
| AuthProvider (init) | /api/auth/me | GET |
| ForgotPasswordForm | /api/auth/forgot-password | POST |
| ResetPasswordForm | /api/auth/reset-password | POST |
| Navbar logout | /api/auth/logout | POST |
