
import React from 'react';
import { Activity } from '../types';
import { BookOpen, Wrench, Activity as ActivityIcon } from 'lucide-react';

interface Step3Props {
  activities: Activity[];
}

const Step3KnowledgeSkills: React.FC<Step3Props> = ({ activities }) => {
  const selectedActivities = activities.filter(a => a.isSelected);

  return (
    <div className="space-y-6 animate-fadeIn">
      <h2 className="text-2xl font-bold text-gray-900">الخطوة 3: استعراض المعارف والمهارات للجدارات</h2>
      <p className="text-gray-600">هذه المعاينة تعرض الملخص السريع. يمكنك تحميل الكتاب التعليمي الكامل (20-30 صفحة) في الخطوة الأخيرة.</p>

      <div className="space-y-8">
        {selectedActivities.map((activity, index) => {
            const selectedCompetencies = activity.competencies.filter(c => c.selected);
            
            return (
                <div key={activity.id} className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-200">
                    <div className="bg-blue-900 text-white px-6 py-4">
                        <h3 className="text-xl font-bold flex items-center gap-2">
                           <ActivityIcon className="w-5 h-5 text-blue-300" />
                           النشاط {index + 1}: {activity.text}
                        </h3>
                    </div>
                    
                    <div className="p-6 bg-gray-50 space-y-6">
                        {selectedCompetencies.map((comp, compIndex) => (
                            <div key={comp.id} className="bg-white border rounded-lg shadow-sm overflow-hidden">
                                <div className="bg-blue-50 px-4 py-3 border-b border-blue-100 flex items-center gap-3">
                                    <span className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs font-bold">
                                        {compIndex + 1}
                                    </span>
                                    <h4 className="font-bold text-blue-900">{comp.name}</h4>
                                </div>

                                <div className="grid md:grid-cols-2 divide-x divide-x-reverse divide-gray-100">
                                    <div className="p-4">
                                        <div className="flex items-center mb-3 text-blue-700 font-bold text-sm">
                                            <BookOpen className="w-4 h-4 ml-2" /> المعارف الأساسية
                                        </div>
                                        <ul className="text-sm text-gray-600 space-y-1 list-disc list-inside">
                                            {comp.details.knowledge.map((k, i) => <li key={i}>{k}</li>)}
                                        </ul>
                                    </div>
                                    <div className="p-4 bg-green-50/10">
                                        <div className="flex items-center mb-3 text-green-700 font-bold text-sm">
                                            <Wrench className="w-4 h-4 ml-2" /> المهارات التطبيقية
                                        </div>
                                        <ul className="text-sm text-gray-600 space-y-1 list-disc list-inside">
                                            {comp.details.skills.map((s, i) => <li key={i}>{s}</li>)}
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            );
        })}
      </div>
    </div>
  );
};

export default Step3KnowledgeSkills;
