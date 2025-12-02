export default function Hero() {
  return (
    <section className="relative h-[600px] flex items-center justify-center text-center gold-border" >
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1568605114967-8130f3a36994')`,
        }}
      >
        {/* Dark overlay for readability */}
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      <div className="relative z-10 text-white max-w-3xl px-4">
        <h2 className="mb-4 text-3xl font-bold">Find Your Dream Property</h2>
        <p className="mb-8">Trusted real estate platform for buyers and sellers.</p>

        <button className="bg-amber-600 text-white px-8 py-3 rounded hover:bg-amber-700 transition">
          Browse Listings
        </button>
      </div>
    </section>
  );
}
