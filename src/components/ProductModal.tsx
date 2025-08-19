import React from 'react';
import { Product } from '../types/product';
import { X, Star, Leaf, Calendar, MapPin, Award, Package, Clock, Thermometer } from 'lucide-react';

interface ProductModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({ product, isOpen, onClose }) => {
  if (!isOpen || !product) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50 backdrop-blur-sm">
      <div className="bg-white rounded-3xl max-w-6xl w-full max-h-[90vh] overflow-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-100 p-6 rounded-t-3xl flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">{product.name}</h2>
            <p className="text-gray-600 mt-1">{product.description}</p>
          </div>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-6 h-6 text-gray-500" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Hero Section */}
          <div className="grid lg:grid-cols-2 gap-8 mb-8">
            <div className="relative rounded-2xl overflow-hidden">
              <img 
                src={product.image} 
                alt={product.name}
                className="w-full h-96 object-cover"
              />
            </div>
            
            <div className="space-y-6">
              <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-3xl font-bold text-amber-600">${product.price}</span>
                  <div className="flex items-center gap-2">
                    {product.specifications.organic && (
                      <div className="flex items-center gap-1 bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-sm">
                        <Leaf className="w-4 h-4" />
                        Organic
                      </div>
                    )}
                  </div>
                </div>
                
                <div className="flex items-center gap-2 mb-4">
                  <Star className="w-5 h-5 text-amber-400 fill-current" />
                  <span className="font-semibold">{product.reviews.rating}</span>
                  <span className="text-gray-600">({product.reviews.count} reviews)</span>
                </div>
                
                <div className="flex flex-wrap gap-2">
                  {product.features.map((feature, index) => (
                    <span key={index} className="bg-white/80 px-3 py-1 rounded-full text-sm text-gray-700">
                      {feature}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Cards Grid - Samsung Weather Inspired */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Nutrition Card */}
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 hover:shadow-lg transition-all duration-300 hover:scale-[1.02]">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-blue-100 rounded-full">
                  <Package className="w-5 h-5 text-blue-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900">Nutrition Facts</h3>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Calories</span>
                  <span className="font-semibold">{product.nutrition.calories}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Sugar</span>
                  <span className="font-semibold">{product.nutrition.sugar}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Protein</span>
                  <span className="font-semibold">{product.nutrition.protein}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Carbs</span>
                  <span className="font-semibold">{product.nutrition.carbs}</span>
                </div>
              </div>
            </div>

            {/* Traceability Card */}
            <div className="bg-gradient-to-br from-emerald-50 to-green-50 rounded-2xl p-6 hover:shadow-lg transition-all duration-300 hover:scale-[1.02]">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-emerald-100 rounded-full">
                  <MapPin className="w-5 h-5 text-emerald-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900">Traceability</h3>
              </div>
              <div className="space-y-3">
                <div>
                  <span className="text-gray-600 text-sm">Origin</span>
                  <p className="font-medium">{product.traceability.origin}</p>
                </div>
                <div>
                  <span className="text-gray-600 text-sm">Harvest Date</span>
                  <p className="font-medium">{product.traceability.harvestDate}</p>
                </div>
                <div>
                  <span className="text-gray-600 text-sm">Batch Number</span>
                  <p className="font-medium">{product.traceability.batchNumber}</p>
                </div>
              </div>
            </div>

            {/* Reviews Card */}
            <div className="bg-gradient-to-br from-amber-50 to-yellow-50 rounded-2xl p-6 hover:shadow-lg transition-all duration-300 hover:scale-[1.02]">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-amber-100 rounded-full">
                  <Star className="w-5 h-5 text-amber-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900">Customer Reviews</h3>
              </div>
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Star className="w-6 h-6 text-amber-400 fill-current" />
                  <span className="text-2xl font-bold">{product.reviews.rating}</span>
                  <span className="text-gray-600">out of 5</span>
                </div>
                <p className="text-gray-600">{product.reviews.count} reviews</p>
                <div className="flex flex-wrap gap-2">
                  {product.reviews.highlights.map((highlight, index) => (
                    <span key={index} className="bg-amber-100 text-amber-800 px-2 py-1 rounded text-xs">
                      {highlight}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Specifications Card */}
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 hover:shadow-lg transition-all duration-300 hover:scale-[1.02]">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-purple-100 rounded-full">
                  <Award className="w-5 h-5 text-purple-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900">Specifications</h3>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Weight</span>
                  <span className="font-semibold">{product.specifications.weight}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Shelf Life</span>
                  <span className="font-semibold">{product.specifications.shelf_life}</span>
                </div>
                <div>
                  <span className="text-gray-600 text-sm">Storage</span>
                  <p className="font-medium">{product.specifications.storage}</p>
                </div>
              </div>
            </div>

            {/* Certifications Card */}
            <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-2xl p-6 hover:shadow-lg transition-all duration-300 hover:scale-[1.02]">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-orange-100 rounded-full">
                  <Award className="w-5 h-5 text-orange-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900">Certifications</h3>
              </div>
              <div className="space-y-2">
                {product.traceability.certification.map((cert, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-orange-400 rounded-full"></div>
                    <span className="text-gray-700">{cert}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Info Card */}
            <div className="bg-gradient-to-br from-gray-50 to-slate-50 rounded-2xl p-6 hover:shadow-lg transition-all duration-300 hover:scale-[1.02]">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-gray-100 rounded-full">
                  <Clock className="w-5 h-5 text-gray-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900">Quick Info</h3>
              </div>
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-gray-500" />
                  <span className="text-sm text-gray-600">Harvested {product.traceability.harvestDate}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Thermometer className="w-4 h-4 text-gray-500" />
                  <span className="text-sm text-gray-600">{product.specifications.storage}</span>
                </div>
                <div className="bg-white rounded-lg p-3">
                  <span className="text-xs text-gray-500">Category</span>
                  <p className="font-medium">{product.category}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};