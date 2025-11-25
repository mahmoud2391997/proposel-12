import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MenuSection from './components/Menu';
import About from './components/About';
import Contact from './components/Contact';
import AiChef from './components/AiChef';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('home');

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return (
          <>
            <Hero onCtaClick={() => setActiveTab('menu')} />
            <MenuSection />
            <AiChef />
            <About />
          </>
        );
      case 'menu':
        return <MenuSection />;
      case 'about':
        return <About />;
      case 'contact':
        return (
            <div className="pt-20">
                <div className="max-w-3xl mx-auto py-16 px-4">
                     <h2 className="text-3xl font-bold mb-8 text-center">تواصل معنا</h2>
                     <form className="space-y-6 bg-white p-8 rounded-xl shadow-lg">
                        <div>
                            <label className="block text-sm font-medium text-stone-700 mb-2">الاسم</label>
                            <input type="text" className="w-full border border-stone-300 rounded-lg p-3 focus:ring-amber-500 focus:border-amber-500" placeholder="أدخل اسمك" />
                        </div>
                         <div>
                            <label className="block text-sm font-medium text-stone-700 mb-2">البريد الإلكتروني</label>
                            <input type="email" className="w-full border border-stone-300 rounded-lg p-3 focus:ring-amber-500 focus:border-amber-500" placeholder="example@email.com" />
                        </div>
                         <div>
                            <label className="block text-sm font-medium text-stone-700 mb-2">الرسالة</label>
                            <textarea rows={4} className="w-full border border-stone-300 rounded-lg p-3 focus:ring-amber-500 focus:border-amber-500" placeholder="كيف يمكننا مساعدتك؟"></textarea>
                        </div>
                        <button type="button" className="w-full bg-amber-600 text-white py-3 rounded-lg font-bold hover:bg-amber-700 transition">إرسال</button>
                     </form>
                </div>
            </div>
        );
      case 'ai-chef':
        return (
            <div className="pt-10 min-h-screen bg-stone-900">
                <AiChef />
            </div>
        );
      default:
        return <Hero onCtaClick={() => setActiveTab('menu')} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-stone-50">
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="flex-grow">
        {renderContent()}
      </main>
      {/* Show Contact footer always unless we are on the dedicated contact tab to avoid duplicating info visually if desired, but here we show it everywhere for SPA feel */}
      <Contact />
    </div>
  );
};

export default App;