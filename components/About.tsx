import React from 'react';

const About: React.FC = () => {
  return (
    <div className="py-20 bg-amber-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* Image Grid */}
          <div className="w-full lg:w-1/2">
            <div className="grid grid-cols-2 gap-4">
              <img 
                src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80" 
                alt="Restaurant Interior" 
                className="rounded-2xl shadow-lg w-full h-64 object-cover transform translate-y-8"
              />
              <img 
                src="https://images.unsplash.com/photo-1556910103-1c02745a30bf?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80" 
                alt="Chefs Cooking" 
                className="rounded-2xl shadow-lg w-full h-64 object-cover"
              />
            </div>
          </div>

          {/* Content */}
          <div className="w-full lg:w-1/2 text-right">
            <h2 className="text-4xl font-bold text-stone-800 mb-6">قصة زيتون وزعتر</h2>
            <div className="w-20 h-1 bg-amber-500 mb-8 rounded-full"></div>
            
            <p className="text-stone-600 text-lg leading-loose mb-6">
              بدأت رحلتنا من شغف عميق بالمطبخ العربي الأصيل. في "زيتون وزعتر"، نؤمن بأن الطعام ليس مجرد وجبة، بل هو تجربة ثقافية واجتماعية تجمع الأحبة.
            </p>
            
            <p className="text-stone-600 text-lg leading-loose mb-8">
              نختار مكوناتنا بعناية فائقة، من زيت الزيتون البكر القادم من جبال الشام، إلى الزعتر البري وأجود أنواع اللحوم. طهاتنا يمزجون بين الوصفات التقليدية المتوارثة وتقنيات الطهي الحديثة لتقديم أطباق لا تُنسى.
            </p>

            <div className="flex gap-8">
              <div>
                <h4 className="text-3xl font-bold text-amber-600">15+</h4>
                <p className="text-stone-500">سنة خبرة</p>
              </div>
              <div>
                <h4 className="text-3xl font-bold text-amber-600">50+</h4>
                <p className="text-stone-500">طبق مميز</p>
              </div>
              <div>
                <h4 className="text-3xl font-bold text-amber-600">4.9</h4>
                <p className="text-stone-500">تقييم الزوار</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;