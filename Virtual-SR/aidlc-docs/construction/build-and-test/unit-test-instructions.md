# Unit Test Instructions — FocusHub

## Testing Stack

| Layer | Framework | Notes |
|---|---|---|
| Server unit tests | Vitest + supertest | Fast, ESM-compatible |
| Client unit tests | Vitest + React Testing Library | Vite-native |
| Mocking | vi.mock() | Built into Vitest |

## Install Test Dependencies

### Server

```bash
cd server
npm install --save-dev vitest supertest @vitest/coverage-v8
```

Add to `server/package.json` scripts:
```json
"test": "vitest run",
"test:watch": "vitest",
"test:coverage": "vitest run --coverage"
```

### Client

```bash
cd client
npm install --save-dev vitest @vitest/coverage-v8 @testing-library/react @testing-library/jest-dom @testing-library/user-event jsdom
```

Add to `client/package.json` scripts:
```json
"test": "vitest run",
"test:watch": "vitest",
"test:coverage": "vitest run --coverage"
```

Add `client/vitest.config.js`:
```js
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/test/setup.js'],
  },
});
```

Add `client/src/test/setup.js`:
```js
import '@testing-library/jest-dom';
```

## Key Unit Test Scenarios

### Server — Auth Service

```js
// server/src/services/__tests__/authService.test.js
import { describe, it, expect, vi, beforeEach } from 'vitest';
import * as authService from '../authService';
import * as userRepo from '../../repositories/userRepository';
import bcrypt from 'bcryptjs';

vi.mock('../../repositories/userRepository');
vi.mock('bcryptjs');

describe('authService.register', () => {
  it('throws 409 when email already exists', async () => {
    userRepo.findByEmail.mockResolvedValue({ id: 1, email: 'test@test.com' });
    await expect(authService.register({ username: 'u', email: 'test@test.com', password: 'pass1234' }))
      .rejects.toMatchObject({ status: 409 });
  });

  it('hashes password with bcrypt cost 12', async () => {
    userRepo.findByEmail.mockResolvedValue(null);
    userRepo.findByUsername.mockResolvedValue(null);
    userRepo.create.mockResolvedValue({ id: 1, username: 'u', email: 'e@e.com', xpPoints: 0 });
    bcrypt.hash.mockResolvedValue('hashed');
    await authService.register({ username: 'u', email: 'e@e.com', password: 'pass1234' });
    expect(bcrypt.hash).toHaveBeenCalledWith('pass1234', 12);
  });
});

describe('authService.login', () => {
  it('always calls bcrypt.compare even when user not found (timing attack prevention)', async () => {
    userRepo.findByEmail.mockResolvedValue(null);
    bcrypt.compare.mockResolvedValue(false);
    await expect(authService.login({ email: 'x@x.com', password: 'pass' }))
      .rejects.toMatchObject({ status: 401 });
    expect(bcrypt.compare).toHaveBeenCalled();
  });
});
```

### Server — Level Utils

```js
// server/src/utils/__tests__/levelUtils.test.js
import { describe, it, expect } from 'vitest';
import { computeLevel } from '../levelUtils';

describe('computeLevel', () => {
  it.each([
    [0,    1, 'Beginner'],
    [99,   1, 'Beginner'],
    [100,  2, 'Focused'],
    [300,  3, 'Scholar'],
    [700,  4, 'Master'],
    [1500, 5, 'Legend'],
    [9999, 5, 'Legend'],
  ])('xp=%i → level %i (%s)', (xp, level, name) => {
    const result = computeLevel(xp);
    expect(result.level).toBe(level);
    expect(result.name).toBe(name);
  });
});
```

### Server — Crypto Utils

```js
// server/src/utils/__tests__/crypto.test.js
import { describe, it, expect } from 'vitest';
import { generateResetToken, hashToken } from '../crypto';

describe('crypto utils', () => {
  it('generateResetToken returns 64-char hex string', () => {
    const token = generateResetToken();
    expect(token).toMatch(/^[a-f0-9]{64}$/);
  });

  it('hashToken produces consistent SHA-256 hash', () => {
    const raw = 'test-token-123';
    expect(hashToken(raw)).toBe(hashToken(raw));
    expect(hashToken(raw)).toHaveLength(64);
  });

  it('different tokens produce different hashes', () => {
    expect(hashToken('token-a')).not.toBe(hashToken('token-b'));
  });
});
```

### Client — LoginPage

```jsx
// client/src/pages/__tests__/LoginPage.test.jsx
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { vi } from 'vitest';
import LoginPage from '../LoginPage';
import { AuthContext } from '../../context/AuthContext';

const mockLogin = vi.fn();
const wrapper = ({ children }) => (
  <AuthContext.Provider value={{ login: mockLogin, isAuthenticated: false, isLoading: false }}>
    <MemoryRouter>{children}</MemoryRouter>
  </AuthContext.Provider>
);

describe('LoginPage', () => {
  it('renders login form', () => {
    render(<LoginPage />, { wrapper });
    expect(screen.getByTestId('login-form')).toBeInTheDocument();
    expect(screen.getByTestId('login-email-input')).toBeInTheDocument();
    expect(screen.getByTestId('login-password-input')).toBeInTheDocument();
  });

  it('shows validation error for empty email', async () => {
    render(<LoginPage />, { wrapper });
    fireEvent.click(screen.getByTestId('login-submit-btn'));
    await waitFor(() => {
      expect(screen.getByText(/email is required/i)).toBeInTheDocument();
    });
  });

  it('calls login with correct credentials', async () => {
    mockLogin.mockResolvedValue({});
    render(<LoginPage />, { wrapper });
    fireEvent.change(screen.getByTestId('login-email-input'), { target: { value: 'test@test.com' } });
    fireEvent.change(screen.getByTestId('login-password-input'), { target: { value: 'password123' } });
    fireEvent.click(screen.getByTestId('login-submit-btn'));
    await waitFor(() => {
      expect(mockLogin).toHaveBeenCalledWith('test@test.com', 'password123');
    });
  });
});
```

### Client — PomodoroTimer

```jsx
// client/src/components/timer/__tests__/PomodoroTimer.test.jsx
import { render, screen } from '@testing-library/react';
import { vi } from 'vitest';
import PomodoroTimer from '../PomodoroTimer';

vi.mock('../../../hooks/useTimer', () => ({
  useTimer: () => ({
    mode: 'focus', timeLeft: 1500, isRunning: false,
    progress: 1.0, formattedTime: '25:00',
    start: vi.fn(), pause: vi.fn(), reset: vi.fn(),
  }),
}));

describe('PomodoroTimer', () => {
  it('displays formatted time', () => {
    render(<PomodoroTimer roomId={1} />);
    expect(screen.getByTestId('pomodoro-time-display')).toHaveTextContent('25:00');
  });

  it('shows start button when not running', () => {
    render(<PomodoroTimer roomId={1} />);
    expect(screen.getByTestId('timer-start-btn')).toBeInTheDocument();
  });
});
```

## Run Tests

```bash
# Server tests
cd server && npm test

# Client tests
cd client && npm test

# With coverage
cd server && npm run test:coverage
cd client && npm run test:coverage
```

## Expected Results

| Suite | Tests | Target Coverage |
|---|---|---|
| Server utils | ~10 | 100% |
| Server services | ~15 | 80%+ |
| Client components | ~20 | 70%+ |
| **Total** | **~45** | **75%+** |
