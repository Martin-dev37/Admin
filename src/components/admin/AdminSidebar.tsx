import { Link, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@/components/ui/sidebar';
import {
  LayoutDashboard,
  TrendingUp,
  BarChart3,
  Leaf,
  FileText,
  FolderLock,
  Settings,
  Users,
  Mail,
  MessageSquare,
  PanelLeft,
  LogOut,
  Globe,
} from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import atrounLogo from '@/assets/atroun-logo.png';

const portalItems = [
  { title: 'Overview', href: '/admin', icon: LayoutDashboard },
  { title: 'Investor Portal', href: '/admin/portal/investor', icon: TrendingUp },
  { title: 'Financial Projections', href: '/admin/portal/financial-projections', icon: BarChart3 },
  { title: 'Impact Metrics', href: '/admin/portal/impact-metrics', icon: Leaf },
  { title: 'Reports', href: '/admin/portal/reports', icon: FileText },
  { title: 'Data Room', href: '/admin/portal/data-room', icon: FolderLock },
];

const managementItems = [
  { title: 'Page Editor', href: '/admin/pages', icon: PanelLeft },
  { title: 'User Access', href: '/admin/users', icon: Users },
  { title: 'Contacts', href: '/admin/contacts', icon: MessageSquare },
  { title: 'Email Campaigns', href: '/admin/emails', icon: Mail },
  { title: 'Website', href: '/admin/website', icon: Globe },
  { title: 'Settings', href: '/admin/settings', icon: Settings },
];

export function AdminSidebar() {
  const location = useLocation();
  const { signOut } = useAuth();

  return (
    <Sidebar className="border-r-0">
      <SidebarHeader className="border-b border-sidebar-border p-4">
        <Link to="/admin" className="flex items-center gap-3">
          <img src={atrounLogo} alt="ATROUN" className="h-10 w-auto" />
        </Link>
      </SidebarHeader>
      
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="text-sidebar-foreground/60 uppercase text-xs tracking-wider">
            Portal Sections
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {portalItems.map((item) => (
                <SidebarMenuItem key={item.href}>
                  <SidebarMenuButton
                    asChild
                    isActive={location.pathname === item.href}
                    className={cn(
                      "transition-all duration-200",
                      location.pathname === item.href && "bg-sidebar-primary text-sidebar-primary-foreground"
                    )}
                  >
                    <Link to={item.href}>
                      <item.icon className="h-4 w-4" />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel className="text-sidebar-foreground/60 uppercase text-xs tracking-wider">
            Management
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {managementItems.map((item) => (
                <SidebarMenuItem key={item.href}>
                  <SidebarMenuButton
                    asChild
                    isActive={location.pathname === item.href}
                    className={cn(
                      "transition-all duration-200",
                      location.pathname === item.href && "bg-sidebar-primary text-sidebar-primary-foreground"
                    )}
                  >
                    <Link to={item.href}>
                      <item.icon className="h-4 w-4" />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="border-t border-sidebar-border p-4">
        <Button
          variant="ghost"
          className="w-full justify-start text-sidebar-foreground hover:bg-sidebar-accent"
          onClick={signOut}
        >
          <LogOut className="h-4 w-4 mr-2" />
          Sign Out
        </Button>
      </SidebarFooter>
    </Sidebar>
  );
}
