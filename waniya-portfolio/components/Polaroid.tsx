export default function Polaroid({
  src = "/placeholder-image.svg",
  caption = "",
  className = "rotate-0 w-full",
}: {
  src?: string;
  caption?: string;
  className?: string;
}) {
  return (
    <figure
      className={`relative inline-block bg-white p-2 pb-1 shadow-[0_6px_18px_rgba(17,18,18,0.22)] ${className}`}
    >
      <span
        aria-hidden="true"
        className="absolute -left-4 -top-2 z-10 h-5 w-16 -rotate-[38deg] bg-[var(--ca-cyan)]/70 shadow-[0_1px_3px_rgba(17,18,18,0.15)]"
      />
      <span
        aria-hidden="true"
        className="absolute -right-4 -top-2 z-10 h-5 w-16 rotate-[38deg] bg-[var(--ca-yellow-soft)]/70 shadow-[0_1px_3px_rgba(17,18,18,0.15)]"
      />
      <div className="aspect-[4/5] w-full overflow-hidden">
        <div className="relative h-full w-full overflow-hidden">
          <img src={src} alt={caption} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
        </div>
      </div>
      <figcaption className="ca-hand mt-1 text-center text-lg leading-tight text-[var(--ca-ink)]/70">
        {caption}
      </figcaption>
    </figure>
  );
}