import { BookOpen, Search } from 'lucide-react';
import { useLearningData } from '@/hooks/useLearningData';
import { TopicCard } from '@/components/learning/TopicCard';
import { AddTopicDialog } from '@/components/learning/AddTopicDialog';
import { Input } from '@/components/ui/input';
import { useState } from 'react';

const Index = () => {
  const {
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
  } = useLearningData();

  const [searchQuery, setSearchQuery] = useState('');

  const filteredTopics = topics.filter((topic) => {
    const matchesTopic = topic.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSubTopic = topic.subTopics.some((st) =>
      st.title.toLowerCase().includes(searchQuery.toLowerCase())
    );
    return matchesTopic || matchesSubTopic;
  });

  if (!isLoaded) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="animate-pulse text-muted-foreground">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-background/80 backdrop-blur-sm border-b border-border">
        <div className="container max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">Learning Tracker</h1>
                <p className="text-sm text-muted-foreground hidden sm:block">
                  Organize your knowledge
                </p>
              </div>
            </div>
            <AddTopicDialog onAddTopic={addTopic} />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container max-w-4xl mx-auto px-4 py-6">
        {/* Search */}
        <div className="relative mb-6">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search topics and sub-topics..."
            className="pl-10"
          />
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
          <div className="bg-card rounded-xl p-4 border border-border shadow-card">
            <p className="text-2xl font-bold text-foreground">{topics.length}</p>
            <p className="text-sm text-muted-foreground">Topics</p>
          </div>
          <div className="bg-card rounded-xl p-4 border border-border shadow-card">
            <p className="text-2xl font-bold text-foreground">
              {topics.reduce((acc, t) => acc + t.subTopics.length, 0)}
            </p>
            <p className="text-sm text-muted-foreground">Sub-topics</p>
          </div>
          <div className="bg-card rounded-xl p-4 border border-border shadow-card">
            <p className="text-2xl font-bold text-foreground">
              {topics.reduce(
                (acc, t) => acc + t.subTopics.filter((st) => st.shortNotes).length,
                0
              )}
            </p>
            <p className="text-sm text-muted-foreground">With Notes</p>
          </div>
          <div className="bg-card rounded-xl p-4 border border-border shadow-card">
            <p className="text-2xl font-bold text-foreground">
              {topics.reduce(
                (acc, t) => acc + t.subTopics.reduce((a, st) => a + st.resources.length, 0),
                0
              )}
            </p>
            <p className="text-sm text-muted-foreground">Resources</p>
          </div>
        </div>

        {/* Topics */}
        {filteredTopics.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-16 h-16 rounded-full bg-muted mx-auto mb-4 flex items-center justify-center">
              <BookOpen className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-medium text-foreground mb-2">
              {searchQuery ? 'No results found' : 'No topics yet'}
            </h3>
            <p className="text-muted-foreground">
              {searchQuery
                ? 'Try a different search term'
                : 'Click "Add Topic" to start organizing your learning'}
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredTopics.map((topic) => (
              <TopicCard
                key={topic.id}
                topic={topic}
                onUpdateTopic={updateTopic}
                onDeleteTopic={deleteTopic}
                onAddSubTopic={addSubTopic}
                onUpdateSubTopic={updateSubTopic}
                onDeleteSubTopic={deleteSubTopic}
                onAddResource={addResource}
                onDeleteResource={deleteResource}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default Index;
