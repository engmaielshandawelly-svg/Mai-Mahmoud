import React from 'react';
import { Activity } from '../types';
import { BookOpen, Wrench, CheckCircle2, ChevronLeft } from 'lucide-react';

interface Step4Props {
  activities: Activity[];
}

const Step4Performance: React.FC<Step4Props> = ({ activities }) => {
  const selectedActivities = activities.filter(a => a.isSelected);

  return (
    <div className="space-y-10 animate-fadeIn text-right" dir="rtl">
       <header className="border-b-2 border-blue-600 pb-4">
          <h2 className="title-main text-blue-900">المحتوى التعليمي التفصيلي (الجدارات والمعايير)</h2>
          <p className="text-normal text-gray-600 mt-2">هيكل منظم يربط المعايير بالمعارف والمهارات التطبيقية.</p>
       </header>

       <div className="space-y-16">
         {selectedActivities.map((activity, index) => {
             const selectedCompetencies = activity.competencies.filter(c => c.selected);

             return (
                 <div key={activity.id} className="space-y-6">
                     {/* Activity Header */}
                     <div className="bg-blue-900 text-white p-6 rounded-lg shadow-md">
                         <h3 className="title-sub flex items-center">
                            <span className="bg-white text-blue-900 w-8 h-8 rounded-full flex items-center justify-center ml-3 text-sm">
                                {index + 1}
                            </span>
                            النشاط المهني: {activity.text}
                         </h3>
                     </div>

                     <div className="mr-4 space-y-10">
                         {selectedCompetencies.map((comp, cIdx) => (
                            <div key={comp.id} className="border-r-4 border-blue-200 pr-6 space-y-6">
                                <div className="space-y-2">
                                    <h4 className="title-sub text-blue-800">جدارة {index + 1}.{cIdx + 1}: {comp.name}</h4>
                                    <div className="bg-gray-50 p-4 rounded-md border border-gray-200">
                                        <p className="text-normal font-bold text-gray-700 mb-1">وصف الوحدة:</p>
                                        <p className="text-normal text-gray-600 italic leading-relaxed">{comp.details.unitDescription}</p>
                                    </div>
                                </div>

                                {/* Criteria Details */}
                                <div className="space-y-8 pr-4">
                                    {comp.details.criteria.map((crit, critIdx) => (
                                        <div key={critIdx} className="bg-white p-6 rounded-xl shadow-sm border border-blue-50 space-y-6">
                                            <div className="flex items-start gap-3 border-b border-gray-100 pb-3">
                                                <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                                                <h5 className="title-sub text-gray-800">معيار الأداء: {crit.text}</h5>
                                            </div>

                                            <div className="grid md:grid-cols-2 gap-8">
                                                {/* Knowledge Section */}
                                                <div className="space-y-3">
                                                    <div className="flex items-center gap-2 text-blue-700 border-b border-blue-100 pb-2">
                                                        <BookOpen className="w-5 h-5" />
                                                        <span className="font-bold text-normal">المعارف النظرية</span>
                                                    </div>
                                                    <ul className="space-y-2 pr-2">
                                                        {crit.knowledge.map((k, kIdx) => (
                                                            <li key={kIdx} className="text-normal text-gray-700 flex items-start gap-2">
                                                                <span className="text-blue-400 mt-1.5">•</span>
                                                                {k}
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </div>

                                                {/* Skills Section */}
                                                <div className="space-y-3">
                                                    <div className="flex items-center gap-2 text-green-700 border-b border-green-100 pb-2">
                                                        <Wrench className="w-5 h-5" />
                                                        <span className="font-bold text-normal">المهارات العملية</span>
                                                    </div>
                                                    <ul className="space-y-2 pr-2">
                                                        {crit.skills.map((s, sIdx) => (
                                                            <li key={sIdx} className="text-normal text-gray-700 flex items-start gap-2">
                                                                <ChevronLeft className="w-4 h-4 text-green-500 mt-1" />
                                                                {s}
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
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

export default Step4Performance;
