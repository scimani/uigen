interface CardProps {
  title: string;
  description: string;
}

export function Card({ title, description }: CardProps) {
  return (
    <div className="rounded-xl border border-neutral-200 bg-white shadow-sm p-6">
      <h3 className="text-neutral-900 font-semibold text-lg mb-2">{title}</h3>
      <p className="text-neutral-500 text-sm">{description}</p>
    </div>
  );
}
