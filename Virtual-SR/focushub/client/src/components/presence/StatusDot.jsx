/**
 * StatusDot — shows a colored indicator for user presence status
 * status: 'online' | 'in-room' | 'offline'
 */
export default function StatusDot({ status, size = 'md', showPulse = true, className = '' }) {
  const sizes = { sm: 'w-2 h-2', md: 'w-3 h-3', lg: 'w-3.5 h-3.5' };

  const config = {
    'online':  { color: 'bg-green-400',  pulse: 'bg-green-400',  title: 'Online' },
    'in-room': { color: 'bg-yellow-400', pulse: 'bg-yellow-400', title: 'In Study Room' },
    'offline': { color: 'bg-gray-500',   pulse: null,            title: 'Offline' },
  };

  const { color, pulse, title } = config[status] || config['offline'];

  return (
    <span className={`relative inline-flex ${sizes[size]} ${className}`} title={title}>
      {/* Pulse ring for online/in-room */}
      {showPulse && pulse && status !== 'offline' && (
        <span className={`animate-ping absolute inline-flex h-full w-full rounded-full ${pulse} opacity-60`} />
      )}
      <span className={`relative inline-flex rounded-full h-full w-full ${color}`} />
    </span>
  );
}
