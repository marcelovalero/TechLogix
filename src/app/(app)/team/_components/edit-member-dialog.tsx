'use client';

import { useState, useEffect } from 'react';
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
import type { TeamMember, UserRole } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Users } from 'lucide-react';

interface EditMemberDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  member: TeamMember | null;
  onSave: (member: TeamMember) => void;
}

const defaultMember: Omit<TeamMember, 'id' | 'avatarUrl' | 'avatarHint' | 'competencies' | 'objectives' | 'developmentPlan'> = {
  name: '',
  email: '',
  function: '',
  company: '',
  discipline: '',
  status: 'Active',
  role: 'Obra',
  whatsapp: '',
};

const userRoles: UserRole[] = ['Admin', 'Gestor de Projetos', 'Gestor de Obra', 'Projetos', 'Obra'];

export function EditMemberDialog({ open, onOpenChange, member, onSave }: EditMemberDialogProps) {
  const [formData, setFormData] = useState(defaultMember);

  useEffect(() => {
    if (member) {
      setFormData({
        name: member.name,
        email: member.email,
        function: member.function,
        company: member.company,
        discipline: member.discipline,
        status: member.status,
        role: member.role,
        whatsapp: member.whatsapp || '',
      });
    } else {
      setFormData(defaultMember);
    }
  }, [member, open]);

  const handleChange = (field: keyof typeof defaultMember, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = () => {
    const newId = member?.id || `TM${Date.now()}`;
    // A simple way to get a somewhat unique avatar
    const avatarIndex = (newId.charCodeAt(newId.length - 1) || 0) % 6;
    const avatarId = `avatar-${avatarIndex + 1}`;
    const avatar = PlaceHolderImages.find(p => p.id === avatarId) || PlaceHolderImages[0];
    
    const newMember: TeamMember = {
      ...formData,
      id: newId,
      avatarUrl: member?.avatarUrl ?? avatar.imageUrl,
      avatarHint: member?.avatarHint ?? avatar.imageHint,
    };
    onSave(newMember);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Users className="w-6 h-6 text-primary" />
            {member ? 'Editar Membro' : 'Adicionar Novo Membro'}
          </DialogTitle>
          <DialogDescription>
            Preencha os detalhes do membro da equipe.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="name" className="text-right">
              Nome
            </Label>
            <Input id="name" value={formData.name} onChange={(e) => handleChange('name', e.target.value)} className="col-span-3" placeholder="Nome completo" />
          </div>
           <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="email" className="text-right">
              E-mail
            </Label>
            <Input id="email" type="email" value={formData.email} onChange={(e) => handleChange('email', e.target.value)} className="col-span-3" placeholder="email@dominio.com" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="function" className="text-right">
              Função
            </Label>
            <Input id="function" value={formData.function} onChange={(e) => handleChange('function', e.target.value)} className="col-span-3" placeholder="Ex: Arquiteto" />
          </div>
           <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="company" className="text-right">
              Empresa
            </Label>
            <Input id="company" value={formData.company} onChange={(e) => handleChange('company', e.target.value)} className="col-span-3" placeholder="Nome da empresa" />
          </div>
           <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="discipline" className="text-right">
              Disciplina
            </Label>
            <Input id="discipline" value={formData.discipline} onChange={(e) => handleChange('discipline', e.target.value)} className="col-span-3" placeholder="Ex: Arquitetura" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="whatsapp" className="text-right">
              WhatsApp
            </Label>
            <Input id="whatsapp" value={formData.whatsapp} onChange={(e) => handleChange('whatsapp', e.target.value)} className="col-span-3" placeholder="5511999999999" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label className="text-right">Status</Label>
            <Select value={formData.status} onValueChange={(value: 'Active' | 'Inactive') => handleChange('status', value)}>
              <SelectTrigger className="col-span-3">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Active">Ativo</SelectItem>
                <SelectItem value="Inactive">Inativo</SelectItem>
              </SelectContent>
            </Select>
          </div>
           <div className="grid grid-cols-4 items-center gap-4">
            <Label className="text-right">Permissão</Label>
            <Select value={formData.role} onValueChange={(value: UserRole) => handleChange('role', value)}>
              <SelectTrigger className="col-span-3">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {userRoles.map(role => (
                  <SelectItem key={role} value={role}>{role}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <Button type="button" variant="outline">
              Cancelar
            </Button>
          </DialogClose>
          <Button type="button" onClick={handleSave}>Salvar</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
