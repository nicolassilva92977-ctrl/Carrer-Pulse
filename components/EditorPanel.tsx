import React, { useState } from 'react';
import { Resume, Theme, Experience, Education, Skill } from '../types';
import { THEMES } from '../constants';
import { SparklesIcon, TrashIcon, PlusIcon } from './Icons';
import { AIAssistantModal } from './AIAssistantModal';

interface EditorPanelProps {
  resume: Resume;
  setResume: React.Dispatch<React.SetStateAction<Resume>>;
}

type ModalState = {
  isOpen: boolean;
  section: 'summary' | 'experience' | null;
  data: any;
  onApply: (text: string) => void;
};

export const EditorPanel: React.FC<EditorPanelProps> = ({ resume, setResume }) => {
  const [modalState, setModalState] = useState<ModalState>({
    isOpen: false,
    section: null,
    data: null,
    onApply: () => {},
  });

  const handlePersonalDetailsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setResume(prev => ({ ...prev, personalDetails: { ...prev.personalDetails, [name]: value } }));
  };

  const handleSummaryChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const { value } = e.target;
    setResume(prev => ({ ...prev, summary: { ...prev.summary, content: value } }));
  };

  const handleSectionChange = <T extends Experience | Education | Skill>(section: 'experience' | 'education' | 'skills', index: number, e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setResume(prev => {
      const updatedSection = { ...prev[section] };
      const content = [...(updatedSection.content as T[])] as T[];
      content[index] = { ...content[index], [name]: value };
      updatedSection.content = content;
      return { ...prev, [section]: updatedSection };
    });
  };

  const handleAddItem = (section: 'experience' | 'education' | 'skills') => {
    setResume(prev => {
        const updatedSection = {...prev[section]};
        const content = [...(updatedSection.content as any[])];
        let newItem;
        if (section === 'experience') {
            newItem = { id: crypto.randomUUID(), jobTitle: '', company: '', startDate: '', endDate: '', description: '' };
        } else if (section === 'education') {
            newItem = { id: crypto.randomUUID(), degree: '', school: '', startDate: '', endDate: '' };
        } else {
            newItem = { id: crypto.randomUUID(), name: '' };
        }
        content.push(newItem);
        updatedSection.content = content;
        return { ...prev, [section]: updatedSection };
    });
  };
  
  const handleRemoveItem = (section: 'experience' | 'education' | 'skills', id: string) => {
    setResume(prev => {
        const updatedSection = {...prev[section]};
        const content = (updatedSection.content as any[]).filter(item => item.id !== id);
        updatedSection.content = content;
        return { ...prev, [section]: updatedSection };
    });
  };

  const openAIModal = (section: 'summary' | 'experience', data: any, onApply: (text: string) => void) => {
    setModalState({ isOpen: true, section, data, onApply });
  };

  const closeAIModal = () => {
    setModalState({ isOpen: false, section: null, data: null, onApply: () => {} });
  };

  const handleThemeChange = (theme: Theme) => {
    setResume(prev => ({...prev, theme}));
  };

  return (
    <div className="w-1/2 p-8 overflow-y-auto bg-gray-50 h-full">
        {modalState.isOpen && modalState.section && (
            <AIAssistantModal 
                section={modalState.section}
                onApply={(text) => {
                    modalState.onApply(text);
                    closeAIModal();
                }}
                onClose={closeAIModal}
                currentData={modalState.data}
            />
        )}
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Editor de Currículo</h2>

      {/* Theme Selector */}
      <div className="p-4 rounded-lg bg-white shadow-sm mb-6">
        <h3 className="text-lg font-semibold text-gray-700 mb-3">Tema Visual</h3>
        <div className="flex gap-3">
          {THEMES.map(theme => (
            <button key={theme.name} onClick={() => handleThemeChange(theme)} className={`flex-1 p-2 rounded-md text-sm font-semibold transition-all ${resume.theme.name === theme.name ? 'ring-2 ring-offset-2' : ''}`} style={{backgroundColor: theme.colors.primary, color: 'white', ringColor: theme.colors.primary}}>
              {theme.name}
            </button>
          ))}
        </div>
      </div>
      
      {/* Personal Details */}
      <div className="p-4 rounded-lg bg-white shadow-sm mb-6">
        <h3 className="text-lg font-semibold text-gray-700 mb-3">Detalhes Pessoais</h3>
        <div className="grid grid-cols-2 gap-4">
            <input name="name" value={resume.personalDetails.name} onChange={handlePersonalDetailsChange} placeholder="Nome" className="col-span-2 p-2 border rounded" />
            <input name="jobTitle" value={resume.personalDetails.jobTitle} onChange={handlePersonalDetailsChange} placeholder="Cargo" className="col-span-2 p-2 border rounded" />
            <input name="email" value={resume.personalDetails.email} onChange={handlePersonalDetailsChange} placeholder="Email" className="p-2 border rounded" />
            <input name="phone" value={resume.personalDetails.phone} onChange={handlePersonalDetailsChange} placeholder="Telefone" className="p-2 border rounded" />
            <input name="location" value={resume.personalDetails.location} onChange={handlePersonalDetailsChange} placeholder="Localização" className="col-span-2 p-2 border rounded" />
            <input name="link" value={resume.personalDetails.link} onChange={handlePersonalDetailsChange} placeholder="Link (LinkedIn, etc)" className="col-span-2 p-2 border rounded" />
        </div>
      </div>

      {/* Summary */}
      <div className="p-4 rounded-lg bg-white shadow-sm mb-6">
        <div className="flex justify-between items-center mb-3">
          <h3 className="text-lg font-semibold text-gray-700">{resume.summary.title}</h3>
          <button onClick={() => openAIModal('summary', null, (text) => handleSummaryChange({ target: { value: text } } as any))} className="flex items-center gap-2 text-sm text-white bg-purple-600 hover:bg-purple-700 px-3 py-1 rounded-md transition-colors">
            <SparklesIcon className="w-4 h-4" /> Gerar com IA
          </button>
        </div>
        <textarea rows={5} value={resume.summary.content as string} onChange={handleSummaryChange} className="w-full p-2 border rounded"></textarea>
      </div>

      {/* Experience */}
      <div className="p-4 rounded-lg bg-white shadow-sm mb-6">
        <h3 className="text-lg font-semibold text-gray-700 mb-3">{resume.experience.title}</h3>
        {(resume.experience.content as Experience[]).map((exp, index) => (
            <div key={exp.id} className="p-3 border rounded mb-3 bg-gray-50">
                <div className="grid grid-cols-2 gap-4">
                    <input name="jobTitle" value={exp.jobTitle} onChange={e => handleSectionChange('experience', index, e)} placeholder="Cargo" className="col-span-2 p-2 border rounded" />
                    <input name="company" value={exp.company} onChange={e => handleSectionChange('experience', index, e)} placeholder="Empresa" className="col-span-2 p-2 border rounded" />
                    <input name="startDate" value={exp.startDate} onChange={e => handleSectionChange('experience', index, e)} placeholder="Data de Início" className="p-2 border rounded" />
                    <input name="endDate" value={exp.endDate} onChange={e => handleSectionChange('experience', index, e)} placeholder="Data de Fim" className="p-2 border rounded" />
                    <div className="col-span-2">
                      <div className="flex justify-between items-center mb-1">
                        <label className="text-sm font-medium text-gray-600">Descrição</label>
                        <button onClick={() => openAIModal('experience', exp, (text) => handleSectionChange('experience', index, { target: { name: 'description', value: text } } as any))} className="flex items-center gap-1 text-xs text-white bg-orange-500 hover:bg-orange-600 px-2 py-1 rounded-md transition-colors">
                          <SparklesIcon className="w-3 h-3" /> Conquistas
                        </button>
                      </div>
                      <textarea name="description" rows={4} value={exp.description} onChange={e => handleSectionChange('experience', index, e)} placeholder="Descreva suas conquistas..." className="w-full p-2 border rounded"></textarea>
                    </div>
                </div>
                <button onClick={() => handleRemoveItem('experience', exp.id)} className="mt-2 text-red-500 hover:text-red-700 text-sm flex items-center gap-1"><TrashIcon className="w-4 h-4" /> Remover</button>
            </div>
        ))}
        <button onClick={() => handleAddItem('experience')} className="mt-2 text-purple-600 hover:text-purple-800 font-semibold flex items-center gap-1"><PlusIcon className="w-4 h-4" /> Adicionar Experiência</button>
      </div>

      {/* Education & Skills are similar, omitted for brevity but would follow the same pattern as Experience */}

    </div>
  );
};
