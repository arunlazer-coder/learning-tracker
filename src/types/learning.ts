export interface Resource {
  id: string;
  type: 'youtube' | 'image' | 'link' | 'document';
  url: string;
  title: string;
}

export interface SubTopic {
  id: string;
  title: string;
  shortNotes: string;
  detailedExplanation: string;
  resources: Resource[];
  createdAt: Date;
  updatedAt: Date;
}

export interface Topic {
  id: string;
  title: string;
  color: 'js' | 'react' | 'html' | 'css' | 'default';
  icon: string;
  subTopics: SubTopic[];
  createdAt: Date;
  updatedAt: Date;
}

export type TabType = 'notes' | 'details' | 'resources';
