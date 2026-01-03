
import { 
  Activity, 
  fullCompetencyData, 
  sampleActivitiesText, 
  sampleJobDescription, 
  MIN_COMPETENCIES_REQUIRED 
} from './types';
import React, { useState, useEffect } from 'react';
import StepTracker from './components/StepTracker';
import Step1Activities from './components/Step1Activities';
import Step2Competencies from './components/Step2Competencies';
import Step3KnowledgeSkills from './components/Step3KnowledgeSkills';
import Step4Performance from './components/Step4Performance';
import Step5Summary from './components/Step5Summary';
import NavigationButtons from './components/NavigationButtons';
import { generateSpecializationData, generateActivitiesList, generateCompetenciesForActivities } from './services/geminiService';

const STORAGE_KEY = 'vocational_designer_data_v2';

const App: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 5;
  const [jobDescription, setJobDescription] = useState(sampleJobDescription);
  const [activities, setActivities] = useState<Activity[]>([]);
  const [selectedSpecialization, setSelectedSpecialization] = useState("فني تصميم وتصنيع ذكي");
  const [suggestedNames, setSuggestedNames] = useState<string[]>([]);
  const [generalSummary, setGeneralSummary] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);
  const [validationError, setValidationError] = useState<string | null>(null);

  useEffect(() => {
    const savedData = localStorage.getItem(STORAGE_KEY);
    if (savedData) {
      try {
        const parsed = JSON.parse(savedData);
        setJobDescription(parsed.jobDescription);
        setActivities(parsed.activities);
        setSelectedSpecialization(parsed.selectedSpecialization);
        setSuggestedNames(parsed.suggestedNames);
        setGeneralSummary(parsed.generalSummary);
        setCurrentStep(parsed.currentStep);
      } catch (e) { console.error(e); }
    } else {
      setActivities(mapInitialActivities(sampleActivitiesText));
    }
  }, []);

  useEffect(() => {
    const dataToSave = { jobDescription, activities, selectedSpecialization, suggestedNames, generalSummary, currentStep };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(dataToSave));
  }, [jobDescription, activities, selectedSpecialization, suggestedNames, generalSummary, currentStep]);

  function mapInitialActivities(items: {text: string, grade: number}[]): Activity[] {
    return items.map((item, index) => ({
      id: index + 1,
      text: item.text,
      grade: item.grade as 1|2|3,
      competencies: Array.from({ length: 5 }).map((_, i) => ({
        id: crypto.randomUUID(),
        name: `جدارة افتراضية ${i + 1}`,
        selected: true,
        details: { ...fullCompetencyData[0], name: `جدارة افتراضية ${i + 1}` }
      })),
      isSelected: true
    }));
  }

  const handleGenerateNames = async () => {
    setIsGenerating(true); setApiError(null);
    try {
      const data = await generateSpecializationData(jobDescription);
      setSuggestedNames(data.suggestedNames);
      setGeneralSummary(data.generalSummary);
      if (data.suggestedNames.length > 0) setSelectedSpecialization(data.suggestedNames[0]);
    } catch (e) { setApiError("خطأ في الاتصال بالذكاء الاصطناعي."); }
    finally { setIsGenerating(false); }
  };

  const handleGenerateActivities = async () => {
    setIsGenerating(true); setApiError(null);
    try {
      const newItems = await generateActivitiesList(jobDescription);
      setActivities(mapInitialActivities(newItems));
    } catch (e) { setApiError("فشل توليد الأنشطة."); }
    finally { setIsGenerating(false); }
  };

  const handleResetActivities = () => {
    if (confirm("إعادة التعيين؟")) setActivities(mapInitialActivities(sampleActivitiesText));
  };

  const handleAddManualActivity = (text: string, grade: number) => {
    const newId = activities.length > 0 ? Math.max(...activities.map(a => a.id)) + 1 : 1;
    const newActivity: Activity = {
      id: newId,
      text,
      grade: grade as 1|2|3,
      competencies: [],
      isSelected: true
    };
    setActivities([...activities, newActivity]);
  };

  const handleToggleActivitySelection = (id: number) => {
    setActivities(prev => prev.map(a => a.id === id ? { ...a, isSelected: !a.isSelected } : a));
  };

  const handleToggleCompetency = (activityId: number, competencyId: string) => {
    setActivities(prev => prev.map(act => act.id === activityId ? {
      ...act,
      competencies: act.competencies.map(comp => comp.id === competencyId ? { ...comp, selected: !comp.selected } : comp)
    } : act));
  };

  const handleGenerateSmartCompetencies = async () => {
    const selected = getSelectedActivities();
    if (selected.length === 0) return;
    setIsGenerating(true); setApiError(null);
    try {
      const generatedData = await generateCompetenciesForActivities(selected);
      const updated = [...activities];
      generatedData.forEach((item: any) => {
        if (item.activityIndex >= 0 && item.activityIndex < selected.length) {
          const target = selected[item.activityIndex];
          const mainIdx = updated.findIndex(a => a.id === target.id);
          if (mainIdx !== -1) {
            updated[mainIdx].competencies = item.competencies.map((c: any) => ({
              id: crypto.randomUUID(),
              name: c.name,
              selected: true,
              details: {
                name: c.name, knowledge: c.knowledge || [], skills: c.skills || [],
                unitDescription: c.unitDescription, criteria: c.criteria || []
              }
            }));
          }
        }
      });
      setActivities(updated);
    } catch (e) { setApiError("خطأ في بناء الجدارات."); }
    finally { setIsGenerating(false); }
  };

  const handleNext = () => {
    setValidationError(null);
    if (currentStep === 1 && getSelectedActivities().length === 0) {
      setValidationError("اختر نشاطاً واحداً على الأقل."); return;
    }
    if (currentStep === 2) {
      const hasInsufficient = getSelectedActivities().some(a => a.competencies.filter(c => c.selected).length < 5);
      if (hasInsufficient) { setValidationError("يجب اختيار 5 جدارات على الأقل لكل نشاط."); return; }
    }
    if (currentStep < totalSteps) {
        setCurrentStep(prev => prev + 1);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const getSelectedActivities = () => activities.filter(a => a.isSelected);

  return (
    <div className="min-h-screen bg-[#f7f9fb] p-4 md:p-10 font-sans text-right" dir="rtl">
      <div className="max-w-7xl mx-auto">
        <header className="mb-10 text-center">
             <div className="inline-block px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-bold mb-3">نظام التعليم المزدوج (3 سنوات)</div>
             <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight">أداة تصميم المناهج المهنية التدرجية</h1>
        </header>
        <StepTracker currentStep={currentStep} onStepClick={setCurrentStep} />
        <div className="bg-white p-6 md:p-10 rounded-2xl shadow-lg border relative">
          {isGenerating && (
             <div className="absolute inset-0 bg-white/50 z-50 flex items-center justify-center backdrop-blur-sm rounded-2xl">
                <div className="bg-white p-6 rounded-xl shadow-2xl border flex flex-col items-center">
                    <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mb-4"></div>
                    <p className="font-bold text-gray-800">جاري بناء خريطة المنهج...</p>
                </div>
             </div>
          )}
          <div className="flex-1">
            {currentStep === 1 && (
                <Step1Activities
                    jobDescription={jobDescription} setJobDescription={setJobDescription}
                    activities={activities} setActivities={setActivities}
                    selectedSpecialization={selectedSpecialization} setSelectedSpecialization={setSelectedSpecialization}
                    suggestedNames={suggestedNames} setSuggestedNames={setSuggestedNames}
                    generalSummary={generalSummary} setGeneralSummary={setGeneralSummary}
                    onGenerateNames={handleGenerateNames} onGenerateActivities={handleGenerateActivities}
                    onResetActivities={handleResetActivities} isGenerating={isGenerating}
                    error={apiError || validationError} onAddManualActivity={handleAddManualActivity}
                    onToggleActivitySelection={handleToggleActivitySelection}
                />
            )}
            {currentStep === 2 && (
                <Step2Competencies activities={getSelectedActivities()} onToggleCompetency={handleToggleCompetency} error={validationError} onGenerateSmartCompetencies={handleGenerateSmartCompetencies} isGenerating={isGenerating} />
            )}
            {currentStep === 3 && <Step3KnowledgeSkills activities={getSelectedActivities()} />}
            {currentStep === 4 && <Step4Performance activities={getSelectedActivities()} />}
            {currentStep === 5 && <Step5Summary activities={getSelectedActivities()} specializationName={selectedSpecialization} generalSummary={generalSummary} jobDescription={jobDescription} />}
          </div>
          <NavigationButtons currentStep={currentStep} totalSteps={totalSteps} onNext={handleNext} onPrev={() => setCurrentStep(prev => prev - 1)} canProceed={!isGenerating} />
        </div>
      </div>
    </div>
  );
};

export default App;
