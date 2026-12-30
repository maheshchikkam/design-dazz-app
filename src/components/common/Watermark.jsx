const Watermark = ({ size = 'sm' }) => {
  const isSmall = size === 'sm';

  return (
    <div
      className="absolute bottom-[20%] right-[20%] pointer-events-none z-10 select-none"
      aria-hidden="true"
    >
      <span
        style={{ fontFamily: "'Crimson Text', Georgia, serif", color: '#000000' }}
        className={`font-semibold tracking-wide text-black drop-shadow-[0_1px_2px_rgba(255,255,255,0.85)] whitespace-nowrap ${
          isSmall ? 'text-sm' : 'text-base sm:text-lg'
        }`}
      >
        @designdazz
      </span>
    </div>
  );
};

export default Watermark;
