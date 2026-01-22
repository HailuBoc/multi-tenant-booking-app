'use client';
import { useEffect, useState } from 'react';
import { useAuthStore } from '@/store/useStore';
import { useRouter } from 'next/navigation';
import api from '@/lib/api';
import { Plus, Edit, Send, Trash2 } from 'lucide-react';

export default function OwnerDashboard() {
  const { user } = useAuthStore();
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  const fetchMyProperties = async () => {
    try {
      // For owners, we might need a specific endpoint or just filter by ownerId if allowed
      // In this demo, we'll assume the /properties endpoint can filter by user if specific query is passed
      const { data } = await api.get(`/properties?owner=${user?.id}`);
      setProperties(data.data.filter((p: any) => p.owner._id === user?.id));
    } catch (error) {
      console.error('Failed to fetch properties', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!user || user.role !== 'Property Owner') {
      router.push('/login');
      return;
    }
    fetchMyProperties();
  }, [user]);

  const handlePublish = async (id: string) => {
    try {
      await api.patch(`/properties/${id}/publish`);
      fetchMyProperties();
      alert('Property published successfully!');
    } catch (err: any) {
      alert(err.response?.data?.message || 'Failed to publish');
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to archive this property?')) {
      try {
        await api.delete(`/properties/${id}`);
        fetchMyProperties();
      } catch (err) {
        alert('Failed to delete');
      }
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex justify-between items-center mb-10">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Owner Dashboard</h1>
          <p className="text-gray-500 mt-1">Manage your listings and performance.</p>
        </div>
        <button className="bg-blue-600 text-white px-6 py-3 rounded-lg font-bold flex items-center gap-2 hover:bg-blue-700 transition">
          <Plus className="w-5 h-5" /> Add Property
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="px-6 py-4 text-sm font-semibold text-gray-600 uppercase">Property</th>
                <th className="px-6 py-4 text-sm font-semibold text-gray-600 uppercase">Location</th>
                <th className="px-6 py-4 text-sm font-semibold text-gray-600 uppercase">Price</th>
                <th className="px-6 py-4 text-sm font-semibold text-gray-600 uppercase">Status</th>
                <th className="px-6 py-4 text-sm font-semibold text-gray-600 uppercase text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {loading ? (
                <tr>
                  <td colSpan={5} className="px-6 py-10 text-center">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
                  </td>
                </tr>
              ) : properties.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-10 text-center text-gray-500">
                    No properties listed yet. Start by adding one!
                  </td>
                </tr>
              ) : (
                properties.map((property: any) => (
                  <tr key={property._id} className="hover:bg-gray-50/50">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <img 
                          src={property.images[0] || 'https://via.placeholder.com/80'} 
                          className="w-12 h-12 rounded-lg object-cover"
                        />
                        <span className="font-medium text-gray-900">{property.title}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-gray-600 text-sm">{property.location}</td>
                    <td className="px-6 py-4 font-semibold text-gray-900">${property.price.toLocaleString()}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-semibold ${
                        property.status === 'published' ? 'bg-green-100 text-green-700' : 
                        property.status === 'draft' ? 'bg-yellow-100 text-yellow-700' : 
                        'bg-red-100 text-red-700'
                      }`}>
                        {property.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-2">
                        {property.status === 'draft' && (
                          <>
                            <button className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition">
                              <Edit className="w-5 h-5" />
                            </button>
                            <button 
                              onClick={() => handlePublish(property._id)}
                              className="p-2 text-gray-600 hover:text-green-600 hover:bg-green-50 rounded-lg transition"
                            >
                              <Send className="w-5 h-5" />
                            </button>
                          </>
                        )}
                        <button 
                          onClick={() => handleDelete(property._id)}
                          className="p-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
