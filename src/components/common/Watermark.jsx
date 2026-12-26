const Watermark = ({ size = 'sm' }) => {
  const isSmall = size === 'sm';

  return (
    <div
      className="absolute bottom-[20%] right-[20%] pointer-events-none z-10 select-none flex items-center opacity-70"
      aria-hidden="true"
    >
      <img
        src="/favicon.png"
        alt=""
        draggable="false"
        className={`object-contain shrink-0 drop-shadow-[0_1px_3px_rgba(0,0,0,0.35)] ${
          isSmall ? 'w-8 h-8 mr-1.5' : 'w-12 h-12 sm:w-14 sm:h-14 mr-2.5'
        }`}
      />
      <div className="flex flex-col leading-none">
        <span
          style={{ fontFamily: "'Tenor Sans', sans-serif" }}
          className={`uppercase tracking-[0.18em] text-black drop-shadow-[0_1px_2px_rgba(255,255,255,0.85)] ${
            isSmall ? 'text-[10px]' : 'text-xs sm:text-sm'
          }`}
        >
          Design
        </span>
        <span
          style={{ fontFamily: "'Tenor Sans', sans-serif" }}
          className={`uppercase tracking-[0.18em] text-black drop-shadow-[0_1px_2px_rgba(255,255,255,0.85)] mt-0.5 ${
            isSmall ? 'text-[10px]' : 'text-xs sm:text-sm'
          }`}
        >
          Dazz
        </span>
      </div>
    </div>
  );
};

export default Watermark;
