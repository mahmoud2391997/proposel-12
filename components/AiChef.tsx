import React, { useState } from 'react';
import { Sparkles, ChefHat, Send } from 'lucide-react';
import { getDishRecommendation } from '../services/geminiService';

const AiChef: React.FC = () => {
  const [input, setInput] = useState('');
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);

  const handleAskChef = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    setLoading(true);
    setResponse('');
    
    try {
      const result = await getDishRecommendation(input);
      setResponse(result);
    } catch (err) {
      setResponse("حدث خطأ بسيط، حاول مرة أخرى.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="py-20 bg-stone-900 text-white relative overflow-hidden">
      {/* Decorative Circles */}
      <div className="absolute -top-20 -right-20 w-96 h-96 bg-amber-600/20 rounded-full blur-3xl"></div>
      <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-stone-700/20 rounded-full blur-3xl"></div>

      <div className="max-w-4xl mx-auto px-4 relative z-10">
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center p-4 bg-stone-800 rounded-full mb-6 ring-4 ring-stone-800/50">
            <Sparkles className="w-8 h-8 text-amber-500 ml-2" />
            <ChefHat className="w-8 h-8 text-stone-200" />
          </div>
          <h2 className="text-4xl font-bold mb-4">محتار ماذا تطلب؟</h2>
          <p className="text-stone-300 text-lg">أخبر "الشيف الذكي" عن مزاجك الحالي (جوعان، أريد شي خفيف، احتفال...) وسيقترح عليك أفضل طبق!</p>
        </div>

        <div className="bg-stone-800/80 backdrop-blur-sm p-8 rounded-2xl shadow-2xl border border-stone-700">
          <form onSubmit={handleAskChef} className="relative">
            <div className="flex flex-col sm:flex-row gap-4">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="مثال: أحتاج وجبة دسمة باللحم..."
                className="flex-1 bg-stone-900 border border-stone-600 text-white rounded-xl px-6 py-4 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 placeholder-stone-500"
              />
              <button
                type="submit"
                disabled={loading}
                className="bg-amber-600 hover:bg-amber-700 disabled:bg-stone-600 text-white px-8 py-4 rounded-xl font-bold flex items-center justify-center transition-colors min-w-[140px]"
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-white rounded-full animate-bounce"></span>
                    <span className="w-2 h-2 bg-white rounded-full animate-bounce delay-100"></span>
                    <span className="w-2 h-2 bg-white rounded-full animate-bounce delay-200"></span>
                  </span>
                ) : (
                  <>
                    <span>اقتراح</span>
                    <Send className="w-5 h-5 mr-2 rotate-180" />
                  </>
                )}
              </button>
            </div>
          </form>

          {response && (
            <div className="mt-8 p-6 bg-stone-900/50 rounded-xl border border-amber-900/30 animate-fade-in">
              <div className="flex items-start gap-4">
                <ChefHat className="w-8 h-8 text-amber-500 shrink-0 mt-1" />
                <div>
                  <h4 className="font-bold text-amber-500 mb-2">توصية الشيف:</h4>
                  <p className="text-lg leading-relaxed text-stone-200">{response}</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AiChef;