import { useForm } from 'react-hook-form';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail } from 'lucide-react';
import api from '../services/api';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';

export default function ForgotPasswordPage() {
  const { register, handleSubmit, formState: { errors, isSubmitting, isSubmitSuccessful } } = useForm();

  const onSubmit = async ({ email }) => {
    // Fire and forget — always shows success (no enumeration)
    await api.post('/api/auth/forgot-password', { email }).catch(() => {});
  };

  if (isSubmitSuccessful) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 bg-hero-gradient">
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
          className="glass-card p-8 max-w-md w-full text-center">
          <Mail className="w-12 h-12 text-primary-500 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-white mb-2">Check your email</h2>
          <p className="text-white/60 text-sm mb-6">
            If that email is registered, we've sent a password reset link. Check your inbox.
          </p>
          <Link to="/login" className="text-primary-400 hover:text-primary-300 text-sm">
            Back to login
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-hero-gradient">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md">
        <div className="glass-card p-8">
          <div className="text-center mb-8">
            <Mail className="w-10 h-10 text-primary-500 mx-auto mb-3" />
            <h1 className="text-2xl font-bold gradient-text">Forgot password?</h1>
            <p className="text-white/60 text-sm mt-1">Enter your email to receive a reset link</p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" data-testid="forgot-password-form">
            <Input label="Email" type="email" placeholder="you@example.com"
              data-testid="forgot-password-email-input"
              error={errors.email?.message}
              {...register('email', {
                required: 'Email is required',
                pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Enter a valid email' },
              })} />

            <Button type="submit" className="w-full" isLoading={isSubmitting}
              data-testid="forgot-password-submit-btn">
              Send Reset Link
            </Button>
          </form>

          <p className="text-center text-white/60 text-sm mt-6">
            <Link to="/login" className="text-primary-400 hover:text-primary-300">Back to login</Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
