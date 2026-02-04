import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { BarChart3, TrendingUp, DollarSign, Calendar, ArrowUpRight } from 'lucide-react';

export default function FinancialProjectionsPage() {
  const projections = [
    { year: '2024', revenue: '$850K', growth: '+45%', status: 'Actual' },
    { year: '2025', revenue: '$2.1M', growth: '+147%', status: 'Projected' },
    { year: '2026', revenue: '$4.8M', growth: '+129%', status: 'Projected' },
    { year: '2027', revenue: '$9.2M', growth: '+92%', status: 'Projected' },
  ];

  const metrics = [
    { label: 'Gross Margin', value: '58%', target: '65%' },
    { label: 'EBITDA Margin', value: '-15%', target: '20%' },
    { label: 'CAC Payback', value: '8 mo', target: '6 mo' },
    { label: 'LTV:CAC Ratio', value: '4.2x', target: '5.0x' },
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-serif font-semibold">Financial Projections</h1>
          <p className="text-muted-foreground mt-1">
            Revenue forecasts and financial models
          </p>
        </div>
        <Badge variant="outline" className="gap-1">
          <Calendar className="h-3 w-3" />
          Updated Q4 2024
        </Badge>
      </div>

      {/* Revenue Projections */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            Revenue Projections
          </CardTitle>
          <CardDescription>Annual revenue forecast and growth trajectory</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {projections.map((proj) => (
              <div
                key={proj.year}
                className="p-4 rounded-lg border bg-card hover:shadow-md transition-shadow"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-lg font-semibold">{proj.year}</span>
                  <Badge variant={proj.status === 'Actual' ? 'default' : 'secondary'}>
                    {proj.status}
                  </Badge>
                </div>
                <div className="text-2xl font-bold text-primary">{proj.revenue}</div>
                <div className="flex items-center gap-1 mt-1 text-sm text-success">
                  <ArrowUpRight className="h-3 w-3" />
                  {proj.growth} YoY
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Key Financial Metrics */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5" />
            Key Financial Metrics
          </CardTitle>
          <CardDescription>Current performance vs targets</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {metrics.map((metric) => (
              <div key={metric.label} className="space-y-2">
                <div className="text-sm text-muted-foreground">{metric.label}</div>
                <div className="text-2xl font-bold">{metric.value}</div>
                <div className="text-xs text-muted-foreground">
                  Target: {metric.target}
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary rounded-full"
                    style={{ width: '70%' }}
                  />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Funding Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Seed Round
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$2.5M</div>
            <p className="text-sm text-muted-foreground mt-1">Closed Q2 2024</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Series A Target
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$8-10M</div>
            <p className="text-sm text-muted-foreground mt-1">Planned Q2 2025</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Runway
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">18 months</div>
            <p className="text-sm text-muted-foreground mt-1">Until Q4 2025</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
