export default function Card({ children, className = '', glow = false, ...props }) {
  return (
    <div
      className={`glass-card p-6 ${glow ? 'shadow-glow-purple' : ''} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
