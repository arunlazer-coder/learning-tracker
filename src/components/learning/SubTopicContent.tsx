import { useState } from 'react';
import { Plus, Trash2, ExternalLink, Youtube, Image, FileText, Link2, Save } from 'lucide-react';
import { SubTopic, TabType, Resource } from '@/types/learning';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { TabsContent } from '@/components/ui/tabs';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

interface SubTopicContentProps {
  subTopic: SubTopic;
  topicId: string;
  activeTab: TabType;
  onUpdateSubTopic: (topicId: string, subTopicId: string, updates: Partial<SubTopic>) => void;
  onAddResource: (topicId: string, subTopicId: string, resource: Omit<Resource, 'id'>) => void;
  onDeleteResource: (topicId: string, subTopicId: string, resourceId: string) => void;
}

const resourceIcons = {
  youtube: Youtube,
  image: Image,
  link: Link2,
  document: FileText,
};

function getYouTubeEmbedUrl(url: string): string | null {
  const regExp = /^.*((youtu.be\/)|(v\/)|(\/u\/\w\/)|(embed\/)|(watch\?))\??v?=?([^#&?]*).*/;
  const match = url.match(regExp);
  return match && match[7].length === 11 ? `https://www.youtube.com/embed/${match[7]}` : null;
}

export function SubTopicContent({
  subTopic,
  topicId,
  activeTab,
  onUpdateSubTopic,
  onAddResource,
  onDeleteResource,
}: SubTopicContentProps) {
  const [shortNotes, setShortNotes] = useState(subTopic.shortNotes);
  const [detailedExplanation, setDetailedExplanation] = useState(subTopic.detailedExplanation);
  const [isAddingResource, setIsAddingResource] = useState(false);
  const [newResource, setNewResource] = useState<Omit<Resource, 'id'>>({
    type: 'link',
    url: '',
    title: '',
  });

  const handleSaveNotes = () => {
    onUpdateSubTopic(topicId, subTopic.id, { shortNotes });
  };

  const handleSaveDetails = () => {
    onUpdateSubTopic(topicId, subTopic.id, { detailedExplanation });
  };

  const handleAddResource = () => {
    if (newResource.url.trim() && newResource.title.trim()) {
      onAddResource(topicId, subTopic.id, newResource);
      setNewResource({ type: 'link', url: '', title: '' });
      setIsAddingResource(false);
    }
  };

  return (
    <div className="p-3">
      <TabsContent value="notes" className="mt-0 space-y-3">
        <Textarea
          value={shortNotes}
          onChange={(e) => setShortNotes(e.target.value)}
          placeholder="Write quick notes for fast revision..."
          className="min-h-[120px] resize-none"
        />
        <Button
          onClick={handleSaveNotes}
          size="sm"
          disabled={shortNotes === subTopic.shortNotes}
        >
          <Save className="w-4 h-4 mr-2" />
          Save Notes
        </Button>
      </TabsContent>

      <TabsContent value="details" className="mt-0 space-y-3">
        <Textarea
          value={detailedExplanation}
          onChange={(e) => setDetailedExplanation(e.target.value)}
          placeholder="Write a complete, detailed explanation of this concept..."
          className="min-h-[200px] resize-none"
        />
        <Button
          onClick={handleSaveDetails}
          size="sm"
          disabled={detailedExplanation === subTopic.detailedExplanation}
        >
          <Save className="w-4 h-4 mr-2" />
          Save Details
        </Button>
      </TabsContent>

      <TabsContent value="resources" className="mt-0 space-y-3">
        {subTopic.resources.length > 0 && (
          <div className="space-y-2">
            {subTopic.resources.map((resource) => {
              const Icon = resourceIcons[resource.type];
              const embedUrl = resource.type === 'youtube' ? getYouTubeEmbedUrl(resource.url) : null;

              return (
                <div key={resource.id} className="space-y-2">
                  <div className="flex items-center gap-2 p-2 bg-muted/50 rounded-lg group">
                    <Icon className="w-4 h-4 text-muted-foreground" />
                    <span className="flex-1 text-sm font-medium truncate">{resource.title}</span>
                    <a
                      href={resource.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <ExternalLink className="w-4 h-4 text-muted-foreground hover:text-foreground" />
                    </a>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity"
                      onClick={() => onDeleteResource(topicId, subTopic.id, resource.id)}
                    >
                      <Trash2 className="w-3 h-3 text-destructive" />
                    </Button>
                  </div>
                  {embedUrl && (
                    <div className="aspect-video rounded-lg overflow-hidden bg-muted">
                      <iframe
                        src={embedUrl}
                        title={resource.title}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        className="w-full h-full"
                      />
                    </div>
                  )}
                  {resource.type === 'image' && (
                    <div className="rounded-lg overflow-hidden bg-muted">
                      <img
                        src={resource.url}
                        alt={resource.title}
                        className="w-full h-auto max-h-[300px] object-contain"
                      />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {isAddingResource ? (
          <div className="space-y-2 p-3 bg-muted/50 rounded-lg animate-fade-in">
            <Select
              value={newResource.type}
              onValueChange={(value) =>
                setNewResource({ ...newResource, type: value as Resource['type'] })
              }
            >
              <SelectTrigger>
                <SelectValue placeholder="Resource type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="youtube">YouTube Video</SelectItem>
                <SelectItem value="image">Image</SelectItem>
                <SelectItem value="link">Link</SelectItem>
                <SelectItem value="document">Document</SelectItem>
              </SelectContent>
            </Select>
            <Input
              value={newResource.title}
              onChange={(e) => setNewResource({ ...newResource, title: e.target.value })}
              placeholder="Resource title"
            />
            <Input
              value={newResource.url}
              onChange={(e) => setNewResource({ ...newResource, url: e.target.value })}
              placeholder="URL"
            />
            <div className="flex gap-2">
              <Button onClick={handleAddResource} size="sm">
                Add Resource
              </Button>
              <Button variant="ghost" size="sm" onClick={() => setIsAddingResource(false)}>
                Cancel
              </Button>
            </div>
          </div>
        ) : (
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsAddingResource(true)}
            className="w-full"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Resource
          </Button>
        )}
      </TabsContent>
    </div>
  );
}
