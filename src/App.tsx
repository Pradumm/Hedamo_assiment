import React, { useState, useMemo } from 'react';
import { ProductCard } from './components/ProductCard';
import { ProductModal } from './components/ProductModal';
import { SearchBar } from './components/SearchBar';
import { products } from './data/products';
import { Product } from './types/product';
import { Bone as Honey, Sparkles, Search } from 'lucide-react'; // ✅ added Search here

function App() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredProducts = useMemo(() => {
    if (!products || !Array.isArray(products)) return []; // safe check

    const term = searchTerm.toLowerCase();

    return products.filter(product =>
      (product?.name?.toLowerCase() || '').includes(term) ||
      (product?.description?.toLowerCase() || '').includes(term) ||
      (product?.category?.toLowerCase() || '').includes(term)
    );
  }, [searchTerm]);

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedProduct(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50">
      {/* Header */}
      <header className="relative overflow-hidden bg-white/80 backdrop-blur-sm border-b border-amber-100">
        <div className="absolute inset-0 bg-gradient-to-r from-amber-500/5 to-orange-500/5"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center space-y-4">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="p-3 bg-gradient-to-br from-amber-400 to-orange-500 rounded-2xl">
                <Honey className="w-8 h-8 text-white" />
              </div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
                Hedamo
              </h1>
              <Sparkles className="w-6 h-6 text-amber-500" />
            </div>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Premium organic honey collection sourced from the finest farms worldwide
            </p>
            <div className="pt-4">
              <SearchBar value={searchTerm} onChange={setSearchTerm} />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Stats Bar */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 text-center border border-amber-100">
            <div className="text-3xl font-bold text-amber-600 mb-2">{products?.length}</div>
            <div className="text-gray-600">Premium Products</div>
          </div>
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 text-center border border-amber-100">
            <div className="text-3xl font-bold text-emerald-600 mb-2">100%</div>
            <div className="text-gray-600">Organic Certified</div>
          </div>
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 text-center border border-amber-100">
            <div className="text-3xl font-bold text-blue-600 mb-2">4.8★</div>
            <div className="text-gray-600">Average Rating</div>
          </div>
        </div>

        {/* Products Grid */}
        <div className="space-y-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              Our Premium Collection
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Discover our carefully curated selection of organic honey varieties,
              each with unique flavors and health benefits.
            </p>
          </div>

          {filteredProducts?.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProducts?.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onClick={() => handleProductClick(product)}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <div className="text-gray-400 mb-4">
                <Search className="w-16 h-16 mx-auto" /> {/* ✅ fixed import */}
              </div>
              <h3 className="text-xl font-semibold text-gray-600 mb-2">No products found</h3>
              <p className="text-gray-500">Try adjusting your search terms</p>
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white/80 backdrop-blur-sm border-t border-amber-100 py-8 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Honey className="w-5 h-5 text-amber-500" />
            <span className="text-gray-600">© 2024 Hedamo. Premium organic honey since 1995.</span>
          </div>
          <p className="text-sm text-gray-500">
            Sustainably sourced • Organically certified • Ethically produced
          </p>
        </div>
      </footer>

      {/* Product Detail Modal */}
      <ProductModal
        product={selectedProduct}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </div>
  );
}

export default App;
