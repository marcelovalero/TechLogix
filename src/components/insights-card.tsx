'use client';

import * as React from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { getDashboardInsights, type DashboardInsightsOutput } from '@/ai/flows/dashboard-insights';
import { logEntries } from '@/lib/data';
import { Loader2, Sparkles } from 'lucide-react';

export function InsightsCard() {
  const { toast } = useToast();
  const [loading, setLoading] = React.useState(false);
  const [insights, setInsights] = React.useState<DashboardInsightsOutput | null>(null);

  const handleGenerateInsights = async () => {
    setLoading(true);
    setInsights(null);
    try {
      const logbookDataSummary = `Total entries: ${logEntries.length}. Recent activities include: ${logEntries.slice(0, 3).map(l => l.observations).join(', ')}`;
      const result = await getDashboardInsights({ logbookDataSummary });
      setInsights(result);
    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'Error generating insights',
        description: 'An unexpected error occurred. Please try again.',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="col-span-1 lg:col-span-2">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Sparkles className="text-accent" />
          AI-Powered Insights
        </CardTitle>
        <CardDescription>
          Automatically analyze logbook data to identify trends, risks, and recommendations.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {loading && (
          <div className="flex items-center justify-center h-40">
            <Loader2 className="animate-spin text-primary" size={32} />
          </div>
        )}
        {insights ? (
          <div className="space-y-4 text-sm">
            <div>
              <h4 className="font-semibold mb-1 text-primary">Key Insights</h4>
              <p className="text-muted-foreground">{insights.keyInsights}</p>
            </div>
            <div>
              <h4 className="font-semibold mb-1 text-primary">Potential Risks</h4>
              <p className="text-muted-foreground">{insights.potentialRisks}</p>
            </div>
            <div>
              <h4 className="font-semibold mb-1 text-primary">Efficiency Recommendations</h4>
              <p className="text-muted-foreground">{insights.efficiencyRecommendations}</p>
            </div>
          </div>
        ) : (
          !loading && (
            <div className="text-center text-muted-foreground py-10">
              <p>Click the button to generate insights from your data.</p>
            </div>
          )
        )}
      </CardContent>
      <CardFooter>
        <Button onClick={handleGenerateInsights} disabled={loading} variant="outline">
          {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
          {loading ? 'Analyzing...' : 'Generate Insights'}
        </Button>
      </CardFooter>
    </Card>
  );
}
