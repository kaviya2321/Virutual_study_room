import { useForm } from 'react-hook-form';
import { Link, useSearchParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Lock } from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../services/api';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';

export default function ResetPasswordPage() {
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token');
  const navigate = useNavigate();

  const { register, handleSubmit, watch, formState: { errors, isSubmitting }, setError } = useForm();
  const password = watch('newPassword');

  const onSubmit = async ({ newPassword }) => {
    try {
      await api.post('/api/auth/reset-password', { token, newPassword });
      toast.success('Password reset! Please log in.');
      navigate('/login');
    } catch (err) {
      setError('root', { message: err.response?.data?.error || 'Reset failed. Link may be expired.' });
    }
  };

  if (!token) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 bg-hero-gradient">
        <div className="glass-card p-8 max-w-md w-full text-center">
          <p className="text-red-400">Invalid reset link.</p>
          <Link to="/forgot-password" className="text-primary-400 text-sm mt-4 block">
            Request a new one
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-hero-gradient">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md">
        <div className="glass-card p-8">
          <div className="text-center mb-8">
            <Lock className="w-10 h-10 text-primary-500 mx-auto mb-3" />
            <h1 className="text-2xl font-bold gradient-text">Reset your password</h1>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" data-testid="reset-password-form">
            <Input label="New Password" type="password" placeholder="Min. 8 characters"
              data-testid="reset-password-input"
              error={errors.newPassword?.message}
              {...register('newPassword', {
                required: 'Password is required',
                minLength: { value: 8, message: 'Password must be at least 8 characters' },
              })} />

            <Input label="Confirm Password" type="password" placeholder="Repeat new password"
              data-testid="reset-confirm-password-input"
              error={errors.confirmPassword?.message}
              {...register('confirmPassword', {
                required: 'Please confirm your password',
                validate: (v) => v === password || 'Passwords do not match',
              })} />

            {errors.root && (
              <p className="text-red-400 text-sm text-center">{errors.root.message}</p>
            )}

            <Button type="submit" className="w-full" isLoading={isSubmitting}
              data-testid="reset-password-submit-btn">
              Reset Password
            </Button>
          </form>
        </div>
      </motion.div>
    </div>
  );
}
