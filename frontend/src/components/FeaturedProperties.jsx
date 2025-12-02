import PropertyCard from './PropertyCard';

export default function FeaturedProperties() {
  const properties = [
    {
      id: 1,
      title: 'Modern Apartment',
      price: '₹45,00,000',
      image: 'https://images.unsplash.com/photo-1720200791502-4711ff0a8d42?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhcGFydG1lbnQlMjBob3VzZXxlbnwxfHx8fDE3NjQyMzQ2ODB8MA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      id: 2,
      title: 'Luxury Villa',
      price: '₹1,20,00,000',
      image: 'https://images.unsplash.com/photo-1694967832949-09984640b143?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjB2aWxsYSUyMHBvb2x8ZW58MXx8fHwxNzY0MjM2NDM2fDA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      id: 3,
      title: '2BHK & 3BHK Flats',
      price: '₹55,00,000',
      image: 'https://images.unsplash.com/photo-1668089677938-b52086753f77?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBiZWRyb29tJTIwaW50ZXJpb3J8ZW58MXx8fHwxNzY0MjE5NjA3fDA&ixlib=rb-4.1.0&q=80&w=1080'
    }
  ];

  return (
    <section className="py-16 px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-center mb-12">Featured Properties</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {properties.map(property => (
            <PropertyCard key={property.id} {...property} />
          ))}
        </div>
      </div>
    </section>
  );
}
