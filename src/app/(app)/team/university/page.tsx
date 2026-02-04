'use client';

import * as React from 'react';
import { PageHeader } from '@/components/page-header';
import { Input } from '@/components/ui/input';
import { courses as allCourses } from '@/lib/courses-data';
import type { Course, UserProgress, TeamMember, AssessmentResult } from '@/lib/types';
import { CourseCard } from './_components/course-card';
import { CourseDetailsDialog } from './_components/course-details-dialog';
import { useToast } from '@/hooks/use-toast';
import { v4 as uuidv4 } from 'uuid';
import { Star, Search } from 'lucide-react';
import { teamMembers, assessmentResults as mockResults } from '@/lib/data';

// Mock current user
const currentUser: TeamMember = teamMembers.find(m => m.id === 'TM02') ?? teamMembers[0];

const getRecommendations = (results: AssessmentResult[], courses: Course[]): Course[] => {
    if (results.length === 0 || courses.length === 0) return [];
    
    const latestResults: Record<string, AssessmentResult> = {};
    results.forEach(r => {
        if (!latestResults[r.testType] || new Date(r.completedAt) > new Date(latestResults[r.testType].completedAt)) {
            latestResults[r.testType] = r;
        }
    });

    const recommendations = new Set<Course>();
    const allScores: Record<string, number> = {};

    Object.values(latestResults).forEach(res => {
        res.scores.forEach(s => {
            const key = `${res.testType.toLowerCase()}_${s.subject.toLowerCase().replace(/\s/g, '_')}`;
            allScores[key] = s.score;
        });
    });

    courses.forEach(course => {
        const mapping = course.recommendationMapping;
        let match = false;

        // DISC Logic
        if (mapping.disc && latestResults['DISC']) {
            const dominantProfile = latestResults['DISC'].scores.sort((a,b) => b.score - a.score)[0].subject.charAt(0);
            if(mapping.disc.includes(dominantProfile)) match = true;
        }
        
        // Big Five Logic (recommend if score is low)
        if (mapping.bigFive && latestResults['Big Five']) {
            mapping.bigFive.forEach(trait => {
                const traitKey = `big five_${trait.replace('low_', '')}`;
                if (allScores[traitKey] && allScores[traitKey] < 2.5) {
                    match = true;
                }
            });
        }
        
        // Add other logics (MBTI, Strengths) here

        if (match) {
            recommendations.add(course);
        }
    });

    return Array.from(recommendations);
};


export default function UniversityPage() {
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = React.useState('');
  const [userProgress, setUserProgress] = React.useState<Record<string, UserProgress>>({});
  const [selectedCourse, setSelectedCourse] = React.useState<Course | null>(null);
  const [assessmentResults, setAssessmentResults] = React.useState<AssessmentResult[]>([]);

  // Load state from localStorage
  React.useEffect(() => {
    try {
      const storedProgress = localStorage.getItem(`userProgress_${currentUser.id}`);
      if (storedProgress) setUserProgress(JSON.parse(storedProgress));

      const storedResultsData = JSON.parse(localStorage.getItem('assessmentResults') || '{}');
      const userResults = storedResultsData[currentUser.id] || [];
      const combinedResults = [...(mockResults.filter(r => r.userId === currentUser.id)), ...userResults];
      setAssessmentResults(combinedResults);

    } catch (e) {
      console.error("Failed to load data from localStorage", e);
    }
  }, []);

  // Save progress to localStorage
  React.useEffect(() => {
    try {
      localStorage.setItem(`userProgress_${currentUser.id}`, JSON.stringify(userProgress));
    } catch (e) {
      console.error("Failed to save progress to localStorage", e);
    }
  }, [userProgress]);


  const handleProgressChange = (courseId: string, status: 'in-progress' | 'completed') => {
    const updatedProgress: UserProgress = { 
        status, 
        completionDate: status === 'completed' ? new Date().toISOString() : undefined,
        certificateId: status === 'completed' ? `CERT-${courseId.slice(0,4).toUpperCase()}-${uuidv4().slice(0,8).toUpperCase()}` : undefined
    };
    setUserProgress(prev => ({ ...prev, [courseId]: updatedProgress }));
  };
  
  const filteredCourses = allCourses.filter(course =>
    course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    course.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const recommendedCourses = React.useMemo(() => getRecommendations(assessmentResults, allCourses), [assessmentResults]);

  return (
    <>
      <PageHeader title="Universidade Berton (LXP)" navId="team" />

      {/* Recommended Courses Section */}
      {recommendedCourses.length > 0 && (
          <div className="mb-8">
              <h2 className="text-2xl font-bold font-headline flex items-center gap-2 mb-4">
                  <Star className="text-yellow-400"/>
                  Cursos Recomendados para Você
              </h2>
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {recommendedCourses.map(course => (
                      <CourseCard 
                          key={course.id} 
                          course={course}
                          progress={userProgress[course.id]}
                          onSelect={() => setSelectedCourse(course)}
                          isRecommended={true}
                      />
                  ))}
              </div>
          </div>
      )}
      
      {/* All Courses Section */}
      <div>
        <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-bold font-headline">Catálogo de Cursos</h2>
            <div className="relative w-full max-w-sm">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5" />
                <Input 
                    placeholder="Buscar cursos ou tags..." 
                    className="pl-10"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>
        </div>
        
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredCourses.map(course => (
                <CourseCard 
                    key={course.id} 
                    course={course}
                    progress={userProgress[course.id]}
                    onSelect={() => setSelectedCourse(course)}
                />
            ))}
        </div>
      </div>

      <CourseDetailsDialog 
        open={!!selectedCourse}
        onOpenChange={(open) => !open && setSelectedCourse(null)}
        course={selectedCourse}
        progress={selectedCourse ? userProgress[selectedCourse.id] : undefined}
        onProgressChange={handleProgressChange}
      />
    </>
  );
}
