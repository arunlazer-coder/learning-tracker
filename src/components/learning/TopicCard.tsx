import { useState } from 'react';
import { ChevronDown, ChevronRight, Plus, Pencil, Trash2, MoreVertical } from 'lucide-react';
import { Topic, SubTopic } from '@/types/learning';
import { SubTopicItem } from './SubTopicItem';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { cn } from '@/lib/utils';

interface TopicCardProps {
  topic: Topic;
  onUpdateTopic: (topicId: string, updates: Partial<Pick<Topic, 'title' | 'color' | 'icon'>>) => void;
  onDeleteTopic: (topicId: string) => void;
  onAddSubTopic: (topicId: string, title: string) => void;
  onUpdateSubTopic: (topicId: string, subTopicId: string, updates: Partial<SubTopic>) => void;
  onDeleteSubTopic: (topicId: string, subTopicId: string) => void;
  onAddResource: (topicId: string, subTopicId: string, resource: { type: 'youtube' | 'image' | 'link' | 'document'; url: string; title: string }) => void;
  onDeleteResource: (topicId: string, subTopicId: string, resourceId: string) => void;
}

const colorClasses = {
  js: 'bg-topic-js/10 border-topic-js/30 hover:border-topic-js/50',
  react: 'bg-topic-react/10 border-topic-react/30 hover:border-topic-react/50',
  html: 'bg-topic-html/10 border-topic-html/30 hover:border-topic-html/50',
  css: 'bg-topic-css/10 border-topic-css/30 hover:border-topic-css/50',
  default: 'bg-topic-default/10 border-topic-default/30 hover:border-topic-default/50',
};

const iconColorClasses = {
  js: 'bg-topic-js/20 text-topic-js',
  react: 'bg-topic-react/20 text-topic-react',
  html: 'bg-topic-html/20 text-topic-html',
  css: 'bg-topic-css/20 text-topic-css',
  default: 'bg-topic-default/20 text-topic-default',
};

export function TopicCard({
  topic,
  onUpdateTopic,
  onDeleteTopic,
  onAddSubTopic,
  onUpdateSubTopic,
  onDeleteSubTopic,
  onAddResource,
  onDeleteResource,
}: TopicCardProps) {
  const [isExpanded, setIsExpanded] = useState(true);
  const [isAddingSubTopic, setIsAddingSubTopic] = useState(false);
  const [newSubTopicTitle, setNewSubTopicTitle] = useState('');
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [editTitle, setEditTitle] = useState(topic.title);

  const handleAddSubTopic = () => {
    if (newSubTopicTitle.trim()) {
      onAddSubTopic(topic.id, newSubTopicTitle.trim());
      setNewSubTopicTitle('');
      setIsAddingSubTopic(false);
    }
  };

  const handleEditTopic = () => {
    if (editTitle.trim()) {
      onUpdateTopic(topic.id, { title: editTitle.trim() });
      setIsEditDialogOpen(false);
    }
  };

  return (
    <div className={cn('rounded-xl border-2 transition-all duration-300 shadow-card', colorClasses[topic.color])}>
      <div className="p-4">
        <div className="flex items-center justify-between">
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="flex items-center gap-3 flex-1 text-left"
          >
            <span className={cn('w-10 h-10 rounded-lg flex items-center justify-center text-lg', iconColorClasses[topic.color])}>
              {topic.icon}
            </span>
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-foreground">{topic.title}</h3>
              <p className="text-sm text-muted-foreground">
                {topic.subTopics.length} sub-topic{topic.subTopics.length !== 1 ? 's' : ''}
              </p>
            </div>
            {isExpanded ? (
              <ChevronDown className="w-5 h-5 text-muted-foreground" />
            ) : (
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            )}
          </button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="ml-2">
                <MoreVertical className="w-4 h-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => setIsEditDialogOpen(true)}>
                <Pencil className="w-4 h-4 mr-2" />
                Edit Topic
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onDeleteTopic(topic.id)} className="text-destructive">
                <Trash2 className="w-4 h-4 mr-2" />
                Delete Topic
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {isExpanded && (
        <div className="px-4 pb-4 animate-fade-in">
          <div className="space-y-2">
            {topic.subTopics.map((subTopic) => (
              <SubTopicItem
                key={subTopic.id}
                subTopic={subTopic}
                topicId={topic.id}
                topicColor={topic.color}
                onUpdateSubTopic={onUpdateSubTopic}
                onDeleteSubTopic={onDeleteSubTopic}
                onAddResource={onAddResource}
                onDeleteResource={onDeleteResource}
              />
            ))}

            {isAddingSubTopic ? (
              <div className="flex gap-2 p-3 bg-card rounded-lg border border-border animate-fade-in">
                <Input
                  value={newSubTopicTitle}
                  onChange={(e) => setNewSubTopicTitle(e.target.value)}
                  placeholder="Enter sub-topic title..."
                  onKeyDown={(e) => e.key === 'Enter' && handleAddSubTopic()}
                  autoFocus
                />
                <Button onClick={handleAddSubTopic} size="sm">
                  Add
                </Button>
                <Button variant="ghost" size="sm" onClick={() => setIsAddingSubTopic(false)}>
                  Cancel
                </Button>
              </div>
            ) : (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsAddingSubTopic(true)}
                className="w-full justify-start text-muted-foreground hover:text-foreground"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Sub-topic
              </Button>
            )}
          </div>
        </div>
      )}

      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Topic</DialogTitle>
          </DialogHeader>
          <Input
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            placeholder="Topic title"
            onKeyDown={(e) => e.key === 'Enter' && handleEditTopic()}
          />
          <DialogFooter>
            <Button variant="ghost" onClick={() => setIsEditDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleEditTopic}>Save</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
