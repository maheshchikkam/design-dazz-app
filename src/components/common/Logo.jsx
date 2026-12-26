export default function Logo({ height = 45, width = 45 }) {
  return (
    <img
      src="/favicon_white.png"
      alt="Design Dazz Logo"
      height={height}
      width={width}
      className="block"
    />
  );
}
