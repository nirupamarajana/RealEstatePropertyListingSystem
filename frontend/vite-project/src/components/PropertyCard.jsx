// src/components/PropertyCard.jsx
import React from "react";

export default function PropertyCard({ property, onDelete, onEdit }) {
  const img = property.images && property.images.length ? property.images[0] : "https://via.placeholder.com/400x250";
  return (
    <div className="border rounded overflow-hidden shadow-sm">
      <img src={img} alt={property.title} className="w-full h-48 object-cover"/>
      <div className="p-3">
        <h3 className="text-lg font-semibold">{property.title}</h3>
        <p className="text-sm text-slate-600">{property.location}</p>
        <p className="mt-2 font-bold">₹{property.price}</p>
        <div className="flex gap-2 mt-3">
          <button onClick={() => onEdit?.(property)} className="px-3 py-1 rounded">Edit</button>
          <button onClick={() => onDelete?.(property._id)} className="px-3 py-1 bg-red-600 text-white rounded">Delete</button>
        </div>
      </div>
    </div>
  );
}
