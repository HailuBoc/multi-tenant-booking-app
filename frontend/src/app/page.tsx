import Link from 'next/link';
import { ArrowRight, Shield, Home, Users } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center bg-gray-900 text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=2070" 
            className="w-full h-full object-cover opacity-40"
            alt="Hero Background"
          />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto text-center px-4">
          <h1 className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tight">
            The Future of <span className="text-blue-500">Property Listing</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-10 leading-relaxed">
            A premium, multi-tenant platform for property owners, admins, and home seekers.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link 
              href="/properties" 
              className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-bold text-lg transition-all flex items-center justify-center gap-2"
            >
              Explore Listings <ArrowRight className="w-5 h-5" />
            </Link>
            <Link 
              href="/register" 
              className="px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/30 rounded-full font-bold text-lg transition-all"
            >
              Become an Owner
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Why Choose HuluProperties?</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">Built with modern technologies to provide the best experience for everyone.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="p-8 rounded-2xl bg-blue-50/50 border border-blue-100 hover:shadow-lg transition-all">
              <Shield className="w-12 h-12 text-blue-600 mb-6" />
              <h3 className="text-xl font-bold mb-4">RBAC Protection</h3>
              <p className="text-gray-600">Advanced role-based access control for Admins, Owners, and Users.</p>
            </div>
            <div className="p-8 rounded-2xl bg-indigo-50/50 border border-indigo-100 hover:shadow-lg transition-all">
              <Home className="w-12 h-12 text-indigo-600 mb-6" />
              <h3 className="text-xl font-bold mb-4">Owner Dashboard</h3>
              <p className="text-gray-600">Complete control over your properties, from draft to published.</p>
            </div>
            <div className="p-8 rounded-2xl bg-violet-50/50 border border-violet-100 hover:shadow-lg transition-all">
              <Users className="w-12 h-12 text-violet-600 mb-6" />
              <h3 className="text-xl font-bold mb-4">Seamless Search</h3>
              <p className="text-gray-600">Fast SSR-powered searches and persistent favorites for users.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
