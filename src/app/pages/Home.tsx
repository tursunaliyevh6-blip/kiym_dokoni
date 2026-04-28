import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';
import { api } from '../lib/api';
import { categories } from '../lib/mockData';
import { ProductCard } from '../components/ProductCard';
import { Button } from '../components/Button';

export const Home = () => {
  const { data: products = [], isLoading } = useQuery({
    queryKey: ['products'],
    queryFn: api.products.getAll,
  });

  const featuredProducts = products.slice(0, 4);

  return (
    <div>
      <section className="bg-gray-900 text-white">
        <div className="container mx-auto px-4 py-24 md:py-32">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Elevate Your Style
            </h1>
            <p className="text-xl text-gray-300 mb-8">
              Discover our curated collection of premium clothing designed for the modern individual.
            </p>
            <Link to="/products">
              <Button variant="outline" className="!border-white !text-white hover:!bg-white hover:!text-black">
                Shop Now
                <ArrowRight className="inline-block ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-16">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold mb-2">Featured Products</h2>
            <p className="text-gray-600">Handpicked items just for you</p>
          </div>
          <Link to="/products" className="text-sm hover:underline">
            View All →
          </Link>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-96 bg-gray-200 rounded-xl animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>

      <section className="bg-gray-50 py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8 text-center">Shop by Category</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {categories.filter(c => c !== 'All').map(category => (
              <Link
                key={category}
                to={`/products?category=${encodeURIComponent(category)}`}
                className="group p-8 bg-white rounded-xl border border-gray-200 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 text-center"
              >
                <h3 className="font-medium group-hover:text-black transition-colors">
                  {category}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
