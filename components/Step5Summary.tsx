
import React, { useState } from 'react';
import { Activity } from '../types';
import { FileDown, Printer, ExternalLink, BookText, Loader2, ImageIcon } from 'lucide-react';
import { Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType, PageBreak, BorderStyle } from 'docx';
import FileSaver from 'file-saver';
import { generateFullManualContent } from '../services/geminiService';

interface Step5Props {
  activities: Activity[];
  specializationName: string;
  generalSummary: string;
  jobDescription: string;
}

const Step5Summary: React.FC<Step5Props> = ({ 
  activities, 
  specializationName, 
  generalSummary 
}) => {
  const [isGenerating, setIsGenerating] = useState(false);
  const selectedActivities = activities.filter(a => a.isSelected);

  const generateComprehensiveManual = async () => {
    setIsGenerating(true);
    try {
      const fullText = await generateFullManualContent(specializationName, selectedActivities);
      const lines = fullText.split('\n');

      const docChildren: any[] = [
        // Title Page
        new Paragraph({ text: "وزارة التربية والتعليم والتعليم الفني", alignment: AlignmentType.CENTER, bidirectional: true }),
        new Paragraph({ text: "قطاع التعليم الفني", alignment: AlignmentType.CENTER, bidirectional: true, spacing: { after: 1200 } }),
        new Paragraph({ text: "الكتاب التعليمي الشامل", heading: HeadingLevel.TITLE, alignment: AlignmentType.CENTER, bidirectional: true }),
        new Paragraph({ text: `تخصص: ${specializationName}`, heading: HeadingLevel.HEADING_1, alignment: AlignmentType.CENTER, bidirectional: true, spacing: { after: 800 } }),
        new Paragraph({ text: "تم إعداد هذا المحتوى وفق منهجية الجدارات - إصدار 2025", alignment: AlignmentType.CENTER, bidirectional: true }),
        new PageBreak(),

        // Intro
        new Paragraph({ text: "مقدمة المنهج", heading: HeadingLevel.HEADING_1, alignment: AlignmentType.RIGHT, bidirectional: true }),
        new Paragraph({ text: generalSummary, alignment: AlignmentType.RIGHT, bidirectional: true, spacing: { after: 400 } }),
        new PageBreak(),
      ];

      lines.forEach(line => {
        const trimmed = line.trim();
        if (!trimmed) return;

        // Image Placeholder Formatting
        if (trimmed.toLowerCase().includes("[وصف صورة") || trimmed.includes("صورة توضيحية")) {
          docChildren.push(
            new Paragraph({
              children: [
                new TextRun({ text: `📍 مكان الصورة التوضيحية: ${trimmed}`, italics: true, color: "555555", size: 20 })
              ],
              border: { top: { style: BorderStyle.DASHED, size: 6, color: "AAAAAA", space: 10 }, bottom: { style: BorderStyle.DASHED, size: 6, color: "AAAAAA", space: 10 } },
              alignment: AlignmentType.CENTER,
              bidirectional: true,
              spacing: { before: 200, after: 200 }
            })
          );
          return;
        }

        const isHeading = trimmed.startsWith('#') || trimmed.includes("الفصل") || (trimmed.length < 50 && trimmed.endsWith(':'));

        docChildren.push(
          new Paragraph({
            children: [
              new TextRun({ 
                text: trimmed.replace(/[#*]/g, '').trim(), 
                bold: isHeading, 
                size: isHeading ? 32 : 24,
                color: isHeading ? "1E3A8A" : "000000"
              })
            ],
            heading: isHeading ? HeadingLevel.HEADING_2 : undefined,
            alignment: AlignmentType.RIGHT,
            bidirectional: true,
            spacing: { before: isHeading ? 300 : 100, after: 100 }
          })
        );

        // Add page breaks to ensure volume (20-30 pages logic)
        if (trimmed.includes("الفصل") || trimmed.includes("جدارة جديدة")) {
          docChildren.push(new PageBreak());
        }
      });

      const doc = new Document({
        styles: { default: { document: { run: { font: "Calibri", size: 24 } } } },
        sections: [{ properties: {}, children: docChildren }]
      });

      const blob = await Packer.toBlob(doc);
      FileSaver.saveAs(blob, `الكتاب_الكامل_${specializationName}.docx`);
    } catch (e) {
      alert("خطأ أثناء توليد الكتاب. يرجى التأكد من اتصال الإنترنت.");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="space-y-8 animate-fadeIn text-right" dir="rtl">
      <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
        <div className="bg-blue-900 text-white p-10 text-center">
            <h1 className="text-3xl font-bold mb-4">اكتمل تصميم هيكل المنهج</h1>
            <p className="opacity-80">يمكنك الآن تصدير الهيكل المختصر أو توليد الكتاب التعليمي الشامل.</p>
        </div>

        <div className="p-8 grid md:grid-cols-2 gap-8">
            <div className="border rounded-xl p-6 bg-gray-50 flex flex-col items-center text-center">
                <FileDown className="w-12 h-12 text-blue-600 mb-4" />
                <h3 className="font-bold text-lg mb-2">منهج مختصر (هيكل الجدارات)</h3>
                <p className="text-sm text-gray-500 mb-6">يحتوي على الجداول، الأنشطة، والمعايير فقط. مثالي للمراجعة السريعة.</p>
                <button className="bg-white border-2 border-blue-600 text-blue-600 px-6 py-2 rounded-lg font-bold hover:bg-blue-50 transition-all">تحميل الهيكل</button>
            </div>

            <div className="border rounded-xl p-6 bg-blue-50 flex flex-col items-center text-center shadow-inner">
                <BookText className="w-12 h-12 text-blue-800 mb-4" />
                <h3 className="font-bold text-lg mb-2">الكتاب التعليمي الشامل (20-30 صفحة)</h3>
                <p className="text-sm text-gray-600 mb-6">يحتوي على شرح نظري عميق، أوصاف الصور، تعليمات السلامة، ومراجع علمية.</p>
                <button 
                  onClick={generateComprehensiveManual}
                  disabled={isGenerating}
                  className="bg-blue-800 text-white px-8 py-3 rounded-lg font-bold hover:bg-blue-900 transition-all shadow-lg flex items-center gap-2"
                >
                  {isGenerating ? <><Loader2 className="animate-spin" /> جاري تأليف الكتاب...</> : <><FileDown /> توليد الكتاب (Word)</>}
                </button>
            </div>
        </div>

        <div className="p-6 bg-yellow-50 border-t flex items-start gap-3">
            <ImageIcon className="text-yellow-600 mt-1" />
            <div className="text-xs text-yellow-800 leading-relaxed">
                <strong>ملاحظة بخصوص الصور:</strong> نظراً للقيود التقنية، سيتضمن الكتاب "واصفات صور" تفصيلية داخل إطارات منسقة. نوصي المعلم بإدراج الصور الحقيقية في هذه الأماكن بناءً على الأوصاف المقدمة لضمان دقة المحتوى البصري.
            </div>
        </div>
      </div>
    </div>
  );
};

export default Step5Summary;
