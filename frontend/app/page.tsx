import { motion } from 'framer-motion';
import AnimatedHero from '../components/AnimatedHero';
import MenuCard from '../components/MenuCard';
import Navbar from '../components/Navbar';

const sampleMenu = [
  { id: '1', name: 'Lunar Wagyu Steak', description: 'Charred with black garlic jus and caviar foam.', price: 48, category: 'Signature' },
  { id: '2', name: 'Stellar Sashimi', description: 'Moonlit tuna, yuzu pearls, and edible silver.', price: 24, category: 'Seafood' },
  { id: '3', name: 'Aurora Ramen', description: 'Umami broth with truffle oil and sous-vide egg.', price: 18, category: 'Comfort' },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <Navbar />
      <div className="mx-auto max-w-7xl px-6 py-8">
        <header className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-brand-300">Nova Table</p>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-6xl">A futuristic dining platform for food connoisseurs.</h1>
            <p className="mt-6 max-w-2xl leading-8 text-slate-300">Experience cinematic menus, fast checkout, reservations, and intelligent recommendations in one premium restaurant ecosystem.</p>
          </div>
          <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-6 shadow-glow backdrop-blur-xl">
            <p className="text-sm uppercase tracking-[0.3em] text-brand-300">Reserve your table</p>
            <p className="mt-4 text-xl font-medium">Next available in 17 minutes</p>
            <button className="mt-6 inline-flex items-center justify-center rounded-full bg-brand-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-300">Book Now</button>
          </div>
        </header>

        <AnimatedHero />

        <section className="mt-20">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-brand-300">Featured menu</p>
              <h2 className="mt-2 text-3xl font-semibold">Curated dishes for your next culinary journey</h2>
            </div>
            <button className="rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm text-slate-100 transition hover:border-brand-300 hover:text-brand-300">View all</button>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {sampleMenu.map((item) => (
              <MenuCard key={item.id} item={item} />
            ))}
          </div>
        </section>

        <section className="mt-24 rounded-[2rem] bg-slate-900/70 p-10 shadow-glow backdrop-blur-xl">
          <div className="grid gap-8 lg:grid-cols-3 lg:items-center">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-brand-300">AI Recommendations</p>
              <h3 className="mt-4 text-3xl font-semibold">Personalized suggestions tailored to your taste.</h3>
            </div>
            <div className="space-y-3 text-slate-300 lg:col-span-2">
              <p>Discover seasonal picks, chef specials, and dishes matched to your order history using smart recommendations.</p>
              <p className="text-sm uppercase tracking-[0.3em] text-brand-300">Perfect for guests who want luxury and speed.</p>
              <button className="rounded-full bg-brand-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-300">Explore recommendations</button>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
