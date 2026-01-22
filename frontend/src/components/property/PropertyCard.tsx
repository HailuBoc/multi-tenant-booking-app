'use client';
import { useFavoriteStore, useAuthStore } from '@/store/useStore';
import { Heart } from 'lucide-react';
import Link from 'next/link';

interface PropertyCardProps {
  property: {
    _id: string;
    title: string;
    location: string;
    price: number;
    images: string[];
  };
}

export default function PropertyCard({ property }: PropertyCardProps) {
  const { favorites, toggleFavorite } = useFavoriteStore();
  const { user } = useAuthStore();
  const isFavorite = favorites.includes(property._id);

  return (
    <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow overflow-hidden border">
      <div className="relative h-48">
        <img 
          src={property.images[0] || 'https://via.placeholder.com/400x300?text=No+Image'} 
          alt={property.title}
          className="w-full h-full object-cover"
        />
        {user?.role === 'Regular User' && (
          <button 
            onClick={() => toggleFavorite(property._id)}
            className="absolute top-3 right-3 p-2 bg-white/80 backdrop-blur-sm rounded-full hover:bg-white transition-colors"
          >
            <Heart className={`w-5 h-5 ${isFavorite ? 'fill-red-500 text-red-500' : 'text-gray-600'}`} />
          </button>
        )}
      </div>
      <div className="p-4">
        <Link href={`/properties/${property._id}`}>
          <h3 className="text-lg font-semibold text-gray-900 truncate hover:text-blue-600 transition-colors">
            {property.title}
          </h3>
        </Link>
        <p className="text-sm text-gray-500 mb-2">{property.location}</p>
        <div className="flex justify-between items-center">
          <span className="text-xl font-bold text-blue-600">${property.price.toLocaleString()}</span>
          <Link 
            href={`/properties/${property._id}`}
            className="text-sm font-medium text-gray-700 hover:underline"
          >
            Details
          </Link>
        </div>
      </div>
    </div>
  );
}
