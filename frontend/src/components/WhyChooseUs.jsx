import FeatureCard from './FeatureCard';

export default function WhyChooseUs() {
  const features = [
    {
      id: 1,
      icon: '🏠',
      title: 'Verified Properties',
      description: 'We list only trusted and verified owners & builders.'
    },
    {
      id: 2,
      icon: '💰',
      title: 'Best Price Guarantee',
      description: 'Get the most competitive prices in the market.'
    },
    {
      id: 3,
      icon: '📍',
      title: 'Prime Locations',
      description: 'Properties located in top-rated and developing areas.'
    },
    {
      id: 4,
      icon: '⭐',
      title: '24/7 Support',
      description: "We're here to help you every step of the way."
    }
  ];

  return (
    <section className="py-16 px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-center mb-12">Why Choose Us?</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map(feature => (
            <FeatureCard key={feature.id} {...feature} />
          ))}
        </div>
      </div>
    </section>
  );
}
