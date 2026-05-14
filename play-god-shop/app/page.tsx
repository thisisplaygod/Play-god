export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-8 text-center">
      <h1 className="font-script text-7xl text-ink mb-4">Play God</h1>
      <p className="font-body text-xl text-ink-soft tracking-wide max-w-md">
        Art, objects, and slow beauty.
      </p>
      <div className="mt-12 flex gap-8 font-body text-sm tracking-widest text-pewter">
        <a href="/gallery" className="hover:text-ink transition-colors">Gallery</a>
        <a href="/shop" className="hover:text-ink transition-colors">Shop</a>
        <a href="/about" className="hover:text-ink transition-colors">About</a>
      </div>
    </main>
  );
}
