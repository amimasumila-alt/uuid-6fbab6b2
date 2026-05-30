export default function Marquee({
  text,
  reverse = false,
  className = "",
}: {
  text: string;
  reverse?: boolean;
  className?: string;
}) {
  const items = Array.from({ length: 8 });
  return (
    <div className="w-full overflow-hidden">
      <div className={`marquee ${reverse ? "reverse" : ""} ${className}`}>
        {items.map((_, i) => (
          <span key={i} className="shrink-0 px-6 flex items-center">
            {text}
            <span className="px-6 text-blood">✕</span>
          </span>
        ))}
      </div>
    </div>
  );
}
