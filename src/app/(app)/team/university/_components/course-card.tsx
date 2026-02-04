'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { CheckCircle, Circle, Star, GraduationCap } from 'lucide-react';
import type { Course, UserProgress } from '@/lib/types';
import { cn } from '@/lib/utils';

interface CourseCardProps {
  course: Course;
  progress?: UserProgress;
  onSelect: () => void;
  isRecommended?: boolean;
}

export function CourseCard({ course, progress, onSelect, isRecommended }: CourseCardProps) {
  const isCompleted = progress?.status === 'completed';

  return (
    <Card 
      onClick={onSelect} 
      className="flex flex-col cursor-pointer transition-transform hover:-translate-y-1"
    >
      <CardHeader>
        <div className="flex justify-between items-start">
            <div className="flex-1 pr-4">
                <CardTitle className="flex items-start gap-2">
                    {isRecommended && <Star className="w-5 h-5 text-yellow-400 mt-1 flex-shrink-0" />}
                    {course.title}
                </CardTitle>
                <CardDescription className="mt-1">
                    Instrutor: {course.instructor}
                </CardDescription>
            </div>
            <Badge variant={isCompleted ? 'secondary' : 'outline'} className="flex items-center gap-1">
              {isCompleted ? <CheckCircle className="w-3.5 h-3.5" /> : <Circle className="w-3.5 h-3.5" />}
              {isCompleted ? 'Concluído' : 'Pendente'}
            </Badge>
        </div>
      </CardHeader>
      <CardContent className="flex-grow">
        <div className="flex flex-wrap gap-2">
          {course.tags.map(tag => (
            <Badge key={tag} variant="outline" className="font-normal">{tag}</Badge>
          ))}
        </div>
      </CardContent>
      <CardFooter>
        <Button variant="outline" className="w-full">
            <GraduationCap className="mr-2" />
            Ver Detalhes do Curso
        </Button>
      </CardFooter>
    </Card>
  );
}
