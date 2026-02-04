import { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { Save, Building2, Palette, Loader2 } from 'lucide-react';
import atrounLogo from '@/assets/atroun-logo.png';

interface CompanySettings {
  id: string;
  company_name: string;
  company_description: string | null;
  logo_url: string | null;
  primary_color: string | null;
  accent_color: string | null;
}

export default function SettingsPage() {
  const [settings, setSettings] = useState<CompanySettings | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      const { data, error } = await supabase
        .from('company_settings')
        .select('*')
        .maybeSingle();

      if (error) throw error;
      setSettings(data);
    } catch (error) {
      console.error('Error fetching settings:', error);
    } finally {
      setLoading(false);
    }
  };

  const saveSettings = async () => {
    if (!settings) return;
    
    setSaving(true);
    try {
      const { error } = await supabase
        .from('company_settings')
        .update({
          company_name: settings.company_name,
          company_description: settings.company_description,
          primary_color: settings.primary_color,
          accent_color: settings.accent_color,
        })
        .eq('id', settings.id);

      if (error) throw error;

      toast({
        title: 'Settings saved',
        description: 'Your company settings have been updated.',
      });
    } catch (error: any) {
      toast({
        title: 'Error',
        description: error.message,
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
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-serif font-semibold">Settings</h1>
          <p className="text-muted-foreground mt-1">
            Configure company information and branding
          </p>
        </div>
        <Button onClick={saveSettings} disabled={saving}>
          {saving ? (
            <Loader2 className="h-4 w-4 mr-2 animate-spin" />
          ) : (
            <Save className="h-4 w-4 mr-2" />
          )}
          Save Changes
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Company Information */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Building2 className="h-5 w-5" />
              Company Information
            </CardTitle>
            <CardDescription>
              Basic information about your company
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="company-name">Company Name</Label>
              <Input
                id="company-name"
                value={settings?.company_name || ''}
                onChange={(e) => setSettings(prev => prev ? { ...prev, company_name: e.target.value } : null)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="company-description">Description</Label>
              <Textarea
                id="company-description"
                rows={4}
                value={settings?.company_description || ''}
                onChange={(e) => setSettings(prev => prev ? { ...prev, company_description: e.target.value } : null)}
              />
            </div>
            <div className="space-y-2">
              <Label>Company Logo</Label>
              <div className="flex items-center gap-4 p-4 border rounded-lg">
                <img src={atrounLogo} alt="Company Logo" className="h-12 w-auto" />
                <div className="text-sm text-muted-foreground">
                  Logo is set via the application assets
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Branding */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Palette className="h-5 w-5" />
              Branding Colors
            </CardTitle>
            <CardDescription>
              Customize the color scheme of your portal
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="primary-color">Primary Color</Label>
              <div className="flex items-center gap-3">
                <Input
                  id="primary-color"
                  type="color"
                  className="w-16 h-10 p-1 cursor-pointer"
                  value={settings?.primary_color || '#1B5E20'}
                  onChange={(e) => setSettings(prev => prev ? { ...prev, primary_color: e.target.value } : null)}
                />
                <Input
                  value={settings?.primary_color || '#1B5E20'}
                  onChange={(e) => setSettings(prev => prev ? { ...prev, primary_color: e.target.value } : null)}
                  className="flex-1"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="accent-color">Accent Color</Label>
              <div className="flex items-center gap-3">
                <Input
                  id="accent-color"
                  type="color"
                  className="w-16 h-10 p-1 cursor-pointer"
                  value={settings?.accent_color || '#D4A574'}
                  onChange={(e) => setSettings(prev => prev ? { ...prev, accent_color: e.target.value } : null)}
                />
                <Input
                  value={settings?.accent_color || '#D4A574'}
                  onChange={(e) => setSettings(prev => prev ? { ...prev, accent_color: e.target.value } : null)}
                  className="flex-1"
                />
              </div>
            </div>

            <div className="pt-4">
              <Label className="text-muted-foreground text-sm">Preview</Label>
              <div className="flex gap-4 mt-2">
                <div
                  className="w-24 h-24 rounded-lg flex items-center justify-center text-white text-sm font-medium"
                  style={{ backgroundColor: settings?.primary_color || '#1B5E20' }}
                >
                  Primary
                </div>
                <div
                  className="w-24 h-24 rounded-lg flex items-center justify-center text-white text-sm font-medium"
                  style={{ backgroundColor: settings?.accent_color || '#D4A574' }}
                >
                  Accent
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
