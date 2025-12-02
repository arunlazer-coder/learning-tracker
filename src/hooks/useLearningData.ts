import { useState, useEffect } from 'react';
import { Topic, SubTopic, Resource } from '@/types/learning';

const STORAGE_KEY = 'learning-tracker-data';

const defaultTopics: Topic[] = [
  {
    id: '1',
    title: 'JavaScript',
    color: 'js',
    icon: '⚡',
    subTopics: [
      {
        id: '1-1',
        title: 'Closures',
        shortNotes: 'A closure is a function that has access to variables from its outer scope, even after the outer function has returned.',
        detailedExplanation: `A closure is created when an inner function is defined inside an outer function and the inner function references variables from the outer function's scope.\n\nKey points:\n• Closures "remember" the environment in which they were created\n• They enable data privacy and encapsulation\n• Common use cases include factory functions, callbacks, and module patterns`,
        resources: [
          { id: 'r1', type: 'youtube', url: 'https://www.youtube.com/watch?v=vKJpN5FAeF4', title: 'Closures Explained' },
          { id: 'r2', type: 'link', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Closures', title: 'MDN - Closures' },
        ],
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ],
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '2',
    title: 'React',
    color: 'react',
    icon: '⚛️',
    subTopics: [],
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '3',
    title: 'HTML',
    color: 'html',
    icon: '📄',
    subTopics: [],
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '4',
    title: 'CSS',
    color: 'css',
    icon: '🎨',
    subTopics: [],
    createdAt: new Date(),
    updatedAt: new Date(),
  },
];

export function useLearningData() {
  const [topics, setTopics] = useState<Topic[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setTopics(parsed);
      } catch {
        setTopics(defaultTopics);
      }
    } else {
      setTopics(defaultTopics);
    }
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(topics));
    }
  }, [topics, isLoaded]);

  const addTopic = (title: string, color: Topic['color'] = 'default', icon: string = '📚') => {
    const newTopic: Topic = {
      id: Date.now().toString(),
      title,
      color,
      icon,
      subTopics: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    setTopics((prev) => [...prev, newTopic]);
    return newTopic;
  };

  const updateTopic = (topicId: string, updates: Partial<Pick<Topic, 'title' | 'color' | 'icon'>>) => {
    setTopics((prev) =>
      prev.map((topic) =>
        topic.id === topicId
          ? { ...topic, ...updates, updatedAt: new Date() }
          : topic
      )
    );
  };

  const deleteTopic = (topicId: string) => {
    setTopics((prev) => prev.filter((topic) => topic.id !== topicId));
  };

  const addSubTopic = (topicId: string, title: string) => {
    const newSubTopic: SubTopic = {
      id: Date.now().toString(),
      title,
      shortNotes: '',
      detailedExplanation: '',
      resources: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    setTopics((prev) =>
      prev.map((topic) =>
        topic.id === topicId
          ? { ...topic, subTopics: [...topic.subTopics, newSubTopic], updatedAt: new Date() }
          : topic
      )
    );
    return newSubTopic;
  };

  const updateSubTopic = (
    topicId: string,
    subTopicId: string,
    updates: Partial<Pick<SubTopic, 'title' | 'shortNotes' | 'detailedExplanation' | 'resources'>>
  ) => {
    setTopics((prev) =>
      prev.map((topic) =>
        topic.id === topicId
          ? {
              ...topic,
              subTopics: topic.subTopics.map((subTopic) =>
                subTopic.id === subTopicId
                  ? { ...subTopic, ...updates, updatedAt: new Date() }
                  : subTopic
              ),
              updatedAt: new Date(),
            }
          : topic
      )
    );
  };

  const deleteSubTopic = (topicId: string, subTopicId: string) => {
    setTopics((prev) =>
      prev.map((topic) =>
        topic.id === topicId
          ? {
              ...topic,
              subTopics: topic.subTopics.filter((st) => st.id !== subTopicId),
              updatedAt: new Date(),
            }
          : topic
      )
    );
  };

  const addResource = (topicId: string, subTopicId: string, resource: Omit<Resource, 'id'>) => {
    const newResource: Resource = { ...resource, id: Date.now().toString() };
    setTopics((prev) =>
      prev.map((topic) =>
        topic.id === topicId
          ? {
              ...topic,
              subTopics: topic.subTopics.map((subTopic) =>
                subTopic.id === subTopicId
                  ? { ...subTopic, resources: [...subTopic.resources, newResource], updatedAt: new Date() }
                  : subTopic
              ),
              updatedAt: new Date(),
            }
          : topic
      )
    );
  };

  const deleteResource = (topicId: string, subTopicId: string, resourceId: string) => {
    setTopics((prev) =>
      prev.map((topic) =>
        topic.id === topicId
          ? {
              ...topic,
              subTopics: topic.subTopics.map((subTopic) =>
                subTopic.id === subTopicId
                  ? { ...subTopic, resources: subTopic.resources.filter((r) => r.id !== resourceId), updatedAt: new Date() }
                  : subTopic
              ),
              updatedAt: new Date(),
            }
          : topic
      )
    );
  };

  return {
    topics,
    isLoaded,
    addTopic,
    updateTopic,
    deleteTopic,
    addSubTopic,
    updateSubTopic,
    deleteSubTopic,
    addResource,
    deleteResource,
  };
}
