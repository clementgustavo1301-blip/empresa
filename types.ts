
export type ProjectStatus = 'Briefing' | 'Dev' | 'Homologação' | 'Produção';
export type ProjectPriority = 'Baixa' | 'Média' | 'Alta' | 'Crítica';

export interface Profile {
  id: string;
  full_name: string;
  role: string;
  avatar_url?: string;
}

export interface Client {
  id: string;
  name: string;
  company_name: string;
  email: string;
}

export interface Project {
  id: string;
  client_id: string;
  name: string;
  description: string;
  status: ProjectStatus;
  priority: ProjectPriority;
  delivery_date: string;
  created_at: string;
  progress?: number;
}

export interface ProjectTask {
  id: string;
  project_id: string;
  title: string;
  is_completed: boolean;
  assigned_to?: string;
  due_date?: string;
}

export interface Credential {
  id: string;
  project_id: string;
  type: string;
  url: string;
  login: string;
  password: string;
  notes?: string;
}

export interface Passkey {
  id: string;
  name: string;
  createdAt: string;
  lastUsedAt?: string;
}
