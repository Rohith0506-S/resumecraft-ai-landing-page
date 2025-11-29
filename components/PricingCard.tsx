type Plan = {
  name: string;
  price: string;
  perks: string[];
  cta: string;
  popular?: boolean;
};

export default function PricingCard({ plan }: { plan: Plan }) {
  return (
    
    <div className={`rounded-xl p-6 ${plan.popular ? "shadow-2xl border-indigo-200" : "shadow-sm bg-white/95"} border`}>
      <div className="flex items-center justify-between">
        <div>
          <div className="text-sm text-gray-500">{plan.name}</div>
          <div className="mt-2 text-3xl font-bold">${plan.price}/mo</div>
        </div>
        {plan.popular && <div className="px-3 py-1 rounded-full bg-blueA text-white text-xs">Popular</div>}
      </div>

      <ul className="mt-6 space-y-2 text-sm text-gray-600">
        {plan.perks.map((perk) => (
          <li key={perk} className="flex items-start gap-2">
            <span className="text-blueA font-semibold">•</span>
            <span>{perk}</span>
          </li>
        ))}
      </ul>

      <div className="mt-6">
        <a className={`inline-block w-full text-center rounded-full px-4 py-2 ${plan.popular ? "bg-blueA text-white" : "border"}`} href="#contact">{plan.cta}</a>
      </div>
    </div>
  );
}
