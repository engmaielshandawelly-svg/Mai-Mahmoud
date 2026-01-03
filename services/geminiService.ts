
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
const modelName = "gemini-3-flash-preview"; 

export const generateSpecializationData = async (jobDescription: string): Promise<{ suggestedNames: string[], generalSummary: string }> => {
  if (!process.env.API_KEY) throw new Error("API Key is missing.");
  const prompt = `بناءً على الوصف الوظيفي التالي لمهنة فنية، اقترح 5 أسماء تخصصات وملخصاً عاماً. الوصف: ${jobDescription}`;
  const response = await ai.models.generateContent({
    model: modelName,
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          suggestedNames: { type: Type.ARRAY, items: { type: Type.STRING } },
          generalSummary: { type: Type.STRING }
        },
        required: ["suggestedNames", "generalSummary"]
      }
    }
  });
  return JSON.parse(response.text);
};

export const generateActivitiesList = async (jobDescription: string): Promise<{text: string, grade: number}[]> => {
  const prompt = `أنت خبير مناهج تقنية. بناءً على الوصف الوظيفي التالي، قم بتوليد 15 نشاطاً مهنياً موزعة كالتالي:
  - 5 أنشطة للصف الأول (أساسيات، سلامة، أدوات يدوية).
  - 5 أنشطة للصف الثاني (مهارات فنية تخصصية، تشغيل معدات).
  - 5 أنشطة للصف الثالث (تنفيذ متقدم، جودة، صيانة معقدة).
  يجب أن يكون هناك تسلسل منطقي للتدريس.
  
  الوصف: ${jobDescription}`;

  const response = await ai.models.generateContent({
    model: modelName,
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: { 
        type: Type.ARRAY, 
        items: { 
          type: Type.OBJECT,
          properties: {
            text: { type: Type.STRING },
            grade: { type: Type.INTEGER, description: "1 or 2 or 3" }
          },
          required: ["text", "grade"]
        } 
      }
    }
  });
  return JSON.parse(response.text);
};

export const generateFullManualContent = async (specialization: string, activities: any[]): Promise<string> => {
  if (!process.env.API_KEY) throw new Error("API Key is missing.");

  const context = activities.map(a => `- الصف ${a.grade} - نشاط: ${a.text} (جدارات: ${a.competencies.filter((c:any) => c.selected).map((c:any)=>c.name).join('، ')})`).join('\n');

  const prompt = `أنت خبير تأليف مناهج تقنية دولي. قم بتأليف "كتاب تعليمي متكامل" لتخصص "${specialization}".
  يجب أن يكون المحتوى مرتباً حسب الصفوف الدراسية (الأول، الثاني، الثالث).
  المحتوى يجب أن يكون غزيراً وتفصيلياً (20-30 صفحة).
  
  الهيكل المطلوب:
  1. مقدمة عن المنهج المزدوج وتوزيع السنوات.
  2. قسم خاص لكل صف دراسي يحتوي على شرح نظري وعملي للأنشطة والجدارات المرتبطة به.
  3. [وصف صورة توضيحية]: أضف وصفاً دقيقاً لصورة فنية في كل قسم.
  4. تعليمات السلامة والجودة والتمارين.

  السياق:
  ${context}
  
  اللغة: عربية تقنية رصينة. ابدأ بالكتابة فوراً بشكل متسلسل ودسم.`;

  try {
    const response = await ai.models.generateContent({
      model: modelName,
      contents: prompt,
      config: {
        maxOutputTokens: 8000,
        thinkingConfig: { thinkingBudget: 1500 }
      }
    });
    return response.text || "";
  } catch (error) {
    console.error("Manual Generation Error:", error);
    throw error;
  }
};

export const generateCompetenciesForActivities = async (selectedActivities: any[]): Promise<any[]> => {
  const activitiesStr = selectedActivities.map(a => `النشاط (الصف ${a.grade}): ${a.text}`).join('\n');
  const prompt = `أنت خبير في تصميم المناهج المهنية. لكل نشاط مهني مما يلي، قم بتوليد 5 جدارات على الأقل (يمكن أن تزيد).
  يجب أن تراعي الجدارات المستوى الدراسي لكل نشاط.
  
  لكل جدارة، وفر: اسم الجدارة، وصف الوحدة، 7 معارف على الأقل، 5 مهارات على الأقل، ومعايير أداء.

الأنشطة:
${activitiesStr}`;

  const schema = {
    type: Type.ARRAY,
    items: {
      type: Type.OBJECT,
      properties: {
        activityIndex: { type: Type.INTEGER },
        competencies: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING },
              unitDescription: { type: Type.STRING },
              knowledge: { type: Type.ARRAY, items: { type: Type.STRING } },
              skills: { type: Type.ARRAY, items: { type: Type.STRING } },
              criteria: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    text: { type: Type.STRING },
                    knowledge: { type: Type.ARRAY, items: { type: Type.STRING } },
                    skills: { type: Type.ARRAY, items: { type: Type.STRING } }
                  }
                }
              }
            }
          }
        }
      }
    }
  };
  const response = await ai.models.generateContent({
    model: modelName,
    contents: prompt,
    config: { 
      responseMimeType: "application/json", 
      responseSchema: schema,
      thinkingConfig: { thinkingBudget: 1000 }
    }
  });
  return JSON.parse(response.text);
};
