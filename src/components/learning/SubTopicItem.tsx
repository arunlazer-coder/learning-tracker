import { useState } from 'react';
import { ChevronDown, ChevronRight, Pencil, Trash2, MoreVertical } from 'lucide-react';
import { SubTopic, TabType, Topic } from '@/types/learning';
import { SubTopicContent } from './SubTopicContent';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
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

interface SubTopicItemProps {
  subTopic: SubTopic;
  topicId: string;
  topicColor: Topic['color'];
  onUpdateSubTopic: (topicId: string, subTopicId: string, updates: Partial<SubTopic>) => void;
  onDeleteSubTopic: (topicId: string, subTopicId: string) => void;
  onAddResource: (topicId: string, subTopicId: string, resource: { type: 'youtube' | 'image' | 'link' | 'document'; url: string; title: string }) => void;
  onDeleteResource: (topicId: string, subTopicId: string, resourceId: string) => void;
}

export function SubTopicItem({
  subTopic,
  topicId,
  topicColor,
  onUpdateSubTopic,
  onDeleteSubTopic,
  onAddResource,
  onDeleteResource,
}: SubTopicItemProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [activeTab, setActiveTab] = useState<TabType>('notes');
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [editTitle, setEditTitle] = useState(subTopic.title);

  const handleEditTitle = () => {
    if (editTitle.trim()) {
      onUpdateSubTopic(topicId, subTopic.id, { title: editTitle.trim() });
      setIsEditDialogOpen(false);
    }
  };

  const accentColorClass = {
    js: 'data-[state=active]:bg-topic-js data-[state=active]:text-white',
    react: 'data-[state=active]:bg-topic-react data-[state=active]:text-white',
    html: 'data-[state=active]:bg-topic-html data-[state=active]:text-white',
    css: 'data-[state=active]:bg-topic-css data-[state=active]:text-white',
    default: 'data-[state=active]:bg-topic-default data-[state=active]:text-white',
  };

  return (
    <div className="bg-card rounded-lg border border-border overflow-hidden transition-all duration-200 hover:shadow-card">
      <div className="flex items-center gap-2 p-3">
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="flex items-center gap-2 flex-1 text-left"
        >
          {isExpanded ? (
            <ChevronDown className="w-4 h-4 text-muted-foreground" />
          ) : (
            <ChevronRight className="w-4 h-4 text-muted-foreground" />
          )}
          <span className="font-medium text-foreground">{subTopic.title}</span>
        </button>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <MoreVertical className="w-4 h-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => setIsEditDialogOpen(true)}>
              <Pencil className="w-4 h-4 mr-2" />
              Edit Title
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => onDeleteSubTopic(topicId, subTopic.id)}
              className="text-destructive"
            >
              <Trash2 className="w-4 h-4 mr-2" />
              Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {isExpanded && (
        <div className="border-t border-border animate-fade-in">
          <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as TabType)}>
            <div className="px-3 pt-3">
              <TabsList className="w-full justify-start bg-muted/50">
                <TabsTrigger
                  value="notes"
                  className={cn('text-sm', accentColorClass[topicColor])}
                >
                  Short Notes
                </TabsTrigger>
                <TabsTrigger
                  value="details"
                  className={cn('text-sm', accentColorClass[topicColor])}
                >
                  Detailed
                </TabsTrigger>
                <TabsTrigger
                  value="resources"
                  className={cn('text-sm', accentColorClass[topicColor])}
                >
                  Resources
                </TabsTrigger>
              </TabsList>
            </div>

            <SubTopicContent
              subTopic={subTopic}
              topicId={topicId}
              activeTab={activeTab}
              onUpdateSubTopic={onUpdateSubTopic}
              onAddResource={onAddResource}
              onDeleteResource={onDeleteResource}
            />
          </Tabs>
        </div>
      )}

      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Sub-topic Title</DialogTitle>
          </DialogHeader>
          <Input
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            placeholder="Sub-topic title"
            onKeyDown={(e) => e.key === 'Enter' && handleEditTitle()}
          />
          <DialogFooter>
            <Button variant="ghost" onClick={() => setIsEditDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleEditTitle}>Save</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
