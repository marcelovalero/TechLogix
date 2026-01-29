'use client';

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { MoreHorizontal, Phone } from 'lucide-react';
import type { TeamMember } from '@/lib/types';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

interface TeamTableProps {
  data: TeamMember[];
}

export function TeamTable({ data }: TeamTableProps) {
  return (
    <div className="rounded-md border">
      <TooltipProvider>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Function</TableHead>
              <TableHead>Discipline</TableHead>
              <TableHead>Company</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.map((member) => (
              <TableRow key={member.id}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar>
                      <AvatarImage src={member.avatarUrl} alt={member.name} data-ai-hint={member.avatarHint} />
                      <AvatarFallback>{member.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <span className="font-medium">{member.name}</span>
                    {member.whatsapp && (
                      <div className="flex items-center gap-2">
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <a
                              href={`https://wa.me/${member.whatsapp}?text=${encodeURIComponent('Olá! Entrando em contato através do Berton.')}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-muted-foreground hover:text-green-500 transition-colors"
                            >
                              <svg
                                  role="img"
                                  viewBox="0 0 24 24"
                                  xmlns="http://www.w3.org/2000/svg"
                                  className="h-4 w-4 fill-current"
                              >
                                  <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.79.52 3.48 1.46 4.91L2.01 22l5.33-1.58c1.36.83 2.94 1.32 4.69 1.32h.01c5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2M7.95 6.8c.2-.23.44-.38.7-.38.29 0 .58.15.82.47l.82.98c.28.33.42.73.33 1.13-.09.4-.33.73-.63.98l-.4.28c-.28.2-.42.42-.33.68.12.33.63 1.22 1.39 1.95.93.88 1.72 1.17 2.12 1.31.39.15.63.1.88-.14l.44-.54c.23-.28.53-.42.88-.42.32 0 .61.1.88.28l1.39 1.66c.28.33.42.73.38 1.18-.04.44-.33.83-.68 1.13l-.73.68c-.3.28-.68.44-1.13.44-.44 0-.88-.14-1.27-.33-.58-.28-1.52-.78-2.79-1.52-1.59-.97-2.83-2.39-3.64-3.56-.33-.48-.52-1.02-.52-1.56 0-.54.19-1.03.52-1.42l.1-.1z"/>
                              </svg>
                              <span className="sr-only">Conversar no WhatsApp</span>
                            </a>
                          </TooltipTrigger>
                          <TooltipContent>
                            <p>Conversar no WhatsApp</p>
                          </TooltipContent>
                        </Tooltip>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <a
                              href={`https://wa.me/${member.whatsapp}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-muted-foreground hover:text-green-500 transition-colors"
                            >
                              <Phone className="h-4 w-4" />
                              <span className="sr-only">Ligar via WhatsApp</span>
                            </a>
                          </TooltipTrigger>
                          <TooltipContent>
                            <p>Ligar via WhatsApp</p>
                          </TooltipContent>
                        </Tooltip>
                      </div>
                    )}
                  </div>
                </TableCell>
                <TableCell>{member.function}</TableCell>
                <TableCell>{member.discipline}</TableCell>
                <TableCell>{member.company}</TableCell>
                <TableCell>
                  <Badge variant={member.status === 'Active' ? 'secondary' : 'outline'}>{member.status}</Badge>
                </TableCell>
                <TableCell className="text-right">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" className="h-8 w-8 p-0">
                        <span className="sr-only">Open menu</span>
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>View Details</DropdownMenuItem>
                      <DropdownMenuItem>Edit Member</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TooltipProvider>
    </div>
  );
}
