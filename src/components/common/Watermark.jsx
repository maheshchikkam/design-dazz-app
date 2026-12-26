const Watermark = ({ size = 'sm' }) => {
  const sizeClasses = size === 'sm' ? 'text-lg' : 'text-xl sm:text-2xl';

  return (
    <div
      className="absolute bottom-[20%] right-[20%] pointer-events-none z-10 select-none"
      aria-hidden="true"
    >
      <span
        style={{
          fontFamily: "'Alex Brush', cursive",
          WebkitTextStroke: '0.45px rgba(0, 0, 0, 0.9)',
        }}
        className={`font-bold tracking-wide text-black drop-shadow-[0_1px_2px_rgba(255,255,255,0.85)] whitespace-nowrap ${sizeClasses}`}
      >
        @Design Dazz
      </span>
    </div>
  );
};

export default Watermark;
