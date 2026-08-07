interface StatProps {
  number: string;
  label: string;
}

export default function Stat({ number, label }: StatProps) {
  return (
    <div>
      <div className="text-5xl md:text-6xl font-extrabold text-brand-600 mb-3">{number}</div>
      <p className="text-content-muted font-medium">{label}</p>
    </div>
  );
}
