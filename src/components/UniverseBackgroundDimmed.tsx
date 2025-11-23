export const UniverseBackgroundDimmed = () => {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0 opacity-30">
      {/* Nebula Gradients - Dimmed */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-blue-900/20 to-slate-950" />
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gradient-radial from-pink-500/10 via-purple-500/5 to-transparent rounded-full blur-3xl animate-pulse-slow" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gradient-radial from-cyan-500/10 via-blue-500/5 to-transparent rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '1s' }} />
      
      {/* Stars - Reduced */}
      {[...Array(30)].map((_, i) => (
        <div
          key={`star-${i}`}
          className="absolute rounded-full bg-white animate-twinkle"
          style={{
            width: Math.random() * 2 + 0.5 + 'px',
            height: Math.random() * 2 + 0.5 + 'px',
            top: Math.random() * 100 + '%',
            left: Math.random() * 100 + '%',
            animationDelay: Math.random() * 3 + 's',
            animationDuration: Math.random() * 2 + 2 + 's',
            opacity: 0.4
          }}
        />
      ))}
      
      {/* Shooting Stars - Reduced */}
      {[...Array(2)].map((_, i) => (
        <div
          key={`shooting-${i}`}
          className="absolute w-0.5 h-0.5 bg-white rounded-full animate-shooting-star"
          style={{
            top: Math.random() * 80 + '%',
            left: Math.random() * 100 + '%',
            animationDelay: i * 5 + 's',
            opacity: 0.3
          }}
        />
      ))}
    </div>
  );
};
