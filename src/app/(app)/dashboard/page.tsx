import { BookCopy, FolderKanban, ListChecks, Users } from 'lucide-react';
import { PageHeader } from '@/components/page-header';
import { StatCard } from '@/components/stat-card';
import { OverviewChart } from '@/components/overview-chart';
import { InsightsCard } from '@/components/insights-card';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { logEntries, teamMembers, checklistItems } from '@/lib/data';

export default function DashboardPage() {
  const activeProjects = [...new Set(logEntries.map(entry => entry.project))].length;
  const pendingTasks = checklistItems.filter(item => item.status === 'Pending').length;
  const recentLogs = logEntries.slice(0, 5);

  return (
    <>
      <PageHeader title="Dashboard" navId="dashboard" />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-6">
        <StatCard 
          title="Total Log Entries" 
          value={logEntries.length.toString()} 
          icon={BookCopy}
          description="All-time recorded entries"
        />
        <StatCard 
          title="Active Projects" 
          value={activeProjects.toString()} 
          icon={FolderKanban}
          description="Projects with recent activity"
        />
        <StatCard 
          title="Team Members" 
          value={teamMembers.filter(m => m.status === 'Active').length.toString()} 
          icon={Users}
          description="Currently active personnel"
        />
        <StatCard 
          title="Pending Tasks" 
          value={pendingTasks.toString()} 
          icon={ListChecks}
          description="From all checklists"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <OverviewChart />
        
        <Card className="col-span-1">
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>The latest entries in the logbook.</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow className="border-border/50">
                  <TableHead>Project</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentLogs.map((log) => (
                  <TableRow key={log.id} className="border-border/20">
                    <TableCell className="font-medium text-foreground/90">{log.project}</TableCell>
                    <TableCell className="text-muted-foreground">{log.type}</TableCell>
                    <TableCell>
                      <Badge 
                        variant={log.status === 'Done' ? 'secondary' : log.status === 'In Progress' ? 'default' : 'outline'}
                        className={log.status === 'Open' ? 'bg-accent/20 text-accent' : ''}
                      >
                        {log.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <InsightsCard />
      </div>
    </>
  );
}
