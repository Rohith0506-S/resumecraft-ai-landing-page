type FeatureCardProps = {
  icon: string;
  title: string;
  description: string;
};

export default function FeatureCard({  title, description }: FeatureCardProps) {
  return (
    <div className="rounded-2xl bg-white/95 p-6 shadow-sm border border-purple-100 hover:-translate-y-1 hover:shadow-lg transition-transform">
      <div className="flex items-center gap-3">
        {/* Icon */}
        {/* <img
          src={icon}
          alt={`${title} icon`}
          className="h-10 w-10"
        /> */}
        <h3 className="font-semibold text-gray-900 text-lg">{title}</h3>
      </div>
      <p className="mt-3 text-sm text-gray-600 leading-relaxed">
        {description}
      </p>
    </div>
  );
}
