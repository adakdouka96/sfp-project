export default function Logo({ className = '', size = 72 }) {
  return (
    <div className={`flex items-center ${className}`}>
      <img
        src="/images/Logo1.jpeg"
        alt="SFP ServiceFlix Partner Logo"
        style={{ height: size, width: 'auto', objectFit: 'contain', maxWidth: '280px' }}
        className="select-none"
      />
    </div>
  )
}
