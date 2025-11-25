import React, { useState } from 'react';
import { SparklesIcon } from './Icons';
import { generateSummary, generateAchievements } from '../services/geminiService';

interface AIAssistantModalProps {
  section: 'summary' | 'experience';
  onApply: (text: string) => void;
  onClose: () => void;
  currentData: any;
}

export const AIAssistantModal: React.FC<AIAssistantModalProps> = ({ section, onApply, onClose, currentData }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [generatedText, setGeneratedText] = useState('');
  const [promptData, setPromptData] = useState({
    summaryRole: '',
    summaryExperience: '',
    summarySkills: '',
    experienceTitle: currentData?.jobTitle || '',
    experienceResponsibilities: '',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setPromptData(prev => ({ ...prev, [name]: value }));
  };

  const handleGenerate = async () => {
    setIsLoading(true);
    setGeneratedText('');
    let result = '';
    if (section === 'summary') {
      result = await generateSummary(promptData.summaryRole, promptData.summaryExperience, promptData.summarySkills);
    } else {
      result = await generateAchievements(promptData.experienceTitle, promptData.experienceResponsibilities);
    }
    setGeneratedText(result);
    setIsLoading(false);
  };

  const renderSummaryForm = () => (
    <>
      <label className="block text-sm font-medium text-gray-700">Cargo</label>
      <input type="text" name="summaryRole" value={promptData.summaryRole} onChange={handleInputChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2" placeholder="Ex: Desenvolvedor Front-end" />
      <label className="block text-sm font-medium text-gray-700 mt-4">Anos de Experiência</label>
      <input type="text" name="summaryExperience" value={promptData.summaryExperience} onChange={handleInputChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2" placeholder="Ex: 5 anos" />
      <label className="block text-sm font-medium text-gray-700 mt-4">Principais Habilidades</label>
      <input type="text" name="summarySkills" value={promptData.summarySkills} onChange={handleInputChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2" placeholder="Ex: React, TypeScript, Liderança" />
    </>
  );

  const renderExperienceForm = () => (
    <>
      <label className="block text-sm font-medium text-gray-700">Cargo</label>
      <input type="text" name="experienceTitle" value={promptData.experienceTitle} onChange={handleInputChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2" disabled />
      <label className="block text-sm font-medium text-gray-700 mt-4">Descreva suas responsabilidades</label>
      <textarea name="experienceResponsibilities" value={promptData.experienceResponsibilities} onChange={handleInputChange} rows={3} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2" placeholder="Ex: Aumentar o engajamento no Instagram"></textarea>
    </>
  );

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50 flex justify-center items-center">
      <div className="relative mx-auto p-5 border w-full max-w-2xl shadow-lg rounded-md bg-white">
        <div className="mt-3 text-center">
          <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-purple-100">
            <SparklesIcon className="h-6 w-6 text-purple-600" />
          </div>
          <h3 className="text-lg leading-6 font-medium text-gray-900 mt-2">Assistente de IA Career Pulse</h3>
          <div className="mt-4 px-7 py-3 text-left space-y-4">
            {section === 'summary' ? renderSummaryForm() : renderExperienceForm()}
          </div>

          <button onClick={handleGenerate} disabled={isLoading} className="mt-4 w-full inline-flex justify-center items-center gap-2 rounded-md border border-transparent bg-purple-600 px-4 py-2 text-base font-medium text-white shadow-sm hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 disabled:bg-gray-400">
            {isLoading ? 'Gerando...' : 'Gerar com IA'}
            <SparklesIcon />
          </button>
          
          {generatedText && (
            <div className="mt-4 p-4 bg-gray-100 rounded-md text-left">
              <h4 className="font-semibold text-gray-800">Sugestão da IA:</h4>
              <p className="text-sm text-gray-600 whitespace-pre-wrap mt-2">{generatedText}</p>
            </div>
          )}

          <div className="items-center px-4 py-3 mt-4 gap-2 flex justify-end">
            <button onClick={onClose} className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300">
              Cancelar
            </button>
            <button onClick={() => onApply(generatedText)} disabled={!generatedText} className="px-4 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 disabled:bg-gray-400">
              Aplicar Texto
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
