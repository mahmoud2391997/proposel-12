import React from 'react';
import { ChevronDown } from 'lucide-react';
import { APP_DESCRIPTION } from '../constants';

interface HeroProps {
  onCtaClick: () => void;
}

const Hero: React.FC<HeroProps> = ({ onCtaClick }) => {
  return (
    <div className="relative h-[80vh] w-full bg-stone-900 overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1544025162-d76690b6d029?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80")' }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-stone-900 via-stone-900/60 to-stone-900/30"></div>
      </div>

      {/* Content */}
      <div className="relative h-full max-w-7xl mx-auto px-4 flex flex-col justify-center items-center text-center">
        <h1 className="text-5xl md:text-7xl font-bold text-amber-50 mb-6 drop-shadow-lg leading-tight">
          تذوق الأصالة <br />
          <span className="text-amber-500">في كل لقمة</span>
        </h1>
        <p className="text-xl md:text-2xl text-stone-200 mb-10 max-w-2xl font-light">
          {APP_DESCRIPTION}
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <button 
            onClick={onCtaClick}
            className="px-8 py-4 bg-amber-600 hover:bg-amber-700 text-white text-lg font-bold rounded-full transition-transform transform hover:scale-105 shadow-xl"
          >
            تصفح القائمة
          </button>
          <button className="px-8 py-4 bg-transparent border-2 border-stone-100 hover:bg-stone-100/10 text-white text-lg font-bold rounded-full transition-colors">
            احجز طاولتك
          </button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ChevronDown className="h-10 w-10 text-stone-400" />
      </div>
    </div>
  );
};

export default Hero;