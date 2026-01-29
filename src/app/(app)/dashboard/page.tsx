import { BarChart3, Calendar, Eye, MousePointerClick, RefreshCw, Users, AtSign, DollarSign } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { OverviewChart } from '@/components/overview-chart';
import { FunnelChartComponent } from '@/components/funnel-chart';

export default function DashboardPage() {
  const stats = [
    { title: 'Valor Gasto', value: '752.173,55', prefix: 'R$ ', color: 'bg-stat-blue', icon: DollarSign },
    { title: 'Leads', value: '70.690', color: 'bg-stat-green', icon: Users },
    { title: 'CPL', value: '10,64', prefix: 'R$ ', color: 'bg-stat-purple', icon: AtSign },
    { title: 'Cliques', value: '759.142', color: 'bg-stat-orange', icon: MousePointerClick },
    { title: 'CTR', value: '0.72%', color: 'bg-stat-pink', icon: Eye },
    { title: 'CPM', value: '7,13', prefix: 'R$ ', color: 'bg-stat-teal', icon: BarChart3 },
  ];

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Dashboard Traffic</h1>
          <p className="text-muted-foreground">Análise completa de performance de campanhas</p>
        </div>
        <div className="flex items-center gap-2">
            <Button>
                <RefreshCw className="mr-2 h-4 w-4" />
                Atualizar Dados
            </Button>
        </div>
      </div>
      
      {/* Filters */}
       <div className="flex flex-wrap items-center gap-4 text-sm">
           <div className="flex items-center gap-2">
                <Label>Cliente</Label>
                <Select defaultValue="todos">
                    <SelectTrigger className="w-auto sm:w-[180px]">
                        <SelectValue placeholder="Todos os clientes" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="todos">Todos os clientes</SelectItem>
                    </SelectContent>
                </Select>
           </div>
           <div className="flex items-center gap-2">
                <Label>Período</Label>
                <Select defaultValue="30">
                    <SelectTrigger className="w-auto sm:w-[120px]">
                        <SelectValue placeholder="30 dias" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="30">30 dias</SelectItem>
                        <SelectItem value="60">60 dias</SelectItem>
                        <SelectItem value="90">90 dias</SelectItem>
                    </SelectContent>
                </Select>
           </div>
           <div className="flex items-center gap-2">
               <Label>Intervalo</Label>
                <Button variant="outline" className="w-auto sm:w-[240px] justify-start text-left font-normal">
                    <Calendar className="mr-2 h-4 w-4" />
                    <span>29/12/25 - 28/01/26</span>
                </Button>
           </div>
            <div className="flex items-center space-x-2">
                <Switch id="compare-switch" />
                <Label htmlFor="compare-switch">vs anterior</Label>
            </div>
      </div>

      {/* Stats */}
      <div>
        <h2 className="text-lg font-semibold mb-4 flex items-center">
            <span className="h-px w-4 bg-primary mr-2"></span>
            Visão Geral
        </h2>
        <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-6">
          {stats.map((stat) => (
            <Card key={stat.title} className={`${stat.color} text-primary-foreground border-0`}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-primary-foreground/90">{stat.title}</CardTitle>
                    <stat.icon className="h-4 w-4 text-primary-foreground/90" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{stat.prefix}{stat.value}</div>
                </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
            <OverviewChart />
        </div>
        <div className="lg:col-span-1">
            <FunnelChartComponent />
        </div>
      </div>
    </div>
  );
}
