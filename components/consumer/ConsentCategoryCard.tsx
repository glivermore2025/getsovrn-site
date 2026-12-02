interface Props {
  label: string;
  description: string;
  enabled: boolean;
}

export default function ConsentCategoryCard({ label, description, enabled }: Props) {
  return (
    <div className={`rounded-lg border p-5 ${enabled ? 'border-[#d4a94f]/50 bg-[#281f10]' : 'border-[#23324a] bg-[#0c1729]'}`}>
      <div className="flex items-center justify-between gap-3 mb-3">
        <h3 className="text-base font-semibold text-white">{label}</h3>
        <span className={`text-xs font-semibold uppercase tracking-[0.14em] ${enabled ? 'text-[#e2bd6a]' : 'text-slate-500'}`}>
          {enabled ? 'Enabled' : 'Disabled'}
        </span>
      </div>
      <p className="text-sm leading-6 text-slate-400">{description}</p>
    </div>
  );
}
