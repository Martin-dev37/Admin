import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Globe, ExternalLink, Eye, Settings } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function WebsiteManagementPage() {
  const pages = [
    { title: 'Home', path: '/', status: 'Live' },
    { title: 'About', path: '/about', status: 'Live' },
    { title: 'What We Do', path: '/what-we-do', status: 'Live' },
    { title: 'Technology', path: '/technology', status: 'Live' },
    { title: 'Markets', path: '/markets', status: 'Live' },
    { title: 'Sustainability', path: '/sustainability', status: 'Live' },
    { title: 'Investors', path: '/investors', status: 'Live' },
    { title: 'Contact', path: '/contact', status: 'Live' },
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-serif font-semibold">Website Management</h1>
          <p className="text-muted-foreground mt-1">
            Manage your public-facing website content
          </p>
        </div>
        <Button asChild>
          <a href="/" target="_blank" rel="noopener noreferrer">
            <ExternalLink className="h-4 w-4 mr-2" />
            View Website
          </a>
        </Button>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Published Pages
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{pages.length}</div>
            <p className="text-sm text-muted-foreground">Active on website</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Website Status
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Badge className="bg-success gap-1">
              <Globe className="h-3 w-3" />
              Live
            </Badge>
            <p className="text-sm text-muted-foreground mt-1">All systems operational</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              SEO Score
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-success">92/100</div>
            <p className="text-sm text-muted-foreground">Optimized for search</p>
          </CardContent>
        </Card>
      </div>

      {/* Website Pages */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Globe className="h-5 w-5" />
            Website Pages
          </CardTitle>
          <CardDescription>
            Manage content for your public website pages
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {pages.map((page) => (
              <div
                key={page.path}
                className="flex items-center justify-between p-4 rounded-lg border hover:bg-muted/50 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="font-medium">{page.title}</div>
                  <span className="text-sm text-muted-foreground">{page.path}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Badge className="bg-success">{page.status}</Badge>
                  <Button variant="ghost" size="sm" asChild>
                    <a href={page.path} target="_blank" rel="noopener noreferrer">
                      <Eye className="h-4 w-4" />
                    </a>
                  </Button>
                  <Button variant="ghost" size="sm" asChild>
                    <Link to="/admin/pages">
                      <Settings className="h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* SEO Info */}
      <Card>
        <CardHeader>
          <CardTitle>SEO & Meta Tags</CardTitle>
          <CardDescription>
            Search engine optimization settings for your website
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="p-4 rounded-lg bg-muted">
            <h4 className="font-medium mb-2">Default Meta Tags</h4>
            <div className="space-y-2 text-sm">
              <p><strong>Title:</strong> ATROUN Bio-Dynamics | Circular Biorefinery Platform</p>
              <p><strong>Description:</strong> East Africa's first circular biorefinery platform — transforming agricultural waste into high-value bio-ingredients.</p>
              <p><strong>Keywords:</strong> biorefinery, agricultural waste, bio-ingredients, Uganda, sustainability</p>
            </div>
          </div>
          <Button variant="outline" asChild>
            <Link to="/admin/settings">
              <Settings className="h-4 w-4 mr-2" />
              Manage SEO Settings
            </Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
