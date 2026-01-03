
import React, { useState } from 'react';
import { Activity, defaultSpecializationNames } from '../types';
import { Loader2, Plus, Sparkles, RefreshCw, RotateCcw, Calendar } from 'lucide-react';

interface Step1Props {
  jobDescription: string;
  setJobDescription: (val: string) => void;
  activities: Activity[];
  setActivities: (val: Activity[]) => void;
  selectedSpecialization: string;
  setSelectedSpecialization: (val: string) => void;
  suggestedNames: string[];
  setSuggestedNames: (val: string[]) => void;
  generalSummary: string;
  setGeneralSummary: (val: string) => void;
  onGenerateNames: () => Promise<void>;
  onGenerateActivities: () => Promise<void>;
  onResetActivities: () => void;
  isGenerating: boolean;
  error: string | null;
  onAddManualActivity: (text: string, grade: number) => void;
  onToggleActivitySelection: (id: number) => void;
}

const Step1Activities: React.FC<Step1Props> = ({
  jobDescription,
  setJobDescription,
  activities,
  selectedSpecialization,
  setSelectedSpecialization,
  suggestedNames,
  generalSummary,
  onGenerateNames,
  onGenerateActivities,
  onResetActivities,
  isGenerating,
  error,
  onAddManualActivity,
  onToggleActivitySelection
}) => {
  const [manualInput, setManualInput] = useState("");
  const [manualGrade, setManualGrade] = useState<number>(1);

  const handleManualAdd = () => {
    if (manualInput.trim()) {
      onAddManualActivity(manualInput.trim(), manualGrade);
      setManualInput("");
    }
  };

  const currentNames = suggestedNames.length > 0 ? suggestedNames : defaultSpecializationNames;
  const selectedCount = activities.filter(a => a.isSelected).length;

  const renderActivityGroup = (grade: number, title: string) => {
    const gradeActivities = activities.filter(a => a.grade === grade);
    if (gradeActivities.length === 0) return null;

    return (
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-3 bg-gray-100 p-2 rounded-lg border border-gray-200">
           <Calendar className="w-4 h-4 text-blue-600" />
           <h4 className="font-bold text-gray-700">{title}</h4>
        </div>
        <ul className="divide-y divide-gray-100 bg-white border rounded-lg overflow-hidden">
          {gradeActivities.map((activity) => (
            <li 
              key={activity.id} 
              className={`p-3 transition-all duration-200 flex items-start gap-3 ${activity.isSelected ? 'bg-blue-50/50' : 'opacity-60'}`}
            >
              <input
                id={`activity-${activity.id}`}
                type="checkbox"
                checked={activity.isSelected}
                onChange={() => onToggleActivitySelection(activity.id)}
                className="w-5 h-5 mt-1 text-blue-600 rounded border-gray-300 cursor-pointer"
              />
              <label htmlFor={`activity-${activity.id}`} className="cursor-pointer text-sm md:text-base leading-relaxed flex-grow">
                {activity.text}
              </label>
            </li>
          ))}
        </ul>
      </div>
    );
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">الخطوة 1: تحديد الوصف والأنشطة المهنية الموزعة</h2>

      <div className="bg-white rounded-lg p-1">
        <label className="block text-lg font-medium text-gray-700 mb-2">الوصف الوظيفي (المحرك الأساسي للمحتوى):</label>
        <textarea
          rows={6}
          className="w-full rounded-lg border-gray-300 shadow-sm focus:border-blue-500 p-4 bg-gray-50 text-gray-800"
          value={jobDescription}
          onChange={(e) => setJobDescription(e.target.value)}
          placeholder="أدخل الوصف الوظيفي للمهنة هنا..."
        />
      </div>

      <div className="flex flex-wrap gap-4">
        <button
          onClick={onGenerateNames}
          disabled={isGenerating || !jobDescription}
          className="flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg font-bold hover:bg-blue-700 disabled:bg-gray-400"
        >
          <Sparkles className="w-5 h-5 ml-2" /> اقتراح المسميات والملخص
        </button>
        <button
          onClick={onGenerateActivities}
          disabled={isGenerating || !jobDescription}
          className="flex items-center px-6 py-3 bg-indigo-600 text-white rounded-lg font-bold hover:bg-indigo-700 disabled:bg-gray-400"
        >
          <RefreshCw className="w-5 h-5 ml-2" /> توليد الأنشطة لثلاث سنوات
        </button>
      </div>

      {error && <div className="p-4 bg-red-50 text-red-700 border rounded-lg">{error}</div>}

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-blue-50 p-6 rounded-xl border border-blue-100">
           <label className="block font-bold text-gray-700 mb-2">المسمى المختار:</label>
           <select
                value={selectedSpecialization}
                onChange={(e) => setSelectedSpecialization(e.target.value)}
                className="w-full p-2.5 rounded-lg border-gray-300 bg-white"
            >
                {currentNames.map((name, idx) => <option key={idx} value={name}>{name}</option>)}
            </select>
            {generalSummary && <p className="mt-4 text-sm text-gray-600 leading-relaxed border-t pt-4">{generalSummary}</p>}
        </div>

        <div className="space-y-2">
            <h3 className="font-bold text-gray-900">إضافة نشاط يدوي:</h3>
            <div className="flex gap-2">
                <select 
                    value={manualGrade} 
                    onChange={(e) => setManualGrade(Number(e.target.value))}
                    className="p-2 border rounded-lg bg-white"
                >
                    <option value={1}>الصف 1</option>
                    <option value={2}>الصف 2</option>
                    <option value={3}>الصف 3</option>
                </select>
                <input
                    type="text"
                    value={manualInput}
                    onChange={(e) => setManualInput(e.target.value)}
                    placeholder="وصف النشاط..."
                    className="flex-grow p-2 border rounded-lg"
                />
                <button onClick={handleManualAdd} className="p-2 bg-indigo-600 text-white rounded-lg"><Plus /></button>
            </div>
            <button onClick={onResetActivities} className="text-xs text-red-600 underline flex items-center mt-2">
                <RotateCcw className="w-3 h-3 ml-1" /> إعادة تعيين للقيم الافتراضية
            </button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border p-6">
        <div className="flex items-center justify-between mb-6 border-b pb-4">
            <h3 className="text-xl font-bold text-gray-900">الخريطة الزمنية للأنشطة المهنية</h3>
            <span className="text-sm bg-blue-100 text-blue-700 px-3 py-1 rounded-full font-bold">المختار: {selectedCount}</span>
        </div>

        {renderActivityGroup(1, "الصف الأول: التأسيس والمهارات الأساسية")}
        {renderActivityGroup(2, "الصف الثاني: المهارات التخصصية والتشغيل")}
        {renderActivityGroup(3, "الصف الثالث: التنفيذ المتقدم والاتقان")}

        {activities.length === 0 && (
            <div className="text-center py-10 text-gray-400 italic">لا توجد أنشطة حالياً. يرجى الضغط على "توليد الأنشطة".</div>
        )}
      </div>
    </div>
  );
};

export default Step1Activities;
