const Watermark = ({ size = 'sm' }) => {
  const sizeClasses = size === 'sm' ? 'px-2 py-0.5 text-[11px]' : 'px-2.5 py-1 text-xs';

  return (
    <div className="absolute bottom-3 left-3 pointer-events-none z-10">
      <div
        className={`text-black/75 bg-white/55 backdrop-blur-[2px] rounded font-semibold tracking-wider uppercase select-none ${sizeClasses}`}
      >
        © Design Dazz
      </div>
    </div>
  );
};

export default Watermark;
