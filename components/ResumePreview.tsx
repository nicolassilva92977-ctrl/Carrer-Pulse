import React from 'react';
import { Resume, Experience, Education, Skill } from '../types';

interface ResumePreviewProps {
  resume: Resume;
}

export const ResumePreview: React.FC<ResumePreviewProps> = ({ resume }) => {
  const { personalDetails, summary, experience, education, skills, theme } = resume;
  const { colors } = theme;

  const renderSectionTitle = (title: string) => (
    <h2 className="text-xl font-bold border-b-2 pb-1 mb-3" style={{ color: colors.primary, borderColor: colors.primary }}>
      {title}
    </h2>
  );
  
  return (
    <div className="w-1/2 p-8 bg-gray-200 overflow-y-auto h-full flex justify-center">
      <div id="resume-content" className="w-full max-w-4xl bg-white shadow-2xl p-10" style={{ color: colors.text, fontFamily: 'Inter, sans-serif' }}>
        {/* Header */}
        <header className="text-center mb-8">
          <h1 className="text-4xl font-extrabold" style={{ color: colors.primary }}>{personalDetails.name}</h1>
          <p className="text-xl font-semibold mt-1" style={{ color: colors.secondary }}>{personalDetails.jobTitle}</p>
          <div className="flex justify-center gap-x-6 gap-y-1 mt-3 text-sm flex-wrap" style={{ color: colors.textSecondary }}>
            <span>{personalDetails.email}</span>
            <span>{personalDetails.phone}</span>
            <span>{personalDetails.location}</span>
            {personalDetails.link && <a href={`https://${personalDetails.link}`} target="_blank" rel="noopener noreferrer" className="hover:underline" style={{ color: colors.primary }}>{personalDetails.link}</a>}
          </div>
        </header>

        {/* Summary */}
        <section className="mb-6">
          {renderSectionTitle(summary.title)}
          <p className="text-sm leading-relaxed" style={{ color: colors.textSecondary }}>
            {summary.content as string}
          </p>
        </section>

        {/* Experience */}
        <section className="mb-6">
          {renderSectionTitle(experience.title)}
          {(experience.content as Experience[]).map(exp => (
            <div key={exp.id} className="mb-4">
              <div className="flex justify-between items-baseline">
                <h3 className="text-lg font-bold">{exp.jobTitle}</h3>
                <p className="text-sm font-medium" style={{ color: colors.textSecondary }}>{exp.startDate} - {exp.endDate}</p>
              </div>
              <p className="text-md font-semibold italic" style={{ color: colors.primary }}>{exp.company}</p>
              <ul className="mt-2 text-sm list-disc list-inside space-y-1" style={{ color: colors.textSecondary }}>
                {exp.description.split('\n').map((line, i) => line && <li key={i}>{line.replace('•', '').trim()}</li>)}
              </ul>
            </div>
          ))}
        </section>

        {/* Education */}
        <section className="mb-6">
          {renderSectionTitle(education.title)}
          {(education.content as Education[]).map(edu => (
            <div key={edu.id} className="mb-2">
                <div className="flex justify-between items-baseline">
                    <h3 className="text-lg font-bold">{edu.degree}</h3>
                    <p className="text-sm font-medium" style={{ color: colors.textSecondary }}>{edu.startDate} - {edu.endDate}</p>
                </div>
                <p className="text-md font-semibold italic" style={{ color: colors.primary }}>{edu.school}</p>
            </div>
          ))}
        </section>

        {/* Skills */}
        <section>
          {renderSectionTitle(skills.title)}
          <div className="flex flex-wrap gap-2">
            {(skills.content as Skill[]).map(skill => (
                <span key={skill.id} className="text-sm font-medium px-3 py-1 rounded-full" style={{ backgroundColor: colors.primary, color: 'white' }}>
                    {skill.name}
                </span>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
