import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { FileText, Download, Calendar, Eye, Plus } from 'lucide-react';

export default function ReportsPage() {
  const reports = [
    {
      title: 'Q4 2024 Investor Update',
      type: 'Quarterly Update',
      date: 'January 2025',
      status: 'Published',
    },
    {
      title: 'Q3 2024 Financial Report',
      type: 'Financial Report',
      date: 'October 2024',
      status: 'Published',
    },
    {
      title: '2024 Impact Report',
      type: 'Impact Report',
      date: 'December 2024',
      status: 'Published',
    },
    {
      title: 'Q2 2024 Investor Update',
      type: 'Quarterly Update',
      date: 'July 2024',
      status: 'Published',
    },
    {
      title: 'Seed Round Pitch Deck',
      type: 'Pitch Deck',
      date: 'March 2024',
      status: 'Published',
    },
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-serif font-semibold">Reports</h1>
          <p className="text-muted-foreground mt-1">
            Quarterly and annual reports for investors
          </p>
        </div>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Upload Report
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            All Reports
          </CardTitle>
          <CardDescription>
            Download and manage investor reports
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {reports.map((report, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-4 rounded-lg border hover:bg-muted/50 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="p-2 rounded-lg bg-primary/10">
                    <FileText className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-medium">{report.title}</h4>
                    <div className="flex items-center gap-2 mt-1 text-sm text-muted-foreground">
                      <Badge variant="outline">{report.type}</Badge>
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {report.date}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge className="bg-success">{report.status}</Badge>
                  <Button variant="ghost" size="sm">
                    <Eye className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Download className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Report Types */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Quarterly Updates</CardTitle>
            <CardDescription>Regular investor communications</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">8</p>
            <p className="text-sm text-muted-foreground">Reports published</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Financial Reports</CardTitle>
            <CardDescription>Detailed financial statements</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">4</p>
            <p className="text-sm text-muted-foreground">Reports published</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Impact Reports</CardTitle>
            <CardDescription>ESG and impact assessments</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">2</p>
            <p className="text-sm text-muted-foreground">Reports published</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
