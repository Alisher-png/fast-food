import { motion } from 'framer-motion';

export default function AnimatedHero() {
  return (
    <section className="mt-16 overflow-hidden rounded-[2rem] border border-white/10 bg-slate-900/70 p-8 shadow-glow backdrop-blur-xl">
      <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
        <div className="space-y-6">
          <p className="text-sm uppercase tracking-[0.3em] text-brand-300">Cinematic dining</p>
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl font-semibold leading-tight sm:text-5xl"
          >
            Discover the future of restaurant ordering with seamless checkout and immersive presentation.
          </motion.h2>
          <p className="max-w-xl leading-8 text-slate-300">
            Streamline your dining experience with smart recommendations, dynamic menus, reservations, and instant order tracking.
          </p>
          <div className="flex flex-wrap gap-4">
            <button className="rounded-full bg-brand-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-300">Order Online</button>
            <button className="rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm text-slate-100 transition hover:border-brand-300">Explore Dashboard</button>
          </div>
        </div>
        <motion.div
          initial={{ scale: 0.96, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand-500/20 via-slate-900 to-slate-900/90 p-6 shadow-2xl"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.35),_transparent_40%)]" />
          <div className="relative flex h-full flex-col gap-4">
            <div className="rounded-3xl bg-slate-950/85 p-6 text-slate-100 shadow-glow">
              <p className="text-sm uppercase tracking-[0.3em] text-brand-300">Chef's Selection</p>
              <h3 className="mt-4 text-2xl font-semibold">Nebula platter</h3>
              <p className="mt-3 text-slate-300">A vibrant tasting journey layered with premium textures, spices, and modern plating.</p>
            </div>
            <div className="rounded-3xl bg-slate-950/90 p-6 text-slate-100 shadow-glow">
              <p className="text-sm uppercase tracking-[0.3em] text-brand-300">Order speed</p>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl bg-slate-900/80 p-4">
                  <p className="text-3xl font-semibold">11m</p>
                  <p className="text-sm text-slate-400">Avg delivery</p>
                </div>
                <div className="rounded-2xl bg-slate-900/80 p-4">
                  <p className="text-3xl font-semibold">4.9/5</p>
                  <p className="text-sm text-slate-400">Customer rating</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
