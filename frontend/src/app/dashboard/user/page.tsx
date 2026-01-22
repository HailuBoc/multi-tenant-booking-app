'use client';
import { useEffect, useState } from 'react';
import { useAuthStore, useFavoriteStore } from '@/store/useStore';
import { useRouter } from 'next/navigation';
import api from '@/lib/api';
import PropertyCard from '@/components/property/PropertyCard';

export default function UserDashboard() {
  const { user } = useAuthStore();
  const { favorites } = useFavoriteStore();
  const [favoriteProperties, setFavoriteProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    if (!user || user.role !== 'Regular User') {
      router.push('/login');
      return;
    }

    const fetchFavorites = async () => {
      try {
        const promises = favorites.map(id => api.get(`/properties/${id}`));
        const results = await Promise.all(promises);
        setFavoriteProperties(results.map(r => r.data.data));
      } catch (error) {
        console.error('Failed to fetch favorites', error);
      } finally {
        setLoading(false);
      }
    };

    if (favorites.length > 0) {
      fetchFavorites();
    } else {
      setLoading(false);
    }
  }, [favorites, user]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-gray-900">My Dashboard</h1>
        <p className="text-gray-500 mt-1">Manage your saved properties and preferences.</p>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border p-8">
        <h2 className="text-xl font-bold mb-6">Saved Favorites ({favorites.length})</h2>
        
        {loading ? (
          <div className="flex justify-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        ) : favoriteProperties.length === 0 ? (
          <div className="text-center py-16 bg-gray-50 rounded-xl border-2 border-dashed">
            <p className="text-gray-500">You haven't saved any favorites yet.</p>
            <button 
              onClick={() => router.push('/properties')}
              className="mt-4 text-blue-600 font-medium hover:underline"
            >
              Browse properties
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {favoriteProperties.map((property: any) => (
              <PropertyCard key={property._id} property={property} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
