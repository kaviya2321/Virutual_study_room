const formatTime = (iso) => {
  const d = new Date(iso);
  return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
};

export default function ChatMessage({ message, isOwn }) {
  const { user, message: text, createdAt } = message;

  return (
    <div className={`flex gap-2 ${isOwn ? 'flex-row-reverse' : 'flex-row'}`}>
      {/* Avatar */}
      {!isOwn && (
        user.avatarUrl
          ? <img src={user.avatarUrl} alt={user.username} className="w-7 h-7 rounded-full object-cover shrink-0 mt-0.5" />
          : <div className="w-7 h-7 rounded-full bg-primary-600 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
              {user.username[0].toUpperCase()}
            </div>
      )}

      <div className={`max-w-[75%] ${isOwn ? 'items-end' : 'items-start'} flex flex-col gap-0.5`}>
        {!isOwn && (
          <span className="text-white/50 text-xs px-1">{user.username}</span>
        )}
        <div className={`px-3 py-2 rounded-2xl text-sm leading-relaxed break-words
          ${isOwn
            ? 'bg-primary-600 text-white rounded-tr-sm'
            : 'bg-white/10 text-white/90 rounded-tl-sm'}`}>
          {text}
        </div>
        <span className="text-white/30 text-xs px-1">{formatTime(createdAt)}</span>
      </div>
    </div>
  );
}
