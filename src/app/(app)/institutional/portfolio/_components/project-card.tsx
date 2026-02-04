'use client';

import Image from 'next/image';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import type { PortfolioProject } from '@/lib/types';
import { Badge } from '@/components/ui/badge';

interface ProjectCardProps {
  project: PortfolioProject;
  onSelect: (project: PortfolioProject) => void;
}

export function ProjectCard({ project, onSelect }: ProjectCardProps) {
  return (
    <Card 
      className="flex flex-col cursor-pointer overflow-hidden group transition-all hover:shadow-lg hover:shadow-primary/10"
      onClick={() => onSelect(project)}
    >
      <div className="relative h-48 w-full overflow-hidden">
        <Image 
          src={project.imageUrl} 
          alt={project.projectName} 
          data-ai-hint={project.imageHint}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <CardHeader>
        <CardTitle>{project.projectName}</CardTitle>
        <Badge variant="secondary" className="w-fit">{project.category}</Badge>
      </CardHeader>
      <CardContent className="flex-grow">
        <CardDescription className="line-clamp-3">{project.description}</CardDescription>
      </CardContent>
    </Card>
  );
}
