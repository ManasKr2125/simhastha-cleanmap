import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useLanguage } from "@/contexts/LanguageContext";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { 
  QrCode, 
  MessageSquareWarning,
  LogOut,
  User,
  BarChart3,
  Users,
  Building2
} from "lucide-react";

interface NavigationProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  userType: "volunteer" | "staff" | "admin";
  onLogout: () => void;
}

export function Navigation({ activeTab, onTabChange, userType, onLogout }: NavigationProps) {
  const { t } = useLanguage();

  const navItems = userType === "staff" 
    ? [
        { id: "qr-audit", label: t('nav.qrAudit'), icon: QrCode },
        { id: "reports", label: t('nav.reportIssue'), icon: MessageSquareWarning },
      ]
    : userType === "admin"
    ? [
        { id: "dashboard", label: t('nav.dashboard'), icon: BarChart3 },
        { id: "volunteer-reports", label: t('nav.volunteerReports'), icon: MessageSquareWarning },
        { id: "staff-audits", label: t('nav.staffAudits'), icon: User },
        { id: "staff-management", label: t('nav.staffManagement'), icon: Users },
        { id: "toilet-management", label: t('nav.facilityRegistry'), icon: Building2 },
      ]
    : [
        { id: "scanner", label: t('nav.scanner'), icon: QrCode },
        { id: "reports", label: t('nav.reportIssue'), icon: MessageSquareWarning },
      ];

  return (
    <>

      {/* Mobile Bottom Navigation */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-card/95 backdrop-blur-sm border-t border-border z-40 safe-area-pb">
        <div className="flex justify-around py-2 px-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <Button
                key={item.id}
                variant="ghost"
                className={`flex-1 ${
                  activeTab === item.id ? "text-primary bg-primary/10" : "text-muted-foreground"
                }`}
                style={{ 
                  display: 'flex', 
                  flexDirection: 'column', 
                  alignItems: 'center', 
                  justifyContent: 'center', 
                  gap: '4px', 
                  minHeight: '60px', 
                  padding: '8px 4px',
                  minWidth: '0'
                }}
                onClick={() => onTabChange(item.id)}
              >
                <Icon size={20} style={{ flexShrink: 0 }} />
                <span style={{ fontSize: '10px', lineHeight: '1.2', textAlign: 'center' }}>
                  {item.label.split(' ')[0]}
                </span>
              </Button>
            );
          })}
          {/* Logout button for mobile */}
          <Button
            variant="ghost"
            className="flex-1 text-muted-foreground"
            style={{ 
              display: 'flex', 
              flexDirection: 'column', 
              alignItems: 'center', 
              justifyContent: 'center', 
              gap: '4px', 
              minHeight: '60px', 
              padding: '8px 4px',
              minWidth: '0'
            }}
            onClick={onLogout}
          >
            <LogOut size={20} style={{ flexShrink: 0 }} />
            <span style={{ fontSize: '10px', lineHeight: '1.2', textAlign: 'center' }}>
              Logout
            </span>
          </Button>
        </div>
      </nav>

      {/* Desktop Sidebar Navigation */}
      <nav className="hidden lg:block fixed left-0 top-0 h-full w-64 bg-card border-r border-border">
        <div className="p-6">
          <h1 className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">
            {t('app.title')}
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            {t('app.subtitle')}
          </p>
          
          <div className="mt-4 space-y-3">
            <div className="flex items-center justify-between">
              <Badge variant="outline" className="text-xs">
                <User className="h-3 w-3 mr-1" />
                {userType === "staff" ? "Staff Member" : 
                 userType === "admin" ? "Administrator" : "Volunteer"}
              </Badge>
              <Button
                variant="ghost"
                size="sm"
                onClick={onLogout}
                className="h-8 px-2"
              >
                <LogOut className="h-4 w-4" />
              </Button>
            </div>
            <LanguageSwitcher variant="select" />
          </div>
        </div>

        <div className="px-4 space-y-2">{navItems.map((item) => {
            const Icon = item.icon;
            return (
              <Button
                key={item.id}
                variant={activeTab === item.id ? "default" : "ghost"}
                className={`w-full justify-start transition-smooth ${
                  activeTab === item.id ? "bg-gradient-primary text-primary-foreground shadow-elegant" : ""
                }`}
                onClick={() => onTabChange(item.id)}
              >
                <Icon size={18} className="mr-3" />
                {item.label}
              </Button>
            );
          })}
        </div>
      </nav>

    </>
  );
}