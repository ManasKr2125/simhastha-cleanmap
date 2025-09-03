import { useState } from "react";
import { Login } from "@/components/Login";
import { Navigation } from "@/components/Navigation";
import { Dashboard } from "@/components/Dashboard";
import { QRAudit } from "@/components/QRaudit";
import { Reports } from "@/components/Reports";
import { Scanner } from "@/components/Scanner";
import { StaffAuditReports } from "@/components/StaffAuditReports";
import { StaffManagement } from "@/components/StaffManagement";
import { ToiletManagement } from "@/components/ToiletManagement";
import { ReportDetailPage } from "@/components/ReportDetailPage";

const Index = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userType, setUserType] = useState<"volunteer" | "staff" | "admin">("volunteer");
  const [loggedInUser, setLoggedInUser] = useState<{ username: string; name: string } | null>(null);
  const [activeTab, setActiveTab] = useState("scanner");
  const [selectedReport, setSelectedReport] = useState<any>(null);
  const [showReportDetail, setShowReportDetail] = useState(false);

  const handleLogin = (type: "volunteer" | "staff" | "admin", userDetails?: { username: string; name: string }) => {
    setUserType(type);
    setLoggedInUser(userDetails || null);
    setIsLoggedIn(true);
    // Set default tab based on user type
    if (type === "staff") {
      setActiveTab("qr-audit");
    } else if (type === "admin") {
      setActiveTab("dashboard");
    } else {
      setActiveTab("scanner");
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setLoggedInUser(null);
    setActiveTab("scanner");
    setSelectedReport(null);
    setShowReportDetail(false);
  };

  const handleViewReportDetail = (report: any) => {
    setSelectedReport(report);
    setShowReportDetail(true);
  };

  const handleBackToReports = () => {
    setSelectedReport(null);
    setShowReportDetail(false);
  };

  const handleCompleteReport = (reportId: string) => {
    // Handle report completion logic here
    console.log('Completing report:', reportId);
    // You can add the actual completion logic here
  };

  if (!isLoggedIn) {
    return <Login onLogin={handleLogin} />;
  }

  const renderContent = () => {
    // Show report detail page if a report is selected
    if (showReportDetail && selectedReport) {
      return (
        <ReportDetailPage 
          report={selectedReport}
          onBack={handleBackToReports}
          onCompleteReport={handleCompleteReport}
        />
      );
    }

    switch (activeTab) {
      case "qr-audit":
        return userType === "staff" ? <QRAudit loggedInUser={loggedInUser} /> : <Scanner onScanComplete={() => setActiveTab("reports")} />;
      case "scanner":
        return <Scanner onScanComplete={() => setActiveTab("reports")} />;
      case "reports":
        return <Reports userType={userType} onViewReportDetail={handleViewReportDetail} />;
      case "dashboard":
        return userType === "admin" ? <Dashboard /> : <Reports userType={userType} onViewReportDetail={handleViewReportDetail} />;
      case "volunteer-reports":
        return userType === "admin" ? <Reports userType={userType} onViewReportDetail={handleViewReportDetail} /> : <Reports userType={userType} onViewReportDetail={handleViewReportDetail} />;
      case "staff-audits":
        return userType === "admin" ? <StaffAuditReports /> : <Reports userType={userType} onViewReportDetail={handleViewReportDetail} />;
      case "staff-management":
        return userType === "admin" ? <StaffManagement /> : <Reports userType={userType} onViewReportDetail={handleViewReportDetail} />;
      case "toilet-management":
        return userType === "admin" ? <ToiletManagement /> : <Reports userType={userType} onViewReportDetail={handleViewReportDetail} />;
      default:
        if (userType === "volunteer") {
          return <Scanner onScanComplete={() => setActiveTab("reports")} />;
        } else if (userType === "admin") {
          return <Dashboard />;
        } else {
          return <Reports userType={userType} onViewReportDetail={handleViewReportDetail} />;
        }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-subtle pb-16 sm:pb-20 lg:pb-0">
      <Navigation 
        activeTab={activeTab} 
        onTabChange={setActiveTab}
        userType={userType}
        onLogout={handleLogout}
      />
      <main className="lg:ml-64 p-3 sm:p-4 lg:p-6">
        {renderContent()}
      </main>
    </div>
  );
};

export default Index;
