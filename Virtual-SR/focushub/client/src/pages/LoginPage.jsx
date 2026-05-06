import { useForm } from 'react-hook-form';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BookOpen } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/dashboard';

  const { register, handleSubmit, formState: { errors, isSubmitting }, setError } = useForm();

  const onSubmit = async ({ email, password }) => {
    try {
      await login(email, password);
      toast.success('Welcome back!');
      navigate(from, { replace: true });
    } catch (err) {
      const msg = err.response?.data?.error || 'Login failed';
      if (err.response?.status === 429) {
        setError('root', { message: 'Too many attempts. Try again in 15 minutes.' });
      } else {
        setError('root', { message: msg });
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-hero-gradient">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md">
        <div className="glass-card p-8">
          <div className="text-center mb-8">
            <BookOpen className="w-10 h-10 text-primary-500 mx-auto mb-3" />
            <h1 className="text-2xl font-bold gradient-text">Welcome back</h1>
            <p className="text-white/60 text-sm mt-1">Sign in to your FocusHub account</p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" data-testid="login-form">
            <Input label="Email" type="email" placeholder="you@example.com"
              data-testid="login-email-input"
              error={errors.email?.message}
              {...register('email', {
                required: 'Email is required',
                pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Enter a valid email' },
              })} />

            <Input label="Password" type="password" placeholder="••••••••"
              data-testid="login-password-input"
              error={errors.password?.message}
              {...register('password', { required: 'Password is required' })} />

            {errors.root && (
              <p className="text-red-400 text-sm text-center">{errors.root.message}</p>
            )}

            <div className="text-right">
              <Link to="/forgot-password" className="text-primary-400 text-sm hover:text-primary-300">
                Forgot password?
              </Link>
            </div>

            <Button type="submit" className="w-full" isLoading={isSubmitting}
              data-testid="login-submit-btn">
              Sign In
            </Button>
          </form>

          <p className="text-center text-white/60 text-sm mt-6">
            Don't have an account?{' '}
            <Link to="/register" className="text-primary-400 hover:text-primary-300 font-medium">
              Register
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
