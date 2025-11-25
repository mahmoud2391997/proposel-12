import React, { useState } from 'react';
import { MENU_ITEMS } from '../constants';
import { Category } from '../types';

const MenuSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<Category | 'الكل'>('الكل');

  const categories = ['الكل', ...Object.values(Category)];

  const filteredItems = activeCategory === 'الكل' 
    ? MENU_ITEMS 
    : MENU_ITEMS.filter(item => item.category === activeCategory);

  return (
    <div className="py-16 bg-stone-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-stone-800 mb-4">قائمة الطعام</h2>
          <div className="w-24 h-1 bg-amber-500 mx-auto rounded-full"></div>
          <p className="mt-4 text-stone-600">نقدم لكم أشهى الأطباق المحضرة بعناية من أجود المكونات</p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat as Category | 'الكل')}
              className={`px-6 py-2 rounded-full text-sm md:text-base transition-all duration-300 ${
                activeCategory === cat
                  ? 'bg-stone-800 text-white shadow-lg scale-105'
                  : 'bg-white text-stone-600 border border-stone-200 hover:bg-stone-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item) => (
            <div key={item.id} className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-stone-100">
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
                {item.popular && (
                  <div className="absolute top-4 right-4 bg-amber-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                    الأكثر طلباً
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <p className="text-white font-medium">{item.category}</p>
                </div>
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-bold text-stone-800">{item.name}</h3>
                  <span className="text-amber-600 font-bold text-lg">{item.price}</span>
                </div>
                <p className="text-stone-500 text-sm leading-relaxed mb-4">{item.description}</p>
                <button className="w-full py-2 border-2 border-stone-200 text-stone-600 font-semibold rounded-lg hover:bg-stone-800 hover:text-white hover:border-stone-800 transition-colors">
                  إضافة للطلب
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MenuSection;