'use client';

import * as React from 'react';
import { PageHeader } from '@/components/page-header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { MinutesTable } from './_components/minutes-table';
import { atas as initialAtas } from '@/lib/data';
import type { Ata, AtaStatus } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { PlusCircle, Filter } from 'lucide-react';
import { MinuteDetailsDialog } from './_components/minute-details-dialog';
import { EditMinuteDialog } from './_components/edit-minute-dialog';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Label } from '@/components/ui/label';

export default function MinutesPage() {
  const { toast } = useToast();
  const [minutes, setMinutes] = React.useState<Ata[]>(initialAtas);
  const [filteredMinutes, setFilteredMinutes] = React.useState<Ata[]>(initialAtas);
  
  const [selectedMinute, setSelectedMinute] = React.useState<Ata | null>(null);
  const [minuteToEdit, setMinuteToEdit] = React.useState<Partial<Ata> | null>(null);
  const [isEditOpen, setIsEditOpen] = React.useState(false);
  
  const [statusFilter, setStatusFilter] = React.useState<AtaStatus | 'all'>('all');
  const [searchFilter, setSearchFilter] = React.useState('');

  React.useEffect(() => {
    let filtered = minutes;

    if (statusFilter !== 'all') {
      filtered = filtered.filter(m => m.status === statusFilter);
    }

    if (searchFilter) {
      filtered = filtered.filter(m => 
        m.subject.toLowerCase().includes(searchFilter.toLowerCase()) ||
        m.project.toLowerCase().includes(searchFilter.toLowerCase())
      );
    }
    
    setFilteredMinutes(filtered);

  }, [statusFilter, searchFilter, minutes]);


  React.useEffect(() => {
    try {
      const storedMinutes = JSON.parse(localStorage.getItem('generatedMinutes') || '[]');
      const allMinutes = [...initialAtas];
      const storedIds = new Set(allMinutes.map(m => m.id));
      for (const stored of storedMinutes) {
        if (!storedIds.has(stored.id)) {
          allMinutes.push(stored);
          storedIds.add(stored.id);
        }
      }
      const sortedMinutes = allMinutes.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      setMinutes(sortedMinutes);
      setFilteredMinutes(sortedMinutes);
    } catch (e) {
      console.error("Failed to load minutes from localStorage", e);
      setMinutes(initialAtas);
      setFilteredMinutes(initialAtas);
    }
  }, []);

  const handleOpenEditDialog = (minute: Partial<Ata> | null = null) => {
    setMinuteToEdit(minute);
    setIsEditOpen(true);
  };
  
  const handleSaveMinute = (minute: Ata) => {
    setMinutes(prev => {
      const exists = prev.some(m => m.id === minute.id);
      if (exists) {
        return prev.map(m => m.id === minute.id ? minute : m);
      }
      return [minute, ...prev];
    });
  }

  const handleDeleteMinute = (minuteId: string) => {
    setMinutes(prev => prev.filter(m => m.id !== minuteId));
    toast({
        title: 'Ata Excluída',
        description: 'O registro foi removido do diário de obra.'
    })
  }

  return (
    <>
      <PageHeader title="Diário de Obra" navId="minutes">
        <div className="flex items-center gap-2">
            <Button onClick={() => handleOpenEditDialog()}>
                <PlusCircle className="mr-2" />
                Nova Ata
            </Button>
        </div>
      </PageHeader>
      <Card>
        <CardHeader>
          <CardTitle>Registros do Diário</CardTitle>
          <CardDescription>
            Aqui estão todos os pontos discutidos e registrados nas atas de reunião e diário de obra.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4 mb-4">
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline">
                  <Filter className="mr-2 h-4 w-4" />
                  Filtrar Registros
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-96">
                <div className="grid gap-4">
                  <div className="space-y-2">
                    <h4 className="font-medium leading-none">Filtros</h4>
                    <p className="text-sm text-muted-foreground">
                      Refine sua busca por projeto, assunto ou status.
                    </p>
                  </div>
                  <div className="grid gap-2">
                    <div className="grid grid-cols-3 items-center gap-4">
                      <Label htmlFor="search">Busca</Label>
                      <Input
                        id="search"
                        placeholder="Filtrar por projeto ou assunto..."
                        value={searchFilter}
                        onChange={(e) => setSearchFilter(e.target.value)}
                        className="col-span-2"
                      />
                    </div>
                    <div className="grid grid-cols-3 items-center gap-4">
                      <Label htmlFor="status">Status</Label>
                      <Select value={statusFilter} onValueChange={(value: AtaStatus | 'all') => setStatusFilter(value)}>
                        <SelectTrigger className="col-span-2">
                          <SelectValue placeholder="Filtrar por status" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">Todos os Status</SelectItem>
                          <SelectItem value="Aberto">Aberto</SelectItem>
                          <SelectItem value="Em Andamento">Em Andamento</SelectItem>
                          <SelectItem value="Pendente">Pendente</SelectItem>
                          <SelectItem value="Concluído">Concluído</SelectItem>
                          <SelectItem value="Cancelado">Cancelado</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>
              </PopoverContent>
            </Popover>
          </div>
          <MinutesTable 
            data={filteredMinutes} 
            onView={setSelectedMinute}
            onEdit={handleOpenEditDialog}
            onDelete={handleDeleteMinute}
          />
        </CardContent>
      </Card>

      <MinuteDetailsDialog 
        open={!!selectedMinute} 
        onOpenChange={(open) => !open && setSelectedMinute(null)}
        minute={selectedMinute}
      />
      
      <EditMinuteDialog
        open={isEditOpen}
        onOpenChange={setIsEditOpen}
        minute={minuteToEdit}
        onSave={handleSaveMinute}
      />
    </>
  );
}
