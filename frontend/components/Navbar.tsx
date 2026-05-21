import Link from 'next/link';

const links = ['Menu', 'Reservations', 'Rewards', 'Contact'];

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-xl font-semibold tracking-[0.18em] text-white">NovaTable</Link>
        <div className="hidden items-center gap-6 md:flex">
          {links.map((link) => (
            <Link key={link} href="#" className="text-sm text-slate-300 transition hover:text-brand-300">{link}</Link>
          ))}
        </div>
        <button className="rounded-full border border-white/10 bg-brand-500 px-5 py-2 text-sm text-white transition hover:bg-brand-300">Sign In</button>
      </div>
    </nav>
  );
}
