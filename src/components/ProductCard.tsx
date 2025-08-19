import React from 'react';
import { Product } from '../types/product';
import { Star, Leaf } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onClick: () => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onClick }) => {
  return (
    <div 
      className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer group overflow-hidden border border-gray-100 hover:border-amber-200"
      onClick={onClick}
    >
      <div className="relative overflow-hidden">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 flex items-center gap-1">
          {product.specifications.organic && <Leaf className="w-4 h-4 text-emerald-600" />}
          <span className="text-sm font-medium text-gray-700">{product.category}</span>
        </div>
      </div>
      
      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <h3 className="text-xl font-semibold text-gray-900 group-hover:text-amber-600 transition-colors">
            {product.name}
          </h3>
          <span className="text-xl font-bold text-amber-600">${product.price}</span>
        </div>
        
        <p className="text-gray-600 mb-4 line-clamp-2">{product.description}</p>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 text-amber-400 fill-current" />
            <span className="text-sm font-medium text-gray-700">{product.reviews.rating}</span>
            <span className="text-sm text-gray-500">({product.reviews.count})</span>
          </div>
          
          <button className="px-4 py-2 bg-amber-50 text-amber-700 rounded-lg hover:bg-amber-100 transition-colors font-medium text-sm">
            Know More
          </button>
        </div>
      </div>
    </div>
  );
};