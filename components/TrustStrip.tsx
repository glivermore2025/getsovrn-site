interface TrustStripProps {
  items: string[];
}

export default function TrustStrip({ items }: TrustStripProps) {
  return (
    <section className="sovrn-panel-raised p-5 sm:p-7">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {items.map((item) => (
          <div key={item} className="sovrn-panel p-5 text-center">
            <span className="block text-lg font-semibold text-[#e2bd6a]">✓</span>
            <p className="mt-3 text-sm leading-6 text-slate-300">{item}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
