import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { TrendingUp, DollarSign, Users, Calendar, ArrowUpRight, ArrowDownRight, FileText } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function InvestorPortalPage() {
  const stats = [
    { label: 'Total Raised', value: '$2.5M', change: '+12%', positive: true, icon: DollarSign },
    { label: 'Investor Count', value: '24', change: '+3', positive: true, icon: Users },
    { label: 'Next Milestone', value: 'Q2 2025', change: 'Series A', positive: true, icon: Calendar },
    { label: 'Portfolio Value', value: '$4.2M', change: '+28%', positive: true, icon: TrendingUp },
  ];

  const recentActivity = [
    { type: 'Document', title: 'Q4 Financial Report uploaded', time: '2 hours ago' },
    { type: 'Update', title: 'Monthly investor update sent', time: '3 days ago' },
    { type: 'Milestone', title: 'Production milestone achieved', time: '1 week ago' },
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-serif font-semibold">Investor Portal</h1>
          <p className="text-muted-foreground mt-1">
            Overview of investment metrics and investor relations
          </p>
        </div>
        <Badge className="gap-1 bg-primary">
          <TrendingUp className="h-3 w-3" />
          Active
        </Badge>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.label}
              </CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs flex items-center gap-1 mt-1">
                {stat.positive ? (
                  <ArrowUpRight className="h-3 w-3 text-success" />
                ) : (
                  <ArrowDownRight className="h-3 w-3 text-destructive" />
                )}
                <span className={stat.positive ? 'text-success' : 'text-destructive'}>
                  {stat.change}
                </span>
                <span className="text-muted-foreground ml-1">from last quarter</span>
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>Latest updates and actions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivity.map((activity, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div className="p-2 rounded-lg bg-primary/10">
                    <FileText className="h-4 w-4 text-primary" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium">{activity.title}</p>
                    <p className="text-sm text-muted-foreground">{activity.time}</p>
                  </div>
                  <Badge variant="outline">{activity.type}</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick Links */}
        <Card>
          <CardHeader>
            <CardTitle>Portal Sections</CardTitle>
            <CardDescription>Access different areas of the investor portal</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button variant="outline" className="w-full justify-between" asChild>
              <Link to="/admin/portal/financial-projections">
                Financial Projections
                <TrendingUp className="h-4 w-4" />
              </Link>
            </Button>
            <Button variant="outline" className="w-full justify-between" asChild>
              <Link to="/admin/portal/impact-metrics">
                Impact Metrics
                <TrendingUp className="h-4 w-4" />
              </Link>
            </Button>
            <Button variant="outline" className="w-full justify-between" asChild>
              <Link to="/admin/portal/reports">
                Reports
                <FileText className="h-4 w-4" />
              </Link>
            </Button>
            <Button variant="outline" className="w-full justify-between" asChild>
              <Link to="/admin/portal/data-room">
                Data Room
                <FileText className="h-4 w-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
