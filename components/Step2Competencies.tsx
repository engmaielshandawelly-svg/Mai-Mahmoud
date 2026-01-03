
import React, { useState } from 'react';
import { Activity } from '../types';
import { CheckSquare, ChevronDown, ChevronUp, AlertCircle, Wand2, Loader2, Info } from 'lucide-react';

interface Step2Props {
  activities: Activity[];
  onToggleCompetency: (activityId: number, competencyId: string) => void;
  error: string | null;
  onGenerateSmartCompetencies: () => Promise<void>;
  isGenerating: boolean;
}

const Step2Competencies: React.FC<Step2Props> = ({ 
  activities, 
  onToggleCompetency, 
  error,
  onGenerateSmartCompetencies,
  isGenerating
}) => {
  const [expandedActivityId, setExpandedActivityId] = useState<number | null>(null);

  const toggleExpand = (id: number) => {
    setExpandedActivityId(expandedActivityId === id ? null : id);
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      <h2 className="text-2xl font-bold text-gray-900">الخطوة 2: تحديد وربط الجدارات للأنشطة</h2>
      
      {/* AI Generation Call to Action */}
      <div className="bg-gradient-to-r from-indigo-50 to-blue-50 border border-indigo-100 p-6 rounded-xl shadow-sm">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div>
                <h3 className="text-lg font-bold text-indigo-900 mb-2 flex items-center">
                    <Wand2 className="w-5 h-5 ml-2 text-indigo-600" />
                    توليد الجدارات الذكية (AI)
                </h3>
                <p className="text-indigo-700 text-sm">
                    استخدم الذكاء الاصطناعي لتحليل الأنشطة التي اخترتها واستنتاج 
                    <strong> المعارف (7+ نقاط) </strong> و 
                    <strong> المهارات العملية </strong> 
                    بشكل تلقائي ودقيق.
                </p>
            </div>
            <button
                onClick={onGenerateSmartCompetencies}
                disabled={isGenerating}
                className={`
                    flex items-center justify-center px-6 py-3 rounded-lg font-bold text-white shadow-md transition-all whitespace-nowrap
                    ${isGenerating 
                        ? 'bg-indigo-300 cursor-not-allowed' 
                        : 'bg-indigo-600 hover:bg-indigo-700 hover:shadow-lg transform hover:-translate-y-0.5'
                    }
                `}
            >
                {isGenerating ? (
                    <>
                        <Loader2 className="w-5 h-5 ml-2 animate-spin" />
                        جاري التحليل...
                    </>
                ) : (
                    <>
                        <SparklesIcon className="w-5 h-5 ml-2" />
                        توليد المعارف والمهارات
                    </>
                )}
            </button>
        </div>
      </div>

      <div className="bg-blue-50 border-r-4 border-blue-500 p-4 rounded-l-lg flex items-start">
        <Info className="w-5 h-5 ml-3 text-blue-600 mt-0.5" />
        <p className="text-blue-800 text-sm leading-relaxed">
             يرجى تفعيل الجدارات المناسبة لكل نشاط. يجب أن يحتوي كل نشاط على جدارة واحدة على الأقل للمضي قدماً. 
             تفعيل الجدارة يظهر لك ملخص المعارف والمهارات المرتبطة بها.
        </p>
      </div>

      {error && (
        <div className="p-4 bg-red-50 text-red-700 border border-red-200 rounded-lg flex items-center animate-shake">
            <AlertCircle className="w-5 h-5 ml-2" />
            <span className="font-semibold">{error}</span>
        </div>
      )}

      <div className="space-y-4">
        {activities.map((activity) => {
            const selectedCount = activity.competencies.filter(c => c.selected).length;
            const hasCompetencies = activity.competencies.length > 0;
            const isExpanded = expandedActivityId === activity.id;

            return (
                <div key={activity.id} className={`border rounded-xl shadow-sm transition-all duration-300 overflow-hidden ${isExpanded ? 'ring-2 ring-indigo-100' : ''} ${hasCompetencies ? 'border-gray-200 bg-white' : 'border-yellow-200 bg-yellow-50'}`}>
                    <div 
                        onClick={() => toggleExpand(activity.id)}
                        className={`flex flex-col md:flex-row md:items-center justify-between p-4 cursor-pointer transition-colors ${isExpanded ? 'bg-indigo-50/30' : 'hover:bg-gray-50'}`}
                    >
                        <div className="flex-1 font-medium text-gray-800 text-lg ml-4">
                            <span className="font-bold text-gray-400 ml-2">{activity.id}.</span>
                            {activity.text}
                        </div>
                        
                        <div className="flex items-center mt-2 md:mt-0 gap-3">
                            <div className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold transition-colors ${selectedCount > 0 ? 'bg-green-100 text-green-800 border border-green-200' : 'bg-gray-100 text-gray-500 border border-gray-200'}`}>
                                {selectedCount} جدارات مختارة
                            </div>
                            {isExpanded ? <ChevronUp className="w-5 h-5 text-gray-400" /> : <ChevronDown className="w-5 h-5 text-gray-400" />}
                        </div>
                    </div>

                    {isExpanded && (
                        <div className="p-4 bg-gray-50 border-t border-gray-200 animate-slideDown">
                            {hasCompetencies ? (
                                <div className="space-y-3">
                                    {activity.competencies.map((comp) => (
                                        <div 
                                            key={comp.id}
                                            onClick={() => onToggleCompetency(activity.id, comp.id)}
                                            className={`
                                                p-4 rounded-lg border transition-all duration-300 cursor-pointer relative group
                                                ${comp.selected 
                                                    ? 'bg-white border-indigo-400 shadow-md transform translate-x-1' 
                                                    : 'bg-gray-50/50 border-gray-200 opacity-60 hover:opacity-100'
                                                }
                                            `}
                                        >
                                            {comp.selected && (
                                                <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-indigo-500 rounded-r-lg"></div>
                                            )}
                                            
                                            <div className="flex items-center justify-between mb-2">
                                                <div className="flex items-center">
                                                    <div 
                                                        className={`w-6 h-6 rounded border-2 flex items-center justify-center ml-3 transition-all ${comp.selected ? 'bg-indigo-600 border-indigo-600 scale-110' : 'bg-white border-gray-300 group-hover:border-indigo-300'}`}
                                                    >
                                                        {comp.selected && <CheckSquare className="w-4 h-4 text-white" />}
                                                    </div>
                                                    <h4 className={`font-bold transition-colors ${comp.selected ? 'text-indigo-900' : 'text-gray-600'}`}>
                                                        {comp.name}
                                                    </h4>
                                                </div>
                                            </div>
                                            
                                            <div className={`grid grid-cols-1 md:grid-cols-2 gap-4 mt-2 pr-9 transition-all duration-500 overflow-hidden ${comp.selected ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
                                                <div className="text-sm bg-blue-50/50 p-3 rounded-lg border border-blue-100">
                                                    <span className="font-bold text-blue-800 block mb-2 text-xs uppercase tracking-wide">المعارف النظرية ({comp.details.knowledge.length})</span>
                                                    <ul className="list-disc list-inside text-gray-600 space-y-1">
                                                        {comp.details.knowledge.slice(0, 3).map((k, i) => (
                                                            <li key={i} className="truncate text-xs">{k}</li>
                                                        ))}
                                                        {comp.details.knowledge.length > 3 && <li className="text-[10px] text-blue-400 font-bold mr-4">+ {comp.details.knowledge.length - 3} معارف إضافية...</li>}
                                                    </ul>
                                                </div>
                                                <div className="text-sm bg-green-50/50 p-3 rounded-lg border border-green-100">
                                                    <span className="font-bold text-green-800 block mb-2 text-xs uppercase tracking-wide">المهارات العملية ({comp.details.skills.length})</span>
                                                    <ul className="list-disc list-inside text-gray-600 space-y-1">
                                                         {comp.details.skills.slice(0, 3).map((s, i) => (
                                                            <li key={i} className="truncate text-xs">{s}</li>
                                                        ))}
                                                        {comp.details.skills.length > 3 && <li className="text-[10px] text-green-400 font-bold mr-4">+ {comp.details.skills.length - 3} مهارات إضافية...</li>}
                                                    </ul>
                                                </div>
                                            </div>
                                            
                                            {!comp.selected && (
                                                <div className="pr-9 text-xs text-gray-400 italic">
                                                    انقر لتفعيل الجدارة واستعراض محتواها...
                                                </div>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="text-center py-10 text-gray-500 bg-white rounded-lg border border-dashed border-gray-300">
                                    <div className="bg-gray-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                                        <Wand2 className="w-8 h-8 text-gray-300" />
                                    </div>
                                    <p className="font-medium">بانتظار تحليل الجدارات</p>
                                    <p className="text-sm text-gray-400 mt-1">يرجى الضغط على زر التوليد الذكي بالأعلى لاستكمال البيانات.</p>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            );
        })}
      </div>
    </div>
  );
};

// Helper components
const SparklesIcon = ({ className }: { className?: string }) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
    </svg>
);

export default Step2Competencies;
