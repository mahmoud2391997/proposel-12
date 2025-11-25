import { GoogleGenAI } from "@google/genai";
import { MENU_ITEMS } from '../constants';

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const getDishRecommendation = async (mood: string): Promise<string> => {
  if (!apiKey) {
    return "نعتذر، خدمة الذكاء الاصطناعي غير متوفرة حالياً (مفتاح API مفقود).";
  }

  const menuContext = MENU_ITEMS.map(item => `${item.name}: ${item.description} (${item.category})`).join('\n');

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `
        أنت نادل خبير في مطعم "زيتون وزعتر".
        لديك قائمة الطعام التالية:
        ${menuContext}

        المستخدم سيخبرك عن مزاجه أو ماذا يشتهي.
        بناءً على ذلك، اقترح عليه طبقاً أو طبقين من القائمة.
        كن ودوداً، مرحباً، واستخدم لغة عربية جذابة وشهية.
        اجعل الرد قصيراً (أقل من 60 كلمة).

        طلب المستخدم: "${mood}"
      `,
    });

    return response.text || "نعتذر، لم أتمكن من العثور على توصية مناسبة.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "حدث خطأ أثناء الاتصال بالشيف الذكي. يرجى المحاولة لاحقاً.";
  }
};