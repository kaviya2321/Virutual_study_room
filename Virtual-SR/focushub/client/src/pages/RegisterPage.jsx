import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BookOpen } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';

export default function RegisterPage() {
  const { register: authRegister } = useAuth();
  const navigate = useNavigate();

  const { register, handleSubmit, watch, formState: { errors, isSubmitting }, setError } = useForm();
  const password = watch('password');

  const onSubmit = async ({ username, email, password }) => {
    try {
      await authRegister(username, email, password);
      toast.success('Account created! Welcome to FocusHub 🎉');
      navigate('/dashboard');
    } catch (err) {
      const msg = err.response?.data?.error || 'Registration failed';
      setError('root', { message: msg });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-hero-gradient">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md">
        <div className="glass-card p-8">
          <div className="text-center mb-8">
            <BookOpen className="w-10 h-10 text-primary-500 mx-auto mb-3" />
            <h1 className="text-2xl font-bold gradient-text">Create your account</h1>
            <p className="text-white/60 text-sm mt-1">Join thousands of students on FocusHub</p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" data-testid="register-form">
            <Input label="Username" type="text" placeholder="studymaster"
              data-testid="register-username-input"
              error={errors.username?.message}
              {...register('username', {
                required: 'Username is required',
                minLength: { value: 3, message: 'Username must be at least 3 characters' },
                maxLength: { value: 50, message: 'Username must be under 50 characters' },
                pattern: { value: /^[a-zA-Z0-9_]+$/, message: 'Only letters, numbers, and underscores' },
              })} />

            <Input label="Email" type="email" placeholder="you@example.com"
              data-testid="register-email-input"
              error={errors.email?.message}
              {...register('email', {
                required: 'Email is required',
                pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Enter a valid email' },
              })} />

            <Input label="Password" type="password" placeholder="Min. 8 characters"
              data-testid="register-password-input"
              error={errors.password?.message}
              {...register('password', {
                required: 'Password is required',
                minLength: { value: 8, message: 'Password must be at least 8 characters' },
              })} />

            <Input label="Confirm Password" type="password" placeholder="Repeat your password"
              data-testid="register-confirm-password-input"
              error={errors.confirmPassword?.message}
              {...register('confirmPassword', {
                required: 'Please confirm your password',
                validate: (v) => v === password || 'Passwords do not match',
              })} />

            {errors.root && (
              <p className="text-red-400 text-sm text-center">{errors.root.message}</p>
            )}

            <Button type="submit" className="w-full" isLoading={isSubmitting}
              data-testid="register-submit-btn">
              Create Account
            </Button>
          </form>

          <p className="text-center text-white/60 text-sm mt-6">
            Already have an account?{' '}
            <Link to="/login" className="text-primary-400 hover:text-primary-300 font-medium">
              Sign in
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
