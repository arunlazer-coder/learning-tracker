import { useState } from 'react';
import { Plus } from 'lucide-react';
import { Topic } from '@/types/learning';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

interface AddTopicDialogProps {
  onAddTopic: (title: string, color: Topic['color'], icon: string) => void;
}

const colorOptions: { value: Topic['color']; label: string; preview: string }[] = [
  { value: 'js', label: 'JavaScript Yellow', preview: 'bg-topic-js' },
  { value: 'react', label: 'React Blue', preview: 'bg-topic-react' },
  { value: 'html', label: 'HTML Orange', preview: 'bg-topic-html' },
  { value: 'css', label: 'CSS Purple', preview: 'bg-topic-css' },
  { value: 'default', label: 'Teal (Default)', preview: 'bg-topic-default' },
];

const iconOptions = ['📚', '⚡', '⚛️', '📄', '🎨', '🔧', '💡', '🚀', '🎯', '📦', '🔥', '💻'];

export function AddTopicDialog({ onAddTopic }: AddTopicDialogProps) {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [color, setColor] = useState<Topic['color']>('default');
  const [icon, setIcon] = useState('📚');

  const handleAdd = () => {
    if (title.trim()) {
      onAddTopic(title.trim(), color, icon);
      setTitle('');
      setColor('default');
      setIcon('📚');
      setOpen(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="gap-2">
          <Plus className="w-4 h-4" />
          Add Topic
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add New Topic</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="title">Topic Title</Label>
            <Input
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., TypeScript, Node.js, Python..."
              onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
            />
          </div>

          <div className="space-y-2">
            <Label>Color Theme</Label>
            <Select value={color} onValueChange={(v) => setColor(v as Topic['color'])}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {colorOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    <div className="flex items-center gap-2">
                      <div className={`w-3 h-3 rounded-full ${option.preview}`} />
                      {option.label}
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Icon</Label>
            <div className="flex flex-wrap gap-2">
              {iconOptions.map((i) => (
                <button
                  key={i}
                  onClick={() => setIcon(i)}
                  className={`w-10 h-10 rounded-lg text-lg flex items-center justify-center transition-all ${
                    icon === i
                      ? 'bg-primary text-primary-foreground scale-110'
                      : 'bg-muted hover:bg-muted/80'
                  }`}
                >
                  {i}
                </button>
              ))}
            </div>
          </div>
        </div>
        <DialogFooter>
          <Button variant="ghost" onClick={() => setOpen(false)}>
            Cancel
          </Button>
          <Button onClick={handleAdd} disabled={!title.trim()}>
            Add Topic
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
