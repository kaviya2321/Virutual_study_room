import { useRef, useState } from 'react';
import { Camera } from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../../services/api';

export default function AvatarUpload({ user, onUpdate }) {
  const [uploading, setUploading] = useState(false);
  const inputRef = useRef(null);

  const handleFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 2 * 1024 * 1024) {
      toast.error('Image must be under 2MB');
      return;
    }

    const allowed = ['image/jpeg', 'image/png', 'image/webp'];
    if (!allowed.includes(file.type)) {
      toast.error('Only JPEG, PNG, and WebP images are allowed');
      return;
    }

    setUploading(true);
    try {
      const form = new FormData();
      form.append('avatar', file);
      const { data } = await api.post('/api/users/me/avatar', form, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      onUpdate(data.avatarUrl);
      toast.success('Avatar updated!');
    } catch (err) {
      toast.error(err.response?.data?.error || 'Upload failed');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  return (
    <div className="relative group cursor-pointer" onClick={() => inputRef.current?.click()}>
      {user.avatarUrl
        ? <img src={user.avatarUrl} alt={user.username}
            className="w-24 h-24 rounded-full object-cover border-4 border-primary-600/50" />
        : <div className="w-24 h-24 rounded-full bg-primary-600 flex items-center justify-center text-3xl font-bold border-4 border-primary-600/50">
            {user.username[0].toUpperCase()}
          </div>
      }
      <div className="absolute inset-0 rounded-full bg-black/50 flex items-center justify-center
                      opacity-0 group-hover:opacity-100 transition-opacity">
        {uploading
          ? <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
          : <Camera className="w-6 h-6 text-white" />}
      </div>
      <input ref={inputRef} type="file" accept="image/jpeg,image/png,image/webp"
        className="hidden" onChange={handleFile} data-testid="avatar-upload-input" />
    </div>
  );
}
