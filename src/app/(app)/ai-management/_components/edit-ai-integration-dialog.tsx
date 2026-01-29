'use client';

import * as React from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import type { AIIntegration, AIType, AIAccessMethod } from '@/lib/types';
import { BrainCircuit } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface EditAIIntegrationDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  integration: AIIntegration | null;
  onSave: (integration: AIIntegration) => void;
}

const defaultIntegration: Omit<AIIntegration, 'id'> = {
  name: '',
  description: '',
  type: 'other',
  accessMethod: 'api',
  status: 'inactive',
  config: {},
  notes: '',
};

export function EditAIIntegrationDialog({ open, onOpenChange, integration, onSave }: EditAIIntegrationDialogProps) {
  const { toast } = useToast();
  const [formData, setFormData] = React.useState<Omit<AIIntegration, 'id'>>(defaultIntegration);

  React.useEffect(() => {
    if (integration) {
      setFormData(integration);
    } else {
      setFormData(defaultIntegration);
    }
  }, [integration, open]);

  const handleChange = (field: keyof Omit<AIIntegration, 'id'>, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = () => {
    const newIntegration: AIIntegration = {
      ...formData,
      id: integration?.id || `ai-${Date.now()}`,
    };
    onSave(newIntegration);
    toast({
        title: integration ? 'Integration Updated' : 'Integration Added',
        description: `The configuration for "${newIntegration.name}" has been saved.`
    })
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <BrainCircuit className="w-6 h-6 text-primary" />
            {integration ? 'Edit AI Integration' : 'Add New AI Integration'}
          </DialogTitle>
          <DialogDescription>
            Configure the details for the external AI service. No real integration will be made at this point.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="name" className="text-right">
              Name
            </Label>
            <Input id="name" value={formData.name} onChange={(e) => handleChange('name', e.target.value)} className="col-span-3" placeholder="e.g., Genkit Transcription" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="description" className="text-right">
              Description
            </Label>
            <Input id="description" value={formData.description} onChange={(e) => handleChange('description', e.target.value)} className="col-span-3" placeholder="Briefly describe what this AI does"/>
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="type" className="text-right">
              Type
            </Label>
            <Select value={formData.type} onValueChange={(value: AIType) => handleChange('type', value)}>
              <SelectTrigger className="col-span-3">
                <SelectValue placeholder="Select a type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="transcription">Transcription</SelectItem>
                <SelectItem value="summary">Summary</SelectItem>
                <SelectItem value="analysis">Analysis</SelectItem>
                <SelectItem value="chatbot">Chatbot</SelectItem>
                <SelectItem value="image_generation">Image Generation</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="accessMethod" className="text-right">
              Access Method
            </Label>
            <Select value={formData.accessMethod} onValueChange={(value: AIAccessMethod) => handleChange('accessMethod', value)}>
              <SelectTrigger className="col-span-3">
                <SelectValue placeholder="Select an access method" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="api">API</SelectItem>
                <SelectItem value="webhook">Webhook</SelectItem>
                <SelectItem value="sdk">SDK</SelectItem>
              </SelectContent>
            </Select>
          </div>
           <div className="grid grid-cols-4 items-start gap-4">
            <Label htmlFor="notes" className="text-right pt-2">
              Technical Notes
            </Label>
             <Textarea id="notes" value={formData.notes} onChange={(e) => handleChange('notes', e.target.value)} className="col-span-3" placeholder="e.g., API endpoint, required headers, version..." />
          </div>
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <Button type="button" variant="outline">
              Cancel
            </Button>
          </DialogClose>
          <Button type="button" onClick={handleSave}>Save Configuration</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
