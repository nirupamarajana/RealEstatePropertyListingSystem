export default function PropertyCard({ title, price, image }) {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition">
      <div className="h-48 overflow-hidden">
        <img 
          src={image} 
          alt={title}
          className="w-full h-full object-cover hover:scale-105 transition duration-300"
        />
      </div>
      <div className="p-6 text-center">
        <h3 className="mb-2">{title}</h3>
        <p className="text-gray-700">{price}</p>
      </div>
    </div>
  );
}
