import { Resume, Theme } from './types';

export const THEMES: Theme[] = [
  {
    name: 'Vibrant Purple',
    colors: {
      primary: '#8B5CF6',
      secondary: '#6D28D9',
      background: '#F9FAFB',
      text: '#111827',
      textSecondary: '#4B5563',
    },
  },
  {
    name: 'Energetic Orange',
    colors: {
      primary: '#F97316',
      secondary: '#C2410C',
      background: '#F9FAFB',
      text: '#111827',
      textSecondary: '#4B5563',
    },
  },
  {
    name: 'Creative Pink',
    colors: {
      primary: '#EC4899',
      secondary: '#BE185D',
      background: '#F9FAFB',
      text: '#111827',
      textSecondary: '#4B5563',
    },
  },
];

export const INITIAL_RESUME: Resume = {
  personalDetails: {
    name: 'Seu Nome',
    jobTitle: 'Seu Cargo',
    email: 'seu.email@exemplo.com',
    phone: '(11) 98765-4321',
    location: 'São Paulo, Brasil',
    link: 'linkedin.com/in/seu-perfil',
  },
  summary: {
    id: 'summary',
    title: 'Sobre Mim',
    content: 'Profissional apaixonado e orientado a resultados com experiência em [Sua Área]. Buscando alavancar minhas habilidades em [Habilidade 1] e [Habilidade 2] para contribuir com o sucesso da sua empresa.',
  },
  experience: {
    id: 'experience',
    title: 'Experiência Profissional',
    content: [
      {
        id: crypto.randomUUID(),
        jobTitle: 'Gerente de Projeto',
        company: 'Tech Solutions',
        startDate: 'Jan 2020',
        endDate: 'Dez 2023',
        description: '• Liderou equipes ágeis no desenvolvimento de novos produtos, impulsionando a eficiência.\n• Gerenciou orçamentos de projetos, garantindo conformidade e otimização financeira.\n• Assegurou a entrega pontual de projetos complexos.',
      },
    ],
  },
  education: {
    id: 'education',
    title: 'Educação',
    content: [
      {
        id: crypto.randomUUID(),
        degree: 'Bacharelado em Ciência da Computação',
        school: 'Universidade Exemplo',
        startDate: 'Jan 2016',
        endDate: 'Dez 2019',
      },
    ],
  },
  skills: {
    id: 'skills',
    title: 'Habilidades',
    content: [
      { id: crypto.randomUUID(), name: 'React.js' },
      { id: crypto.randomUUID(), name: 'TypeScript' },
      { id: crypto.randomUUID(), name: 'Node.js' },
      { id: crypto.randomUUID(), name: 'Gestão de Projetos Ágeis' },
    ],
  },
  theme: THEMES[0],
};
