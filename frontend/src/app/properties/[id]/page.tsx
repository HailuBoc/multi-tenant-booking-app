'use client';
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import api from '@/lib/api';
import { Mail, MapPin, DollarSign, Image as ImageIcon } from 'lucide-react';

export default function PropertyDetailsPage() {
  const { id } = useParams();
  const [property, setProperty] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProperty = async () => {
      try {
        const { data } = await api.get(`/properties/${id}`);
        setProperty(data.data);
      } catch (error) {
        console.error('Failed to fetch property', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProperty();
  }, [id]);

  if (loading) return <div className="flex justify-center py-20 animate-pulse text-blue-600 font-bold text-xl">Loading Palace...</div>;
  if (!property) return <div className="text-center py-20 text-gray-500">Property not found.</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Images Section */}
        <div className="space-y-4">
          <div className="aspect-video rounded-3xl overflow-hidden shadow-2xl">
            <img 
              src={property.images[0] || 'https://via.placeholder.com/800x450'} 
              className="w-full h-full object-cover"
              alt={property.title}
            />
          </div>
          <div className="grid grid-cols-3 gap-4">
            {property.images.slice(1, 4).map((img: string, idx: number) => (
              <div key={idx} className="aspect-square rounded-2xl overflow-hidden border-2 border-white shadow-md">
                <img src={img} className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        </div>

        {/* Info Section */}
        <div className="flex flex-col">
          <div className="mb-8">
            <span className="inline-block px-4 py-1.5 bg-blue-100 text-blue-700 rounded-full text-sm font-bold mb-4 uppercase tracking-wider">
              {property.status}
            </span>
            <h1 className="text-4xl md:text-5xl font-black text-gray-900 mb-4">{property.title}</h1>
            <div className="flex items-center gap-2 text-gray-500 mb-6">
              <MapPin className="w-5 h-5 text-blue-500" />
              <span className="text-lg">{property.location}</span>
            </div>
          </div>

          <div className="bg-gray-50 p-8 rounded-3xl mb-8 flex justify-between items-center border border-gray-100">
            <div>
              <p className="text-sm text-gray-500 uppercase font-bold tracking-widest mb-1">Price</p>
              <div className="flex items-center text-4xl font-black text-blue-600">
                <DollarSign className="w-8 h-8" />
                <span>{property.price.toLocaleString()}</span>
              </div>
            </div>
          </div>

          <div className="mb-10">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Description</h3>
            <p className="text-gray-600 leading-relaxed text-lg whitespace-pre-line">
              {property.description}
            </p>
          </div>

          <div className="mt-auto bg-gray-900 text-white p-8 rounded-3xl flex items-center justify-between shadow-xl">
            <div>
              <p className="text-gray-400 text-sm font-medium mb-1">Listed by</p>
              <p className="text-xl font-bold">{property.owner?.email}</p>
            </div>
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-2xl font-bold flex items-center gap-3 transition-all transform hover:scale-105 active:scale-95">
              <Mail className="w-6 h-6" /> Contact Owner
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
