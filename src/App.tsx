import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./contexts/AuthContext";
import { ProtectedRoute } from "./components/auth/ProtectedRoute";
import { AdminLayout } from "./components/admin/AdminLayout";

// Public pages
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import LoginPage from "./pages/LoginPage";
import InvitePage from "./pages/InvitePage";


// Admin pages
import AdminDashboard from "./pages/admin/AdminDashboard";
import UserAccessPage from "./pages/admin/UserAccessPage";
import ContactsPage from "./pages/admin/ContactsPage";
import EmailCampaignsPage from "./pages/admin/EmailCampaignsPage";
import PageEditorPage from "./pages/admin/PageEditorPage";
import SettingsPage from "./pages/admin/SettingsPage";
import WebsiteManagementPage from "./pages/admin/WebsiteManagementPage";

// Portal pages
import InvestorPortalPage from "./pages/admin/portal/InvestorPortalPage";
import FinancialProjectionsPage from "./pages/admin/portal/FinancialProjectionsPage";
import ImpactMetricsPage from "./pages/admin/portal/ImpactMetricsPage";
import ReportsPage from "./pages/admin/portal/ReportsPage";
import DataRoomPage from "./pages/admin/portal/DataRoomPage";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
{/* Public routes */}
            <Route path="/" element={<Index />} />
            <Route path="/login" element={<LoginPage />} />
            
            <Route path="/invite/:token" element={<InvitePage />} />
            
            {/* Admin routes */}
            <Route
              path="/admin"
              element={
                <ProtectedRoute requireAdmin>
                  <AdminLayout />
                </ProtectedRoute>
              }
            >
              <Route index element={<AdminDashboard />} />
              <Route path="users" element={<UserAccessPage />} />
              <Route path="contacts" element={<ContactsPage />} />
              <Route path="emails" element={<EmailCampaignsPage />} />
              <Route path="pages" element={<PageEditorPage />} />
              <Route path="settings" element={<SettingsPage />} />
              <Route path="website" element={<WebsiteManagementPage />} />
              
              {/* Portal sections */}
              <Route path="portal/investor" element={<InvestorPortalPage />} />
              <Route path="portal/financial-projections" element={<FinancialProjectionsPage />} />
              <Route path="portal/impact-metrics" element={<ImpactMetricsPage />} />
              <Route path="portal/reports" element={<ReportsPage />} />
              <Route path="portal/data-room" element={<DataRoomPage />} />
            </Route>
            
            {/* Catch-all */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
