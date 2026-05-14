export default function Nav() {
  return (
    <nav className="w-full px-8 py-6 flex items-center justify-between font-body text-sm tracking-widest text-ink-soft">
      <a href="/" className="font-script text-2xl text-ink">Play God</a>
      <ul className="flex gap-8">
        <li><a href="/gallery" className="hover:text-ink transition-colors">Gallery</a></li>
        <li><a href="/shop" className="hover:text-ink transition-colors">Shop</a></li>
        <li><a href="/about" className="hover:text-ink transition-colors">About</a></li>
      </ul>
    </nav>
  );
}
