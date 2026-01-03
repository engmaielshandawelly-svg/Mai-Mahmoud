
export interface CriterionDetail {
  text: string;
  knowledge: string[];
  skills: string[];
}

export interface CompetencyDetails {
  name: string;
  unitDescription: string;
  criteria: CriterionDetail[];
  knowledge: string[];
  skills: string[];
}

export interface CompetencySelection {
  id: string; // UUID
  name: string;
  selected: boolean;
  details: CompetencyDetails;
}

export interface Activity {
  id: number;
  text: string;
  grade: 1 | 2 | 3; // Added grade level
  competencies: CompetencySelection[];
  isSelected: boolean;
}

export interface GenerationResult {
  suggestedNames: string[];
  generalSummary: string;
}

export const MIN_COMPETENCIES_REQUIRED = 5;

export const defaultSpecializationNames = [
  "فني تصميم وتصنيع ذكي",
  "فني ميكاترونيكس صناعي",
  "فني صيانة أنظمة الأتمتة",
  "فني هندسة إنتاج وتصنيع",
  "فني تحكم رقمي (CNC)"
];

export const fullCompetencyData: CompetencyDetails[] = [
  {
      name: "إتقان نمذجة الأجزاء الميكانيكية (CAD)",
      unitDescription: "وحدة متخصصة تركز على إتقان برمجيات التصميم بمساعدة الحاسوب لإنشاء وتحرير النماذج ثلاثية الأبعاد وفق المعايير الدولية.",
      knowledge: ["أساسيات الرسم الهندسي", "مبادئ التصميم ثلاثي الأبعاد"],
      skills: ["استخدام برمجيات CAD", "نمذجة الأشكال المعقدة"],
      criteria: [
          {
              text: "يُنشئ نموذجًا ثلاثي الأبعاد لجزء ميكانيكي معقد بدقة هندسية.",
              knowledge: ["مبادئ النمذجة البارامترية", "أنواع التفاوتات الهندسية (GD&T)", "معايير الرسم ISO"],
              skills: ["رسم السكتشات الأساسية", "تطبيق عمليات البثق (Extrude)", "تحديد القياسات الدقيقة"]
          }
      ]
  }
];

export const sampleActivitiesText = [
  { text: "تطبيق قواعد السلامة والصحة المهنية في ورش التصنيع.", grade: 1 },
  { text: "قراءة الرسوم الهندسية البسيطة واستخدام أدوات القياس اليدوية.", grade: 1 },
  { text: "تشغيل آلات الورش الأساسية (مثقاب، منشار) وتنفيذ عمليات قطع بسيطة.", grade: 1 },
  { text: "نمذجة الأجزاء الميكانيكية البسيطة باستخدام برمجيات CAD.", grade: 2 },
  { text: "برمجة آلات التحكم الرقمي CNC للمشغولات المتوسطة.", grade: 2 },
  { text: "صيانة أنظمة التحكم الهيدروليكية والنيوماتيكية في خطوط الإنتاج.", grade: 2 },
  { text: "تصميم وتنفيذ منتجات معقدة باستخدام تقنيات التصنيع المضافة (3D Printing).", grade: 3 },
  { text: "تحليل جودة المنتجات النهائية واستخدام أجهزة القياس الرقمية الدقيقة.", grade: 3 },
  { text: "إدارة عمليات الإنتاج المبرمجة وتحسين كفاءة التصنيع الذكي.", grade: 3 }
];

export const sampleJobDescription = "يقوم فني التصميم والتصنيع الذكي بتطبيق مبادئ الثورة الصناعية الرابعة (4IR) في بيئات الإنتاج.";
