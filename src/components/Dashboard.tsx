import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { StatusBadge } from "@/components/ui/status-badge";
import { Progress } from "@/components/ui/progress";
import { useAudit } from "@/contexts/AuditContext";
import { useStaff } from "@/contexts/StaffContext";
import { useLanguage } from "@/contexts/LanguageContext";
import { 
  MapPin, 
  AlertTriangle, 
  CheckCircle, 
  Clock,
  Users,
  User,
  Building,
  Trash2,
  Droplets,
  MessageSquareWarning
} from "lucide-react";
import heroImage from "@/assets/hero-dashboard.jpg";

const facilityData = [
  { id: "T001", location: "Central Park - Block A", status: "clean", lastAudit: "2 hours ago", staffAssigned: "Raj Kumar" },
  { id: "T002", location: "Market Square", status: "needs-attention", lastAudit: "6 hours ago", staffAssigned: "Sunita Patel" },
  { id: "T003", location: "Bus Station", status: "overdue", lastAudit: "10 hours ago", staffAssigned: "Raj Kumar" },
  { id: "T004", location: "Railway Platform", status: "critical", lastAudit: "14 hours ago", staffAssigned: "Sunita Patel" },
];

export function Dashboard() {
  const { auditReports, getRecentAudits } = useAudit();
  const { getActiveStaff } = useStaff();
  const { t } = useLanguage();
  const recentAudits = getRecentAudits(5);
  
  // Calculate comprehensive dashboard stats
  const totalAudits = auditReports.length;
  const completedAudits = auditReports.filter(audit => audit.status === 'completed').length;
  const issuesFound = auditReports.filter(audit => audit.status === 'issues-found').length;
  const activeStaff = new Set(auditReports.map(audit => audit.staffName)).size;
  
  // Calculate today's stats
  const today = new Date().toDateString();
  const todayAudits = auditReports.filter(audit => new Date(audit.timestamp).toDateString() === today);
  const todayCompleted = todayAudits.filter(audit => audit.status === 'completed').length;
  
  // Calculate staff performance
  const staffPerformance = Array.from(new Set(auditReports.map(audit => audit.staffName))).map(staffName => {
    const staffAudits = auditReports.filter(audit => audit.staffName === staffName);
    return {
      name: staffName,
      total: staffAudits.length,
      completed: staffAudits.filter(audit => audit.status === 'completed').length,
      issues: staffAudits.filter(audit => audit.status === 'issues-found').length
    };
  });
  
  // Calculate facility coverage
  const totalFacilities = facilityData.length;
  const auditedFacilities = new Set(auditReports.map(audit => audit.facilityId)).size;
  const coveragePercentage = Math.round((auditedFacilities / totalFacilities) * 100);

  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) {
      const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60));
      return `${diffInMinutes} mins ago`;
    } else if (diffInHours < 24) {
      return `${diffInHours} hours ago`;
    } else {
      return date.toLocaleDateString();
    }
  };

  return (
    <div className="space-y-6">
      {/* Admin Header */}
      <div className="relative overflow-hidden rounded-lg bg-gradient-hero shadow-elegant">
        <div className="absolute inset-0 bg-black/20" />
        <img 
          src={heroImage}
          alt="Admin Dashboard"
          className="absolute inset-0 w-full h-full object-cover mix-blend-overlay"
        />
        <div className="relative p-4 sm:p-6 lg:p-8 text-white">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-1 sm:mb-2">{t('dashboard.title')}</h1>
          <p className="text-sm sm:text-lg lg:text-xl opacity-90">{t('dashboard.subtitle')}</p>
          <div className="flex items-center gap-4 mt-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-sm">Live System</span>
            </div>
            <div className="text-sm">
              Today: {todayCompleted} audits completed
            </div>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
        <Card className="bg-gradient-clean text-white shadow-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 p-3 sm:p-4 lg:p-6">
            <CardTitle className="text-xs sm:text-sm font-medium">{t('dashboard.completedAudits')}</CardTitle>
            <CheckCircle className="h-3 w-3 sm:h-4 sm:w-4" />
          </CardHeader>
          <CardContent className="p-3 sm:p-4 lg:p-6 pt-0">
            <div className="text-lg sm:text-xl lg:text-2xl font-bold">{completedAudits}</div>
            <p className="text-[10px] sm:text-xs opacity-80">Total completed</p>
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 p-3 sm:p-4 lg:p-6">
            <CardTitle className="text-xs sm:text-sm font-medium">{t('dashboard.issuesFound')}</CardTitle>
            <AlertTriangle className="h-3 w-3 sm:h-4 sm:w-4 text-destructive" />
          </CardHeader>
          <CardContent className="p-3 sm:p-4 lg:p-6 pt-0">
            <div className="text-lg sm:text-xl lg:text-2xl font-bold text-destructive">{issuesFound}</div>
            <p className="text-[10px] sm:text-xs text-muted-foreground">Require attention</p>
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 p-3 sm:p-4 lg:p-6">
            <CardTitle className="text-xs sm:text-sm font-medium">{t('dashboard.totalAudits')}</CardTitle>
            <Building className="h-3 w-3 sm:h-4 sm:w-4 text-primary" />
          </CardHeader>
          <CardContent className="p-3 sm:p-4 lg:p-6 pt-0">
            <div className="text-lg sm:text-xl lg:text-2xl font-bold">{totalAudits}</div>
            <p className="text-[10px] sm:text-xs text-muted-foreground">All time</p>
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 p-3 sm:p-4 lg:p-6">
            <CardTitle className="text-xs sm:text-sm font-medium">Facility Coverage</CardTitle>
            <Building className="h-3 w-3 sm:h-4 sm:w-4 text-primary" />
          </CardHeader>
          <CardContent className="p-3 sm:p-4 lg:p-6 pt-0">
            <div className="text-lg sm:text-xl lg:text-2xl font-bold">{coveragePercentage}%</div>
            <p className="text-[10px] sm:text-xs text-muted-foreground">{auditedFacilities}/{totalFacilities} facilities</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Staff Performance */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              {t('dashboard.staffPerformanceOverview')}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {staffPerformance.map((staff, index) => (
                <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <User className="h-4 w-4 text-muted-foreground" />
                      <span className="font-medium">{staff.name}</span>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {staff.total} audits • {staff.completed} completed • {staff.issues} issues found
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Badge className="bg-success text-success-foreground text-xs">
                      {Math.round((staff.completed / staff.total) * 100)}%
                    </Badge>
                  </div>
                </div>
              ))}
              {staffPerformance.length === 0 && (
                <div className="text-center py-4 text-muted-foreground">
                  <Users className="h-8 w-8 mx-auto mb-2 opacity-50" />
                  <p>No staff performance data available</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Facility Status */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Building className="h-5 w-5" />
              Facility Audit Status
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {facilityData.map((facility) => (
                <div key={facility.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <MapPin className="h-4 w-4 text-muted-foreground" />
                      <span className="font-medium">{facility.location}</span>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      Last audit: {facility.lastAudit} • Staff: {facility.staffAssigned}
                    </div>
                  </div>
                  <StatusBadge status={facility.status as "clean" | "needs-attention" | "overdue" | "critical"}>
                    {facility.status.replace("-", " ").toUpperCase()}
                  </StatusBadge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Audit Activity */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="h-5 w-5" />
            {t('dashboard.recentAuditActivity')}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentAudits.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                <Clock className="h-12 w-12 mx-auto mb-2 opacity-50" />
                <p>No recent audit activity</p>
              </div>
            ) : (
              recentAudits.map((audit) => (
                <div key={audit.id} className="flex items-start gap-3 p-4 rounded-lg border bg-card/50">
                  <div className={`p-2 rounded-full ${
                    audit.status === 'completed' ? 'bg-success/10' : 'bg-destructive/10'
                  }`}>
                    {audit.status === 'completed' ? (
                      <CheckCircle className="h-4 w-4 text-success" />
                    ) : (
                      <AlertTriangle className="h-4 w-4 text-destructive" />
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <div className="font-medium">{audit.facilityLocation}</div>
                      <Badge variant="outline" className="text-xs">
                        {audit.cleaningType}
                      </Badge>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      Audited by {audit.staffName} • {formatTime(audit.timestamp)}
                    </div>
                    {audit.issues && (
                      <div className="text-xs text-destructive mt-2 p-2 bg-destructive/5 rounded">
                        Issues found: {audit.issues}
                      </div>
                    )}
                    {audit.notes && (
                      <div className="text-xs text-muted-foreground mt-1">
                        Notes: {audit.notes}
                      </div>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>

      {/* System Performance Metrics */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle>{t('dashboard.systemPerformanceMetrics')}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex justify-between text-sm">
              <span>Audit Completion Rate</span>
              <span className="font-medium">{Math.round((completedAudits / totalAudits) * 100) || 0}%</span>
            </div>
            <Progress value={Math.round((completedAudits / totalAudits) * 100) || 0} className="h-3" />
            <div className="grid grid-cols-3 gap-4 text-sm">
              <div>
                <div className="text-muted-foreground">Facility Coverage</div>
                <div className="font-medium">{coveragePercentage}%</div>
              </div>
              <div>
                <div className="text-muted-foreground">Issues Identified</div>
                <div className="font-medium">{issuesFound}</div>
              </div>
              <div>
                <div className="text-muted-foreground">Active Staff</div>
                <div className="font-medium">{activeStaff}</div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}