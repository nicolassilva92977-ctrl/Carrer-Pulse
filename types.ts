export interface PersonalDetails {
  name: string;
  jobTitle: string;
  email: string;
  phone: string;
  location: string;
  link: string;
}

export interface Experience {
  id: string;
  jobTitle: string;
  company: string;
  startDate: string;
  endDate: string;
  description: string;
}

export interface Education {
  id: string;
  degree: string;
  school: string;
  startDate: string;
  endDate: string;
}

export interface Skill {
  id: string;
  name: string;
}

export interface ResumeSection {
  id: string;
  title: string;
  content: string | Experience[] | Education[] | Skill[];
}

export interface Theme {
  name: string;
  colors: {
    primary: string;
    secondary: string;
    background: string;
    text: string;
    textSecondary: string;
  };
}

export interface Resume {
  personalDetails: PersonalDetails;
  summary: ResumeSection;
  experience: ResumeSection;
  education: ResumeSection;
  skills: ResumeSection;
  theme: Theme;
}
