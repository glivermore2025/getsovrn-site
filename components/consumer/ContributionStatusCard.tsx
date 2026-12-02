interface Props {
  title: string;
  value: string;
  description: string;
}

export default function ContributionStatusCard({ title, value, description }: Props) {
  return (
    <div className="sovrn-panel min-w-0 p-5">
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">{title}</p>
      <p className="mt-3 break-words text-2xl font-semibold text-white">{value}</p>
      <p className="mt-3 text-sm leading-6 text-slate-400">{description}</p>
    </div>
  );
}
