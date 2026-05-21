interface MenuCardProps {
  item: {
    id: string;
    name: string;
    description: string;
    price: number;
    category: string;
  };
}

export default function MenuCard({ item }: MenuCardProps) {
  return (
    <article className="group overflow-hidden rounded-[2rem] border border-white/10 bg-slate-900/80 p-6 shadow-glow transition duration-500 hover:-translate-y-1 hover:border-brand-300">
      <div className="flex items-center justify-between gap-4">
        <span className="inline-flex rounded-full bg-brand-500/10 px-3 py-1 text-xs uppercase tracking-[0.3em] text-brand-300">{item.category}</span>
        <span className="text-sm font-semibold text-slate-300">${item.price.toFixed(2)}</span>
      </div>
      <h3 className="mt-6 text-2xl font-semibold text-white">{item.name}</h3>
      <p className="mt-4 leading-7 text-slate-400">{item.description}</p>
      <button className="mt-8 inline-flex items-center rounded-full bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-500/90">Add to cart</button>
    </article>
  );
}
