'use client';
import { useEffect, useState } from 'react';
import { useAuthStore } from '@/store/useStore';
import { useRouter } from 'next/navigation';
import api from '@/lib/api';
import { Users, Home, CheckCircle, Trash2 } from 'lucide-react';

export default function AdminDashboard() {
  const { user } = useAuthStore();
  const [metrics, setMetrics] = useState<any>(null);
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  const fetchData = async () => {
    try {
      const [metricsRes, propertiesRes] = await Promise.all([
        api.get('/properties/metrics'),
        api.get('/properties?status=all') // We'll need to update backend to support status=all for admin
      ]);
      setMetrics(metricsRes.data.data);
      setProperties(propertiesRes.data.data);
    } catch (error) {
      console.error('Failed to fetch admin data', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!user || user.role !== 'Admin') {
      router.push('/login');
      return;
    }
    fetchData();
  }, [user]);

  const handleDelete = async (id: string) => {
    if (confirm('Admin: Are you sure you want to archive this property?')) {
      try {
        await api.delete(`/properties/${id}`);
        fetchData();
      } catch (err) {
        alert('Failed to delete');
      }
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-gray-900">System Administration</h1>
        <p className="text-gray-500 mt-1">Global management and system metrics.</p>
      </div>

      {/* Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="bg-white p-8 rounded-2xl shadow-sm border flex items-center gap-6">
          <div className="w-14 h-14 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center">
            <Users className="w-8 h-8" />
          </div>
          <div>
            <p className="text-sm text-gray-500 uppercase font-semibold">Total Users</p>
            <p className="text-3xl font-bold text-gray-900">{metrics?.totalUsers || 0}</p>
          </div>
        </div>
        <div className="bg-white p-8 rounded-2xl shadow-sm border flex items-center gap-6">
          <div className="w-14 h-14 bg-indigo-100 text-indigo-600 rounded-xl flex items-center justify-center">
            <Home className="w-8 h-8" />
          </div>
          <div>
            <p className="text-sm text-gray-500 uppercase font-semibold">Total Listings</p>
            <p className="text-3xl font-bold text-gray-900">{metrics?.totalProperties || 0}</p>
          </div>
        </div>
        <div className="bg-white p-8 rounded-2xl shadow-sm border flex items-center gap-6">
          <div className="w-14 h-14 bg-green-100 text-green-600 rounded-xl flex items-center justify-center">
            <CheckCircle className="w-8 h-8" />
          </div>
          <div>
            <p className="text-sm text-gray-500 uppercase font-semibold">Published</p>
            <p className="text-3xl font-bold text-gray-900">{metrics?.publishedProperties || 0}</p>
          </div>
        </div>
      </div>

      {/* Global Property List */}
      <div className="bg-white rounded-2xl shadow-sm border overflow-hidden">
        <div className="p-6 border-b bg-gray-50/50">
          <h2 className="text-lg font-bold">Manage All Properties</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50/50 border-b">
              <tr>
                <th className="px-6 py-4 text-sm font-semibold text-gray-600 uppercase">Property</th>
                <th className="px-6 py-4 text-sm font-semibold text-gray-600 uppercase">Owner</th>
                <th className="px-6 py-4 text-sm font-semibold text-gray-600 uppercase">Status</th>
                <th className="px-6 py-4 text-sm font-semibold text-gray-600 uppercase text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {loading ? (
                <tr>
                  <td colSpan={4} className="px-6 py-10 text-center">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
                  </td>
                </tr>
              ) : (
                properties.map((property: any) => (
                  <tr key={property._id} className="hover:bg-gray-50/50">
                    <td className="px-6 py-4 font-medium text-gray-900">{property.title}</td>
                    <td className="px-6 py-4 text-gray-600 text-sm">{property.owner?.email}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-semibold ${
                        property.status === 'published' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                      }`}>
                        {property.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button 
                        onClick={() => handleDelete(property._id)}
                        className="p-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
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
