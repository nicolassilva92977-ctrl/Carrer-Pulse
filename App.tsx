import React, { useState, useEffect } from 'react';
import { EditorPanel } from './components/EditorPanel';
import { ResumePreview } from './components/ResumePreview';
import { Resume } from './types';
import { INITIAL_RESUME } from './constants';
import { DownloadIcon, SparklesIcon } from './components/Icons';

// Type declarations for libraries loaded from CDN
declare const html2canvas: any;
declare const jspdf: any;

const App: React.FC = () => {
  const [resume, setResume] = useState<Resume>(() => {
    try {
      const savedResume = localStorage.getItem('careerPulseResume');
      return savedResume ? JSON.parse(savedResume) : INITIAL_RESUME;
    } catch (error) {
      console.error("Failed to parse resume from localStorage", error);
      return INITIAL_RESUME;
    }
  });
  
  const [isDownloading, setIsDownloading] = useState(false);

  useEffect(() => {
    localStorage.setItem('careerPulseResume', JSON.stringify(resume));
  }, [resume]);
  
  const handleDownloadPdf = async () => {
    setIsDownloading(true);
    const resumeElement = document.getElementById('resume-content');
    if (!resumeElement) {
        setIsDownloading(false);
        return;
    };

    const { jsPDF } = jspdf;
    
    // Scale up for better quality
    const canvas = await html2canvas(resumeElement, { scale: 3 });
    const imgData = canvas.toDataURL('image/png');
    
    const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'px',
        format: 'a4'
    });
    
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = pdf.internal.pageSize.getHeight();
    const imgProps = pdf.getImageProperties(imgData);
    const ratio = imgProps.height / imgProps.width;
    const imgHeight = pdfWidth * ratio;
    
    let heightLeft = imgHeight;
    let position = 0;

    pdf.addImage(imgData, 'PNG', 0, position, pdfWidth, imgHeight);
    heightLeft -= pdfHeight;

    while (heightLeft > 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 0, position, pdfWidth, imgHeight);
        heightLeft -= pdfHeight;
    }

    pdf.save('Career-Pulse-Resume.pdf');
    setIsDownloading(false);
  };

  return (
    <div className="flex flex-col h-screen bg-gray-100 font-sans">
      <header className="bg-white shadow-md z-10">
        <div className="container mx-auto px-8 py-3 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <SparklesIcon className="w-8 h-8 text-purple-600" />
            <h1 className="text-2xl font-bold text-gray-800">Career Pulse</h1>
          </div>
          <button
            onClick={handleDownloadPdf}
            disabled={isDownloading}
            className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white font-semibold rounded-lg shadow-md hover:bg-purple-700 transition-colors disabled:bg-gray-400"
          >
            {isDownloading ? 'Baixando...' : 'Baixar PDF'}
            <DownloadIcon />
          </button>
        </div>
      </header>
      <main className="flex flex-1 overflow-hidden">
        <EditorPanel resume={resume} setResume={setResume} />
        <ResumePreview resume={resume} />
      </main>
    </div>
  );
};

export default App;
