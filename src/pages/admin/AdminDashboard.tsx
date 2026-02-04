import { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import {
  TrendingUp,
  BarChart3,
  Leaf,
  FileText,
  FolderLock,
  Users,
  Mail,
  MessageSquare,
  ArrowRight,
  Save,
  Loader2,
} from 'lucide-react';
import { Link } from 'react-router-dom';

interface PortalSection {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  icon: string | null;
  is_enabled: boolean;
  sort_order: number;
}

interface Stats {
  contacts: number;
  invites: number;
  campaigns: number;
}

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  TrendingUp,
  BarChart3,
  Leaf,
  FileText,
  FolderLock,
};

export default function AdminDashboard() {
  const [sections, setSections] = useState<PortalSection[]>([]);
  const [stats, setStats] = useState<Stats>({ contacts: 0, invites: 0, campaigns: 0 });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [sectionsRes, contactsRes, invitesRes, campaignsRes] = await Promise.all([
        supabase.from('portal_sections').select('*').order('sort_order'),
        supabase.from('contacts').select('id', { count: 'exact', head: true }),
        supabase.from('invites').select('id', { count: 'exact', head: true }).is('accepted_at', null),
        supabase.from('email_campaigns').select('id', { count: 'exact', head: true }),
      ]);

      if (sectionsRes.data) {
        setSections(sectionsRes.data);
      }

      setStats({
        contacts: contactsRes.count || 0,
        invites: invitesRes.count || 0,
        campaigns: campaignsRes.count || 0,
      });
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const toggleSection = (id: string) => {
    setSections(prev =>
      prev.map(s => (s.id === id ? { ...s, is_enabled: !s.is_enabled } : s))
    );
  };

  const saveChanges = async () => {
    setSaving(true);
    try {
      for (const section of sections) {
        await supabase
          .from('portal_sections')
          .update({ is_enabled: section.is_enabled })
          .eq('id', section.id);
      }
      toast({
        title: 'Changes saved',
        description: 'Portal section visibility has been updated.',
      });
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to save changes.',
        variant: 'destructive',
      });
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-serif font-semibold text-foreground">Admin Portal</h1>
          <p className="text-muted-foreground mt-1">
            Manage portal content, metrics, user access, and settings.
          </p>
        </div>
        <Button onClick={saveChanges} disabled={saving}>
          {saving ? (
            <Loader2 className="h-4 w-4 mr-2 animate-spin" />
          ) : (
            <Save className="h-4 w-4 mr-2" />
          )}
          Save All Changes
        </Button>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">New Contacts</CardTitle>
            <MessageSquare className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.contacts}</div>
            <Link to="/admin/contacts" className="text-xs text-primary flex items-center gap-1 mt-1">
              View all <ArrowRight className="h-3 w-3" />
            </Link>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Pending Invites</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.invites}</div>
            <Link to="/admin/users" className="text-xs text-primary flex items-center gap-1 mt-1">
              Manage users <ArrowRight className="h-3 w-3" />
            </Link>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Email Campaigns</CardTitle>
            <Mail className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.campaigns}</div>
            <Link to="/admin/emails" className="text-xs text-primary flex items-center gap-1 mt-1">
              Create campaign <ArrowRight className="h-3 w-3" />
            </Link>
          </CardContent>
        </Card>
      </div>

      {/* Portal Sections */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            Portal Sections
          </CardTitle>
          <CardDescription>
            Enable or disable sections of the investor portal
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {sections.map((section) => {
              const Icon = iconMap[section.icon || 'FileText'] || FileText;
              return (
                <div
                  key={section.id}
                  className="flex items-center justify-between p-4 rounded-lg border bg-card hover:bg-muted/50 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className="p-2 rounded-lg bg-primary/10">
                      <Icon className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <div className="font-medium">{section.name}</div>
                      <div className="text-sm text-muted-foreground">
                        {section.is_enabled ? 'Visible to investors' : 'Hidden from investors'}
                      </div>
                    </div>
                  </div>
                  <Switch
                    checked={section.is_enabled}
                    onCheckedChange={() => toggleSection(section.id)}
                  />
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <CardTitle className="text-lg">Page Editor</CardTitle>
            <CardDescription>
              Create and edit pages with the visual content editor
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild variant="outline" className="w-full">
              <Link to="/admin/pages">
                Open Editor <ArrowRight className="h-4 w-4 ml-2" />
              </Link>
            </Button>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <CardTitle className="text-lg">User Access Control</CardTitle>
            <CardDescription>
              Invite stakeholders and manage permissions
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild variant="outline" className="w-full">
              <Link to="/admin/users">
                Manage Users <ArrowRight className="h-4 w-4 ml-2" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
