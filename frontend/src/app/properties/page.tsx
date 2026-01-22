import api from '@/lib/api';
import PropertyCard from '@/components/property/PropertyCard';

async function getProperties(searchParams: any) {
  const query = new URLSearchParams(searchParams).toString();
  try {
    const { data } = await api.get(`/properties?${query}`);
    return data.data;
  } catch (error) {
    console.error('Failed to fetch properties', error);
    return [];
  }
}

export default async function PropertiesPage({ searchParams }: { searchParams: Promise<any> }) {
  const resolvedParams = await searchParams;
  const properties = await getProperties(resolvedParams);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Discover Properties</h1>
          <p className="text-gray-500 mt-2">Find your dream home from our curated list.</p>
        </div>
      </div>

      {properties.length === 0 ? (
        <div className="text-center py-20 bg-gray-50 rounded-2xl border-2 border-dashed">
          <p className="text-gray-500">No properties found matching your criteria.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {properties.map((property: any) => (
            <PropertyCard key={property._id} property={property} />
          ))}
        </div>
      )}
    </div>
  );
}
