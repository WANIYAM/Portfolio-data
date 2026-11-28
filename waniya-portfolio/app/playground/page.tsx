import Polaroid from "@/components/Polaroid";

export default function PlaygroundPage() {
  return (
    <section className="ca-grid px-4 py-16 sm:px-8 lg:px-20">
      <div className="mx-auto max-w-5xl text-center">
        <p className="ca-hand text-2xl sm:text-3xl">playground</p>
        <h1 className="ca-display mt-3 text-6xl uppercase tracking-tight sm:text-8xl">just for fun</h1>
        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {[0, 1, 2, 3].map((i) => (
            <Polaroid key={i} className={i % 2 === 0 ? "-rotate-2 w-full" : "rotate-2 w-full"} />
          ))}
        </div>
      </div>
    </section>
  );
}