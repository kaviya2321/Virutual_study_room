import { useState, useEffect, useRef } from 'react';
import { useParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { Edit2, Check, X, Camera, Mail, Clock, Flame, Timer, Star, Shield } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import AchievementBadges from '../components/gamification/AchievementBadges';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import { computeLevel } from '../utils/levelUtils';

// Avatar component with local preview + optional Cloudinary upload
function ProfileAvatar({ profile, isOwn, onUpdate }) {
  const [preview, setPreview] = useState(profile.avatarUrl || null);
  const [uploading, setUploading] = useState(false);
  const inputRef = useRef(null);

  const handleFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 2 * 1024 * 1024) { toast.error('Image must be under 2MB'); return; }
    const allowed = ['image/jpeg', 'image/png', 'image/webp'];
    if (!allowed.includes(file.type)) { toast.error('Only JPEG, PNG, WebP allowed'); return; }

    // Show local preview immediately
    const reader = new FileReader();
    reader.onload = (ev) => setPreview(ev.target.result);
    reader.readAsDataURL(file);

    // Try Cloudinary upload — gracefully fall back to local preview if not configured
    setUploading(true);
    try {
      const form = new FormData();
      form.append('avatar', file);
      const { data } = await api.post('/api/users/me/avatar', form, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      onUpdate(data.avatarUrl);
      toast.success('Profile picture updated! ✨');
    } catch (err) {
      // If Cloudinary not configured, keep local preview and show info
      if (err.response?.status === 500) {
        toast('Avatar preview set locally. Configure Cloudinary to persist it.', { icon: 'ℹ️' });
        onUpdate(preview);
      } else {
        toast.error(err.response?.data?.error || 'Upload failed');
      }
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const displaySrc = preview || profile.avatarUrl;

  return (
    <div className="relative group">
      <div
        onClick={isOwn ? () => inputRef.current?.click() : undefined}
        className={`relative w-28 h-28 rounded-full overflow-hidden border-4 border-primary-600/50 shadow-glow-purple ${isOwn ? 'cursor-pointer' : ''}`}>
        {displaySrc
          ? <img src={displaySrc} alt={profile.username} className="w-full h-full object-cover" />
          : <div className="w-full h-full bg-gradient-to-br from-primary-600 to-blue-600 flex items-center justify-center text-4xl font-bold text-white">
              {profile.username[0].toUpperCase()}
            </div>
        }
        {isOwn && (
          <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center
                          opacity-0 group-hover:opacity-100 transition-opacity rounded-full">
            {uploading
              ? <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin" />
              : <><Camera className="w-6 h-6 text-white" /><span className="text-white text-xs mt-1">Change</span></>
            }
          </div>
        )}
      </div>
      {isOwn && (
        <input ref={inputRef} type="file" accept="image/jpeg,image/png,image/webp"
          className="hidden" onChange={handleFile} />
      )}
    </div>
  );
}

export default function ProfilePage() {
  const { username } = useParams();
  const { user: currentUser, login } = useAuth();
  const [profile, setProfile] = useState(null);
  const [achievements, setAchievements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);

  const isOwn = currentUser?.username === username;

  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm();

  useEffect(() => {
    setLoading(true);
    Promise.all([
      api.get(`/api/users/${username}`),
      isOwn ? api.get('/api/dashboard').catch(() => ({ data: { achievements: [] } })) : Promise.resolve({ data: { achievements: [] } }),
    ]).then(([profileRes, dashRes]) => {
      setProfile(profileRes.data);
      setAchievements(dashRes.data.achievements || []);
    }).catch(() => {}).finally(() => setLoading(false));
  }, [username, isOwn]);

  const onSave = async (data) => {
    try {
      const res = await api.put('/api/users/me', {
        ...(data.username && { username: data.username }),
        ...(data.bio !== undefined && { bio: data.bio }),
      });
      setProfile((p) => ({ ...p, ...res.data }));
      toast.success('Profile updated successfully! ✅');
      setEditing(false);
    } catch (err) {
      toast.error(err.response?.data?.error || 'Update failed');
    }
  };

  if (loading) return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <LoadingSpinner size="lg" />
    </div>
  );

  if (!profile) return (
    <div className="text-center py-20">
      <p className="text-white/50 text-lg">User not found</p>
    </div>
  );

  const level = computeLevel(profile.xpPoints || 0);
  const levelEmojis = ['', '🌱', '⚡', '📚', '🔥', '💎'];
  const joinDate = new Date(profile.createdAt).toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

  return (
    <div className="max-w-3xl mx-auto space-y-6 pb-10">

      {/* ── Profile Hero Card ── */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        className="glass-card overflow-hidden">

        {/* Banner gradient */}
        <div className="h-24 bg-gradient-to-r from-primary-900/60 via-primary-700/40 to-blue-900/60 relative">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(124,58,237,0.3),transparent)]" />
        </div>

        <div className="px-6 pb-6">
          {/* Avatar row */}
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 -mt-14 mb-4">
            <ProfileAvatar
              profile={profile}
              isOwn={isOwn}
              onUpdate={(url) => setProfile((p) => ({ ...p, avatarUrl: url }))}
            />

            {isOwn && !editing && (
              <button onClick={() => setEditing(true)}
                className="flex items-center gap-2 text-sm text-white/70 hover:text-white bg-white/10 hover:bg-white/20 px-4 py-2 rounded-xl border border-white/10 transition-all self-start sm:self-auto">
                <Edit2 className="w-4 h-4" /> Edit Profile
              </button>
            )}
          </div>

          {/* Name + info */}
          {editing ? (
            <form onSubmit={handleSubmit(onSave)} className="space-y-3 mt-2">
              <div>
                <label className="text-xs text-white/50 mb-1 block">Username</label>
                <input className="input-field font-bold text-lg" defaultValue={profile.username}
                  {...register('username', {
                    minLength: { value: 3, message: 'Min 3 characters' },
                    maxLength: { value: 50, message: 'Max 50 characters' },
                    pattern: { value: /^[a-zA-Z0-9_]+$/, message: 'Letters, numbers, underscores only' },
                  })} />
                {errors.username && <p className="text-red-400 text-xs mt-1">{errors.username.message}</p>}
              </div>
              <div>
                <label className="text-xs text-white/50 mb-1 block">Bio</label>
                <textarea className="input-field resize-none h-20 text-sm"
                  placeholder="Tell the community about yourself..."
                  defaultValue={profile.bio || ''}
                  {...register('bio', { maxLength: { value: 500, message: 'Max 500 characters' } })} />
              </div>
              <div className="flex gap-2">
                <button type="submit" disabled={isSubmitting}
                  className="flex items-center gap-1.5 text-sm font-medium text-white bg-primary-600 hover:bg-primary-500 px-4 py-2 rounded-xl transition-colors disabled:opacity-50">
                  <Check className="w-4 h-4" /> {isSubmitting ? 'Saving...' : 'Save Changes'}
                </button>
                <button type="button" onClick={() => { setEditing(false); reset(); }}
                  className="flex items-center gap-1.5 text-sm text-white/60 hover:text-white bg-white/10 px-4 py-2 rounded-xl transition-colors">
                  <X className="w-4 h-4" /> Cancel
                </button>
              </div>
            </form>
          ) : (
            <div>
              <div className="flex items-center gap-3 flex-wrap">
                <h1 className="text-2xl font-bold text-white">{profile.username}</h1>
                <span className="flex items-center gap-1 text-xs font-semibold bg-primary-600/20 text-primary-300 border border-primary-500/30 px-2.5 py-1 rounded-full">
                  {levelEmojis[level.level]} Level {level.level} · {level.name}
                </span>
              </div>

              {/* Email (own profile only) */}
              {isOwn && profile.email && (
                <div className="flex items-center gap-2 mt-2 text-white/50 text-sm">
                  <Mail className="w-4 h-4" />
                  <span>{profile.email}</span>
                </div>
              )}

              {/* Bio */}
              {profile.bio
                ? <p className="text-white/70 text-sm mt-2 leading-relaxed">{profile.bio}</p>
                : isOwn && <p className="text-white/30 text-sm mt-2 italic">No bio yet — click Edit Profile to add one</p>
              }

              {/* Join date */}
              <p className="text-white/30 text-xs mt-3">Member since {joinDate}</p>
            </div>
          )}
        </div>
      </motion.div>

      {/* ── Stats Cards ── */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { icon: Clock,  label: 'Study Hours',  value: `${profile.totalHours || 0}h`,       color: 'text-blue-400',   bg: 'bg-blue-600/20'   },
          { icon: Flame,  label: 'Day Streak',   value: `${profile.studyStreak || 0}d`,       color: 'text-orange-400', bg: 'bg-orange-600/20' },
          { icon: Timer,  label: 'Pomodoros',    value: profile.totalPomodoros || 0,           color: 'text-purple-400', bg: 'bg-purple-600/20' },
          { icon: Star,   label: 'XP Points',    value: profile.xpPoints || 0,                color: 'text-yellow-400', bg: 'bg-yellow-600/20' },
        ].map(({ icon: Icon, label, value, color, bg }, i) => (
          <motion.div key={label}
            initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + i * 0.07 }}
            className="glass-card p-4 text-center">
            <div className={`w-10 h-10 ${bg} rounded-xl flex items-center justify-center mx-auto mb-2`}>
              <Icon className={`w-5 h-5 ${color}`} />
            </div>
            <p className="text-2xl font-bold text-white">{value}</p>
            <p className="text-white/50 text-xs mt-0.5">{label}</p>
          </motion.div>
        ))}
      </div>

      {/* ── XP Progress Bar ── */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
        className="glass-card p-5">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <span className="text-2xl">{levelEmojis[level.level]}</span>
            <div>
              <p className="font-bold text-white">{level.name}</p>
              <p className="text-white/40 text-xs">Level {level.level}</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-primary-400 font-bold">{profile.xpPoints || 0} XP</p>
            {level.level < 5 && (
              <p className="text-white/30 text-xs">Next: {[0,100,300,700,1500][level.level]} XP</p>
            )}
          </div>
        </div>
        {level.level < 5 && (() => {
          const thresholds = [0, 100, 300, 700, 1500];
          const current = thresholds[level.level - 1];
          const next = thresholds[level.level];
          const pct = Math.min(((profile.xpPoints - current) / (next - current)) * 100, 100);
          return (
            <div className="h-2.5 bg-white/10 rounded-full overflow-hidden">
              <motion.div initial={{ width: 0 }} animate={{ width: `${pct}%` }}
                transition={{ duration: 1, delay: 0.5 }}
                className="h-full bg-gradient-to-r from-primary-600 to-blue-500 rounded-full" />
            </div>
          );
        })()}
        {level.level === 5 && (
          <div className="h-2.5 bg-gradient-to-r from-primary-600 to-blue-500 rounded-full" />
        )}
      </motion.div>

      {/* ── Achievements ── */}
      {isOwn && (
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
          <AchievementBadges achievements={achievements} />
        </motion.div>
      )}

      {/* ── Account Info (own profile) ── */}
      {isOwn && (
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
          className="glass-card p-5">
          <h3 className="text-sm font-semibold text-white/70 mb-4 flex items-center gap-2">
            <Shield className="w-4 h-4 text-primary-400" /> Account Details
          </h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between py-2 border-b border-white/5">
              <span className="text-white/50 text-sm">Username</span>
              <span className="text-white text-sm font-medium">@{profile.username}</span>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-white/5">
              <span className="text-white/50 text-sm">Email</span>
              <span className="text-white text-sm">{profile.email}</span>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-white/5">
              <span className="text-white/50 text-sm">Member since</span>
              <span className="text-white text-sm">{joinDate}</span>
            </div>
            <div className="flex items-center justify-between py-2">
              <span className="text-white/50 text-sm">Avatar upload</span>
              <span className="text-xs text-white/40">
                {profile.avatarUrl ? '✅ Set' : 'Click your avatar to upload'}
              </span>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
