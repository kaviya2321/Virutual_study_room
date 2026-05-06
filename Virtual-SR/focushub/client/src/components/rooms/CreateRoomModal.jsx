import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { X } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';
import api from '../../services/api';
import Input from '../ui/Input';
import Button from '../ui/Button';

export default function CreateRoomModal({ onClose }) {
  const navigate = useNavigate();
  const { register, handleSubmit, watch, formState: { errors, isSubmitting }, setError } = useForm({
    defaultValues: { capacity: 10, isPrivate: false },
  });
  const isPrivate = watch('isPrivate');

  const onSubmit = async (data) => {
    try {
      const { data: res } = await api.post('/api/rooms', data);
      toast.success(`Room "${res.room.name}" created!`);
      navigate(`/rooms/${res.room.id}`);
    } catch (err) {
      setError('root', { message: err.response?.data?.error || 'Failed to create room' });
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
          className="glass-card p-6 w-full max-w-md">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold gradient-text">Create Study Room</h2>
            <button onClick={onClose} className="text-white/50 hover:text-white"><X className="w-5 h-5" /></button>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" data-testid="create-room-form">
            <Input label="Room Name" placeholder="e.g. CS Finals Study Group"
              data-testid="create-room-name-input"
              error={errors.name?.message}
              {...register('name', { required: 'Room name is required', maxLength: { value: 100, message: 'Max 100 characters' } })} />

            <div>
              <label className="block text-sm font-medium text-white/80 mb-1">Description (optional)</label>
              <textarea className="input-field resize-none h-20" placeholder="What are you studying?"
                data-testid="create-room-description-input"
                {...register('description', { maxLength: { value: 500, message: 'Max 500 characters' } })} />
            </div>

            <Input label="Capacity (1–50)" type="number" min={1} max={50}
              data-testid="create-room-capacity-input"
              error={errors.capacity?.message}
              {...register('capacity', { min: { value: 1, message: 'Min 1' }, max: { value: 50, message: 'Max 50' }, valueAsNumber: true })} />

            <label className="flex items-center gap-3 cursor-pointer">
              <input type="checkbox" className="w-4 h-4 accent-primary-600"
                data-testid="create-room-private-toggle"
                {...register('isPrivate')} />
              <span className="text-sm text-white/80">Private room (password required)</span>
            </label>

            {isPrivate && (
              <Input label="Room Password" type="password" placeholder="Min. 4 characters"
                data-testid="create-room-password-input"
                error={errors.password?.message}
                {...register('password', {
                  required: isPrivate ? 'Password required for private rooms' : false,
                  minLength: { value: 4, message: 'Min 4 characters' },
                })} />
            )}

            {errors.root && <p className="text-red-400 text-sm">{errors.root.message}</p>}

            <div className="flex gap-3 pt-2">
              <Button variant="secondary" type="button" onClick={onClose} className="flex-1">Cancel</Button>
              <Button type="submit" isLoading={isSubmitting} className="flex-1"
                data-testid="create-room-submit-btn">
                Create Room
              </Button>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
