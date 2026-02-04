import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { FolderLock, Folder, FileText, Download, Plus, Lock, Users } from 'lucide-react';

export default function DataRoomPage() {
  const folders = [
    {
      name: 'Legal Documents',
      files: 12,
      lastUpdated: '2 days ago',
      restricted: true,
    },
    {
      name: 'Financial Statements',
      files: 8,
      lastUpdated: '1 week ago',
      restricted: true,
    },
    {
      name: 'Technical Documentation',
      files: 15,
      lastUpdated: '3 days ago',
      restricted: false,
    },
    {
      name: 'Pitch Materials',
      files: 6,
      lastUpdated: '2 weeks ago',
      restricted: false,
    },
    {
      name: 'Cap Table & Agreements',
      files: 4,
      lastUpdated: '1 month ago',
      restricted: true,
    },
  ];

  const recentFiles = [
    { name: 'Term Sheet - Series A.pdf', folder: 'Legal Documents', date: 'Jan 15, 2025' },
    { name: 'Q4 2024 Financials.xlsx', folder: 'Financial Statements', date: 'Jan 10, 2025' },
    { name: 'Patent Filing - Biochar Process.pdf', folder: 'Technical Documentation', date: 'Jan 8, 2025' },
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-serif font-semibold">Data Room</h1>
          <p className="text-muted-foreground mt-1">
            Secure document repository for due diligence
          </p>
        </div>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Upload Files
        </Button>
      </div>

      {/* Access Notice */}
      <Card className="border-primary/30 bg-primary/5">
        <CardContent className="flex items-center gap-4 py-4">
          <div className="p-2 rounded-lg bg-primary/10">
            <Lock className="h-5 w-5 text-primary" />
          </div>
          <div className="flex-1">
            <h4 className="font-medium">Secure Access</h4>
            <p className="text-sm text-muted-foreground">
              All files are encrypted and access is logged for security compliance.
            </p>
          </div>
          <Button variant="outline" size="sm">
            <Users className="h-4 w-4 mr-2" />
            Manage Access
          </Button>
        </CardContent>
      </Card>

      {/* Folders */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FolderLock className="h-5 w-5" />
            Document Folders
          </CardTitle>
          <CardDescription>
            Organized document storage for investor due diligence
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {folders.map((folder) => (
              <div
                key={folder.name}
                className="p-4 rounded-lg border hover:shadow-md transition-all cursor-pointer group"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="p-2 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                    <Folder className="h-5 w-5 text-primary" />
                  </div>
                  {folder.restricted && (
                    <Badge variant="outline" className="gap-1">
                      <Lock className="h-3 w-3" />
                      Restricted
                    </Badge>
                  )}
                </div>
                <h4 className="font-medium">{folder.name}</h4>
                <p className="text-sm text-muted-foreground mt-1">
                  {folder.files} files · Updated {folder.lastUpdated}
                </p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Recent Files */}
      <Card>
        <CardHeader>
          <CardTitle>Recently Added</CardTitle>
          <CardDescription>Latest documents uploaded to the data room</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {recentFiles.map((file, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-3 rounded-lg border hover:bg-muted/50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <FileText className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="font-medium">{file.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {file.folder} · {file.date}
                    </p>
                  </div>
                </div>
                <Button variant="ghost" size="sm">
                  <Download className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
