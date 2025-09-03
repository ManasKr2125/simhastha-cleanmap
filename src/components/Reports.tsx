import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useVolunteerReports } from "@/contexts/VolunteerReportsContext";
import { useAudit } from "@/contexts/AuditContext";
import { useStaff } from "@/contexts/StaffContext";
import { useLanguage } from "@/contexts/LanguageContext";
import { PhotoCapture } from "@/components/PhotoCapture";
import { Scanner } from "@/components/Scanner";
import { toast } from "sonner";
import { 
  MessageSquareWarning, 
  Camera, 
  MapPin, 
  Send,
  Trash2,
  Droplets,
  AlertTriangle,
  Clock,
  User,
  AlertCircle,
  CheckCircle,
  BarChart3,
  Eye,
  Image,
  QrCode,
  CheckCircle2
} from "lucide-react";
import volunteerImage from "@/assets/volunteer-report.jpg";
import MapView from "./MapView";

const reportCategoriesBase = [
  { id: "overflowing-bin", key: "category.overflowingBin", icon: Trash2 },
  { id: "dirty-toilet", key: "category.dirtyToilet", icon: Droplets },
  { id: "garbage-pile", key: "category.garbagePile", icon: AlertTriangle },
  { id: "broken-facility", key: "category.brokenFacility", icon: AlertTriangle },
  { id: "other", key: "category.other", icon: MessageSquareWarning },
];

const volunteerReports = [
  {
    id: "R001",
    category: "overflowing-bin",
    title: "Overflowing garbage bin at Park Avenue",
    location: "Park Avenue, Sector 5",
    coordinates: { lat: 28.6139, lng: 77.2090 },
    gpsCoordinates: { lat: 28.6139, lng: 77.2090 },
    status: "pending",
    priority: "high",
    reporter: "Volunteer - Amit Singh",
    time: "15 mins ago",
    timestamp: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
    description: "Large bin overflowing with garbage, attracting flies and creating smell.",
    image: volunteerImage,
    photos: [volunteerImage]
  },
  {
    id: "R002", 
    category: "dirty-toilet",
    title: "Toilet requires immediate cleaning",
    location: "Main Market, Block B",
    coordinates: { lat: 28.6304, lng: 77.2177 },
    gpsCoordinates: { lat: 28.6304, lng: 77.2177 },
    status: "in-progress",
    priority: "medium",
    reporter: "Volunteer - Priya Sharma",
    time: "32 mins ago",
    timestamp: new Date(Date.now() - 32 * 60 * 1000).toISOString(),
    description: "Toilet needs thorough cleaning and restocking of supplies.",
    image: volunteerImage,
    photos: [volunteerImage]
  },
  {
    id: "R003",
    category: "garbage-pile",
    title: "Unauthorized garbage dumping",
    location: "Bus Stop, Route 24",
    coordinates: { lat: 28.6200, lng: 77.2100 },
    gpsCoordinates: { lat: 28.6200, lng: 77.2100 },
    status: "resolved",
    priority: "medium",
    reporter: "Volunteer - Rajesh Kumar",
    time: "1 hour ago",
    timestamp: new Date(Date.now() - 60 * 60 * 1000).toISOString(),
    description: "Someone dumped household garbage near the bus stop.",
    image: volunteerImage,
    photos: [volunteerImage]
  },
  {
    id: "R004",
    category: "broken-facility",
    title: "Broken water tap at community center",
    location: "Community Center, Sector 12",
    coordinates: { lat: 28.6250, lng: 77.2150 },
    gpsCoordinates: { lat: 28.6250, lng: 77.2150 },
    status: "pending",
    priority: "high",
    reporter: "Volunteer - Sunita Devi",
    time: "2 hours ago",
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    description: "Water tap is broken and water is getting wasted continuously.",
    image: volunteerImage,
    photos: [volunteerImage]
  }
];

const recentReports = [
  {
    id: "R001",
    category: "overflowing-bin",
    title: "Overflowing garbage bin at Park Avenue",
    location: "Park Avenue, Sector 5",
    status: "pending",
    priority: "high",
    reporter: "Volunteer - Amit Singh",
    time: "15 mins ago",
    description: "Large bin overflowing with garbage, attracting flies and creating smell."
  },
  {
    id: "R002", 
    category: "dirty-toilet",
    title: "Toilet requires immediate cleaning",
    location: "Main Market, Block B",
    status: "in-progress",
    priority: "medium",
    reporter: "Staff - Priya Sharma",
    time: "32 mins ago",
    description: "Toilet needs thorough cleaning and restocking of supplies."
  },
  {
    id: "R003",
    category: "garbage-pile",
    title: "Unauthorized garbage dumping",
    location: "Bus Stop, Route 24",
    status: "resolved",
    priority: "medium",
    reporter: "Public - Anonymous",
    time: "1 hour ago",
    description: "Someone dumped household garbage near the bus stop."
  }
];

interface ReportsProps {
  userType?: "volunteer" | "staff" | "admin";
  onViewReportDetail?: (report: any) => void;
}

// Report Detail Dialog Component
const ReportDetailDialog = ({ report }: { report: any }) => {
  const { t } = useLanguage();
  const reportCategories = reportCategoriesBase.map(category => ({
    ...category,
    label: t(category.key)
  }));
  
  const getTranslatedReportContent = (report: any) => {
    const translations: { [key: string]: { title: string; description: string } } = {
      'VR001': {
        title: t('report.overflowingGarbageBin'),
        description: t('report.overflowingDescription')
      },
      'VR002': {
        title: t('report.toiletRequiresCleaning'),
        description: t('report.toiletDescription')
      },
      'VR003': {
        title: t('report.unauthorizedGarbageDumping'),
        description: t('report.garbageDumpingDescription')
      },
      'VR004': {
        title: t('report.brokenWaterTap'),
        description: t('report.waterTapDescription')
      }
    };
    
    return translations[report.id] || { title: report.title, description: report.description };
  };

  const getTranslatedStatus = (status: string) => {
    const statusMap: { [key: string]: string } = {
      'pending': t('status.pending'),
      'in-progress': t('status.inProgress'),
      'resolved': t('status.resolved'),
      'completed': t('status.completed')
    };
    return statusMap[status] || status;
  };

  const getTranslatedPriority = (priority: string) => {
    const priorityMap: { [key: string]: string } = {
      'high': t('priority.high'),
      'medium': t('priority.medium'),
      'low': t('priority.low')
    };
    return priorityMap[priority] || priority;
  };

  const getTranslatedReporter = (reporter: string) => {
    const reporterMap: { [key: string]: string } = {
      'Volunteer - Amit Singh': t('reporter.volunteerAmit'),
      'Staff - Priya Sharma': t('reporter.staffPriya'),
      'Public - Anonymous': t('reporter.publicAnonymous'),
      'Volunteer - Sunita Patel': t('reporter.volunteerSunita')
    };
    return reporterMap[reporter] || reporter;
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high": return "border-destructive text-destructive";
      case "medium": return "border-warning text-warning";
      case "low": return "border-success text-success";
      default: return "border-muted text-muted-foreground";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "resolved": return "border-success text-success";
      case "in-progress": return "border-warning text-warning";
      case "pending": return "border-destructive text-destructive";
      default: return "border-muted text-muted-foreground";
    }
  };

  const category = reportCategories.find(c => c.id === report.category);
  const Icon = category?.icon || MessageSquareWarning;

  return (
    <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
      <DialogHeader>
        <DialogTitle className="flex items-center gap-2 text-lg">
          <Icon className="h-5 w-5" />
          {t('reports.reportDetails')} - {report.id}
        </DialogTitle>
      </DialogHeader>
      
      <div className="space-y-6">
        {/* Report Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div>
              <h3 className="font-semibold mb-2">{t('common.title')}</h3>
              <p className="text-sm">{getTranslatedReportContent(report).title}</p>
            </div>
            
            <div>
              <h3 className="font-semibold mb-2">{t('common.description')}</h3>
              <p className="text-sm text-muted-foreground">{getTranslatedReportContent(report).description}</p>
            </div>
            
            <div>
              <h3 className="font-semibold mb-2">{t('reports.location')}</h3>
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm">{report.location}</span>
              </div>
              {report.gpsCoordinates && (
                <div className="text-xs text-muted-foreground mt-1">
                  GPS: {report.gpsCoordinates.lat.toFixed(6)}, {report.gpsCoordinates.lng.toFixed(6)}
                </div>
              )}
            </div>
          </div>
          
          <div className="space-y-4">
            <div>
              <h3 className="font-semibold mb-2">{t('common.reporter')}</h3>
              <div className="flex items-center gap-2">
                <User className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm">{getTranslatedReporter(report.reporter)}</span>
              </div>
            </div>
            
            <div>
              <h3 className="font-semibold mb-2">{t('reports.timestamp')}</h3>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm">{report.timestamp}</span>
              </div>
            </div>
            
            <div className="flex gap-4">
              <div>
                <h3 className="font-semibold mb-2">{t('reports.priority')}</h3>
                <Badge variant="outline" className={getPriorityColor(report.priority)}>
                  {getTranslatedPriority(report.priority)}
                </Badge>
              </div>
              
              <div>
                <h3 className="font-semibold mb-2">{t('common.status')}</h3>
                <Badge variant="outline" className={getStatusColor(report.status)}>
                  {getTranslatedStatus(report.status)}
                </Badge>
              </div>
            </div>
          </div>
        </div>
        
        {/* Photos Section */}
        <div>
          <h3 className="font-semibold mb-4">{t('reports.photos')}</h3>
          {report.photos && report.photos.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {report.photos.map((photo, index) => (
                <div key={index} className="space-y-2">
                  <img 
                    src={photo}
                    alt={`Report photo ${index + 1}`}
                    className="w-full h-48 rounded-lg object-cover border"
                  />
                  <p className="text-sm text-muted-foreground text-center">
                    Photo {index + 1} of {report.photos.length}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-8 space-y-4 border-2 border-dashed border-muted rounded-lg">
              <Image className="h-12 w-12 text-muted-foreground/50" />
              <div className="text-center">
                <p className="font-medium text-muted-foreground">{t('reports.noPhotos')}</p>
                <p className="text-sm text-muted-foreground">{t('reports.noPhotosDescription')}</p>
              </div>
            </div>
          )}
        </div>
        
        {/* Map Section (if GPS coordinates available) */}
        {report.gpsCoordinates && (
          <div>
            <h3 className="font-semibold mb-4">{t('reports.location')}</h3>
            <div className="h-64 bg-muted rounded-lg flex items-center justify-center">
              <div className="text-center">
                <MapPin className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                <p className="text-sm text-muted-foreground">Map view would be displayed here</p>
                <p className="text-xs text-muted-foreground">
                  Coordinates: {report.gpsCoordinates.lat.toFixed(6)}, {report.gpsCoordinates.lng.toFixed(6)}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </DialogContent>
  );
};

export function Reports({ userType = "volunteer", onViewReportDetail }: ReportsProps) {
  const { volunteerReports, addVolunteerReport, updateReportStatus, getReportsByStatus } = useVolunteerReports();
  const { addAuditReport } = useAudit();
  const { getActiveStaff } = useStaff();
  const { t } = useLanguage();
  
  // Get translated report categories
  const reportCategories = reportCategoriesBase.map(category => ({
    ...category,
    label: t(category.key)
  }));

  // Helper function to get translated report content
  const getTranslatedReportContent = (report: any) => {
    const translations: { [key: string]: { title: string; description: string } } = {
      'VR001': {
        title: t('report.overflowingGarbageBin'),
        description: t('report.overflowingDescription')
      },
      'VR002': {
        title: t('report.toiletRequiresCleaning'),
        description: t('report.toiletDescription')
      },
      'VR003': {
        title: t('report.unauthorizedGarbageDumping'),
        description: t('report.garbageDumpingDescription')
      },
      'VR004': {
        title: t('report.brokenWaterTap'),
        description: t('report.waterTapDescription')
      }
    };
    
    return translations[report.id] || { title: report.title, description: report.description };
  };

  // Helper function to translate status
  const getTranslatedStatus = (status: string) => {
    const statusMap: { [key: string]: string } = {
      'pending': t('status.pending'),
      'in-progress': t('status.inProgress'),
      'resolved': t('status.resolved'),
      'completed': t('status.completed')
    };
    return statusMap[status] || status;
  };

  // Helper function to translate priority
  const getTranslatedPriority = (priority: string) => {
    const priorityMap: { [key: string]: string } = {
      'high': t('priority.high'),
      'medium': t('priority.medium'),
      'low': t('priority.low')
    };
    return priorityMap[priority] || priority;
  };

  const getTranslatedReporter = (reporter: string) => {
    // Extract type and name from "Type - Name" format
    const [type, name] = reporter.split(' - ');
    
    const typeMap: { [key: string]: string } = {
      'Volunteer': t('reporterType.volunteer'),
      'Staff': t('reporterType.staff'),
      'Public': t('reporterType.public')
    };
    
    const nameMap: { [key: string]: string } = {
      'Amit Singh': t('reporter.amitSingh'),
      'Priya Sharma': t('reporter.priyaSharma'),
      'Rajesh Kumar': t('reporter.rajeshKumar'),
      'Sunita Devi': t('reporter.sunitaDevi'),
      'Anonymous': t('reporter.anonymous')
    };
    
    const translatedType = typeMap[type] || type;
    const translatedName = nameMap[name] || name;
    
    return `${translatedType} - ${translatedName}`;
  };
  
  const [selectedCategory, setSelectedCategory] = useState("");
  const [reportData, setReportData] = useState({
    title: "",
    description: "",
    location: "",
    priority: "medium"
  });
  const [gpsCoordinates, setGpsCoordinates] = useState<{lat: number, lng: number} | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isQRDialogOpen, setIsQRDialogOpen] = useState(false);
  const [selectedReportForCompletion, setSelectedReportForCompletion] = useState<string | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [isPhotoCaptureOpen, setIsPhotoCaptureOpen] = useState(false);
  const [capturedPhotos, setCapturedPhotos] = useState<string[]>([]);

  const handleGetLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          setGpsCoordinates({ lat: latitude, lng: longitude });
          setReportData({
            ...reportData, 
            location: `GPS: ${latitude.toFixed(6)}, ${longitude.toFixed(6)}`
          });
        },
        (error) => {
          console.error("Error getting location:", error);
          alert("Unable to get your location. Please enable GPS and try again.");
        }
      );
    } else {
      alert("Geolocation is not supported by this browser.");
    }
  };

  const handleSubmitReport = () => {
    if (!selectedCategory || !reportData.title || !reportData.location) {
      toast.error("Please fill in all required fields");
      return;
    }

    setIsSubmitting(true);

    // Simulate API call
    setTimeout(() => {
      // Add volunteer report to context
      addVolunteerReport({
        category: selectedCategory,
        title: reportData.title,
        description: reportData.description,
        location: reportData.location,
        priority: reportData.priority as 'low' | 'medium' | 'high',
        reporter: userType === "volunteer" ? `${t('reporterType.volunteer')} - ${t('reporter.anonymous')}` : `${userType} - User`,
        gpsCoordinates,
        photos: capturedPhotos.length > 0 ? capturedPhotos : undefined
      });

      toast.success(t('message.reportSubmitted'));
      
      // Reset form
      setReportData({ title: "", description: "", location: "", priority: "medium" });
      setSelectedCategory("");
      setGpsCoordinates(null);
      setCapturedPhotos([]);
      setIsSubmitting(false);
    }, 1500);
  };

  const handlePhotosCapture = (photos: string[]) => {
    setCapturedPhotos(photos);
    toast.success(`${photos.length} ${t('photo.capturedPhotos')} ${t('common.saved')}`);
  };

  const handleOpenPhotoCapture = () => {
    console.log('Opening photo capture dialog...');
    setIsPhotoCaptureOpen(true);
  };

  const handleClosePhotoCapture = () => {
    console.log('Closing photo capture dialog...');
    setIsPhotoCaptureOpen(false);
  };

  const handleCompleteReport = (reportId: string) => {
    setSelectedReportForCompletion(reportId);
    setIsQRDialogOpen(true);
  };

  const handleQRScanComplete = () => {
    console.log('QR scan completed for report:', selectedReportForCompletion);
    
    if (selectedReportForCompletion) {
      const report = volunteerReports.find(r => r.id === selectedReportForCompletion);
      if (report) {
        // Add to audit reports
        addAuditReport({
          facilityId: `F${Math.random().toString(36).substr(2, 3).toUpperCase()}`,
          facilityLocation: report.location,
          staffId: 'current-staff', // This would be the logged-in staff ID
          staffName: 'Current Staff Member', // This would be the logged-in staff name
          cleaningType: 'issue-resolution',
          issues: '',
          notes: `Resolved volunteer report: ${report.title}`,
          qrCode: `QR${Math.random().toString(36).substr(2, 6).toUpperCase()}`,
          status: 'completed'
        });

        // Update report status to resolved
        updateReportStatus(selectedReportForCompletion, 'resolved');
        
        toast.success(`Report ${report.id} marked as resolved!`);
      }
    }
    
    setIsQRDialogOpen(false);
    setSelectedReportForCompletion(null);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending": return "text-warning";
      case "in-progress": return "text-primary";
      case "resolved": return "text-success";
      default: return "text-muted-foreground";
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high": return "text-destructive";
      case "medium": return "text-warning";
      case "low": return "text-muted-foreground";
      default: return "text-muted-foreground";
    }
  };

  // Admin View - Table format for better visibility
  if (userType === "admin") {
    const pendingReports = getReportsByStatus("pending").concat(getReportsByStatus("in-progress"));
    const completedReports = getReportsByStatus("resolved");

    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              Volunteer Reports
            </h1>
            <p className="text-muted-foreground">Monitor and manage all community-submitted reports</p>
          </div>
          <div className="flex gap-2">
            <Badge variant="outline" className="text-sm bg-warning/10 text-warning border-warning/20">
              {pendingReports.length} {t('count.pending')}
            </Badge>
            <Badge variant="outline" className="text-sm bg-success/10 text-success border-success/20">
              {completedReports.length} {t('count.completed')}
            </Badge>
          </div>
        </div>

        {/* Reports Table */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MessageSquareWarning className="h-5 w-5" />
              All Volunteer Reports ({volunteerReports.length})
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-[100px]">{t('common.id')}</TableHead>
                    <TableHead>{t('common.titleDescription')}</TableHead>
                    <TableHead>{t('reports.location')}</TableHead>
                    <TableHead>{t('common.reporter')}</TableHead>
                    <TableHead>{t('reports.priority')}</TableHead>
                    <TableHead>{t('common.status')}</TableHead>
                    <TableHead>{t('common.photo')}</TableHead>
                    <TableHead>{t('common.dateTime')}</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {volunteerReports.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={8} className="text-center py-12">
                        <div className="flex flex-col items-center gap-2">
                          <MessageSquareWarning className="h-12 w-12 text-muted-foreground/50" />
                          <p className="text-muted-foreground font-medium">No volunteer reports found</p>
                          <p className="text-sm text-muted-foreground">Reports submitted by volunteers will appear here</p>
                        </div>
                      </TableCell>
                    </TableRow>
                  ) : (
                    volunteerReports.map((report) => {
                      const category = reportCategories.find(c => c.id === report.category);
                      const Icon = category?.icon || MessageSquareWarning;
                      
                      return (
                        <TableRow key={report.id} className="hover:bg-muted/50">
                          <TableCell className="font-medium">
                            <div className="flex items-center gap-2">
                              <div className="p-1 rounded-full bg-primary/10">
                                <Icon className="h-3 w-3 text-primary" />
                              </div>
                              <span className="text-sm">{report.id}</span>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="max-w-[250px]">
                              <div className="font-medium text-sm truncate">{getTranslatedReportContent(report).title}</div>
                              <div className="text-xs text-muted-foreground line-clamp-2 mt-1">
                                {getTranslatedReportContent(report).description}
                              </div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="max-w-[180px]">
                              <div className="flex items-center gap-1 text-sm">
                                <MapPin className="h-3 w-3 text-muted-foreground flex-shrink-0" />
                                <span className="truncate">{report.location}</span>
                              </div>
                              {report.gpsCoordinates && (
                                <div className="text-xs text-muted-foreground mt-1">
                                  GPS: {report.gpsCoordinates.lat.toFixed(4)}, {report.gpsCoordinates.lng.toFixed(4)}
                                </div>
                              )}
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="text-sm max-w-[120px] truncate">
                              {getTranslatedReporter(report.reporter).replace(/^[^-]+ - /, '')}
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge 
                              variant="outline" 
                              className={`${getPriorityColor(report.priority)} text-xs`}
                            >
                              {getTranslatedPriority(report.priority)}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <Badge 
                              variant="outline" 
                              className={`${getStatusColor(report.status)} text-xs`}
                            >
                              {getTranslatedStatus(report.status)}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <Dialog>
                              <DialogTrigger asChild>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  className="h-8 px-2 text-xs"
                                >
                                  <Eye className="h-3 w-3 mr-1" />
                                  {t('action.view')}
                                </Button>
                              </DialogTrigger>
                              <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto p-4">
                                <DialogHeader>
                                  <DialogTitle className="text-lg">Photos for Report {report.id}</DialogTitle>
                                </DialogHeader>
                                <div className="space-y-4">
                                  {report.photos && report.photos.length > 0 ? (
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                      {report.photos.map((photo, index) => (
                                        <div key={index} className="space-y-2">
                                          <img 
                                            src={photo}
                                            alt={`Report photo ${index + 1} for ${report.title}`}
                                            className="w-full h-auto rounded-lg object-contain border"
                                          />
                                          <p className="text-sm text-muted-foreground text-center">
                                            Photo {index + 1} of {report.photos.length}
                                          </p>
                                        </div>
                                      ))}
                                    </div>
                                  ) : (
                                    <div className="flex flex-col items-center justify-center py-12 space-y-4">
                                      <Image className="h-16 w-16 text-muted-foreground/50" />
                                      <div className="text-center">
                                        <p className="font-medium text-muted-foreground">No photos available</p>
                                        <p className="text-sm text-muted-foreground">
                                          This report was submitted without photos
                                        </p>
                                      </div>
                                      <img 
                                        src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop&crop=center" 
                                        alt="Default report illustration"
                                        className="w-64 h-48 rounded-lg object-cover opacity-50"
                                      />
                                    </div>
                                  )}
                                </div>
                              </DialogContent>
                            </Dialog>
                          </TableCell>
                          <TableCell>
                            <div className="text-sm">
                              <div>{new Date(report.timestamp).toLocaleDateString()}</div>
                              <div className="text-xs text-muted-foreground">
                                {new Date(report.timestamp).toLocaleTimeString()}
                              </div>
                            </div>
                          </TableCell>
                        </TableRow>
                      );
                    })
                  )}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Staff view - Show list of volunteer reports
  if (userType === "staff") {
    return (
      <div className="space-y-6">
        {/* Header */}
        <div className="bg-gradient-subtle rounded-lg p-4 lg:p-6 shadow-card">
          <h1 className="text-2xl lg:text-3xl font-bold mb-2">{t('staff.volunteerReportsManagement')}</h1>
          <p className="text-muted-foreground text-sm lg:text-base">
            {t('staff.reviewManageReports')}
          </p>
        </div>

        {/* Reports Cards */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MessageSquareWarning className="h-5 w-5" />
              {t('staff.allVolunteerReports')} ({volunteerReports.length})
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
                  {volunteerReports.length === 0 ? (
                <div className="text-center py-12">
                  <MessageSquareWarning className="h-12 w-12 mx-auto mb-4 text-muted-foreground/50" />
                          <p className="text-muted-foreground font-medium">{t('staff.noVolunteerReportsFound')}</p>
                          <p className="text-sm text-muted-foreground">{t('staff.reportsSubmittedByVolunteers')}</p>
                        </div>
                  ) : (
                    volunteerReports.map((report) => {
                      const category = reportCategories.find(c => c.id === report.category);
                      const Icon = category?.icon || MessageSquareWarning;
                      
                                        return (
                    <Card 
                      key={report.id} 
                      className="border-l-4 border-l-primary bg-card/50 hover:bg-card/80 transition-colors cursor-pointer"
                      onClick={() => onViewReportDetail?.(report)}
                    >
                      <CardContent className="p-4">
                        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
                          {/* Report Info */}
                          <div className="lg:col-span-2 space-y-2">
                            <div className="flex items-start gap-3">
                              <div className="p-2 rounded-full bg-primary/10 flex-shrink-0">
                                <Icon className="h-4 w-4 text-primary" />
                              </div>
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2 mb-1">
                                  <h3 className="font-semibold text-sm truncate">{getTranslatedReportContent(report).title}</h3>
                                  <Badge variant="outline" className="text-xs">
                                    {report.id}
                                  </Badge>
                                </div>
                                <p className="text-sm text-muted-foreground line-clamp-2">
                                  {getTranslatedReportContent(report).description}
                                </p>
                              </div>
                            </div>
                          </div>

                          {/* Location & Reporter */}
                          <div className="space-y-2">
                            <div className="flex items-center gap-2">
                              <MapPin className="h-3 w-3 text-muted-foreground flex-shrink-0" />
                              <span className="text-sm truncate">{report.location}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <User className="h-3 w-3 text-muted-foreground flex-shrink-0" />
                              <span className="text-sm truncate">
                                {getTranslatedReporter(report.reporter).replace(/^[^-]+ - /, '')}
                              </span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Clock className="h-3 w-3 text-muted-foreground flex-shrink-0" />
                              <span className="text-sm text-muted-foreground">{report.timestamp}</span>
                            </div>
                          </div>

                          {/* Status & Actions */}
                          <div className="flex flex-col gap-2">
                            <div className="flex flex-wrap gap-2">
                              <Badge 
                                variant="outline" 
                                className={`${getPriorityColor(report.priority)} text-xs`}
                              >
                                {getTranslatedPriority(report.priority)}
                              </Badge>
                              <Badge 
                                variant="outline" 
                                className={`${getStatusColor(report.status)} text-xs`}
                              >
                                {getTranslatedStatus(report.status)}
                              </Badge>
                            </div>
                            
                            <div className="flex gap-2 mt-2">
                              {report.status === 'resolved' ? (
                                <Badge variant="outline" className="text-xs bg-success/10 text-success border-success/20 h-8 px-2 flex items-center">
                                  {t('action.completed')}
                                </Badge>
                              ) : (
                                <Button
                                  size="sm"
                                  className="h-8 px-3 text-xs bg-success hover:bg-success/90"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleCompleteReport(report.id);
                                  }}
                                >
                                  <CheckCircle2 className="h-3 w-3 mr-1" />
                                  {t('staff.complete')}
                                </Button>
                              )}
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                    })
                  )}
            </div>
          </CardContent>
        </Card>

        {/* QR Scanner Dialog */}
        <Dialog open={isQRDialogOpen} onOpenChange={setIsQRDialogOpen}>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <QrCode className="h-5 w-5" />
                Complete Report - Scan QR Code
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div className="text-sm text-muted-foreground">
                {selectedReportForCompletion && (
                  <p>Completing report: <strong>{selectedReportForCompletion}</strong></p>
                )}
                <p>Scan the QR code at the facility to mark this report as resolved.</p>
              </div>
              
              {/* Scanner Component */}
              <div className="border rounded-lg p-4">
                <Scanner onScanComplete={handleQRScanComplete} />
              </div>
              
              <div className="flex gap-2 pt-4">
                <Button 
                  variant="outline" 
                  onClick={() => setIsQRDialogOpen(false)}
                  className="flex-1"
                >
                  Cancel
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    );
  }

  // Volunteer view - Report submission form
  return (
          <div className="space-y-4 sm:space-y-6">
        {/* Header */}
        <div className="bg-gradient-subtle rounded-lg p-3 sm:p-4 lg:p-6 shadow-card">
          <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold mb-1 sm:mb-2">{t('reports.title')}</h1>
          <p className="text-muted-foreground text-xs sm:text-sm lg:text-base">
            {t('reports.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        {/* Report Creation Form */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MessageSquareWarning className="h-5 w-5" />
              {t('reports.submitReport')}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="relative">
              <img 
                src={volunteerImage}
                alt="Volunteer Reporting"
                className="w-full h-32 object-cover rounded-lg"
              />
              <div className="absolute top-2 right-2">
                <Button 
                  size="sm" 
                  variant="secondary"
                  onClick={handleOpenPhotoCapture}
                >
                  <Camera className="h-4 w-4 mr-1" />
                  {t('reports.takePhoto')}
                </Button>
              </div>
            </div>

            <div>
              <Label className="text-sm">Issue Category</Label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mt-2">
                {reportCategories.map((category) => {
                  const Icon = category.icon;
                  return (
                    <Button
                      key={category.id}
                      variant={selectedCategory === category.id ? "default" : "outline"}
                      className={`h-auto min-h-[60px] sm:min-h-[70px] p-2 sm:p-3 flex flex-col items-center justify-center gap-1 text-xs ${
                        selectedCategory === category.id ? "bg-gradient-primary" : ""
                      }`}
                      onClick={() => setSelectedCategory(category.id)}
                    >
                      <Icon className="h-4 w-4 sm:h-5 sm:w-5 flex-shrink-0" />
                      <span className="text-[10px] sm:text-xs leading-tight text-center">{category.label}</span>
                    </Button>
                  );
                })}
              </div>
            </div>

            <div>
              <Label htmlFor="title">{t('reports.issueTitle')}</Label>
              <Input 
                id="title"
                placeholder={t('reports.issueTitle')}
                value={reportData.title}
                onChange={(e) => setReportData({...reportData, title: e.target.value})}
              />
            </div>

            <div>
              <Label htmlFor="location">{t('reports.location')}</Label>
              <div className="flex gap-2">
                <Input 
                  id="location"
                  placeholder={t('reports.location')}
                  value={reportData.location}
                  onChange={(e) => setReportData({...reportData, location: e.target.value})}
                />
                <Button 
                  variant="outline" 
                  size="icon"
                  onClick={handleGetLocation}
                  title={t('reports.getLocation')}
                >
                  <MapPin className="h-4 w-4" />
                </Button>
              </div>
              
              {/* Show map when GPS coordinates are available */}
              {gpsCoordinates && (
                <div className="mt-4">
                  <MapView 
                    latitude={gpsCoordinates.lat} 
                    longitude={gpsCoordinates.lng}
                    address={reportData.location}
                  />
                </div>
              )}
            </div>

            <div>
              <Label htmlFor="priority">{t('reports.priority')}</Label>
              <select 
                className="w-full p-2 border rounded-md bg-background"
                value={reportData.priority}
                onChange={(e) => setReportData({...reportData, priority: e.target.value})}
              >
                <option value="low">{t('common.low')} {t('reports.priority')}</option>
                <option value="medium">{t('common.medium')} {t('reports.priority')}</option>
                <option value="high">{t('common.high')} {t('reports.priority')}</option>
              </select>
            </div>

            <div>
              <Label htmlFor="description">{t('reports.description')}</Label>
              <Textarea 
                id="description"
                placeholder={t('reports.description')}
                value={reportData.description}
                onChange={(e) => setReportData({...reportData, description: e.target.value})}
              />
            </div>

            {/* Photo Capture Section */}
            <div className="space-y-3">
              <Label>{t('reports.photos')} ({capturedPhotos.length})</Label>
              <div className="flex gap-2">
                <Button 
                  type="button"
                  onClick={handleOpenPhotoCapture}
                  variant="outline"
                  className="flex-1"
                >
                  <Camera className="mr-2 h-4 w-4" />
                  {t('reports.takePhoto')}
                </Button>
                {capturedPhotos.length > 0 && (
                  <Button 
                    type="button"
                    onClick={() => setCapturedPhotos([])}
                    variant="outline"
                    size="sm"
                  >
                    <Image className="mr-1 h-4 w-4" />
                    {t('common.clear')}
                  </Button>
                )}
              </div>
              {capturedPhotos.length > 0 && (
                <div className="grid grid-cols-3 gap-2">
                  {capturedPhotos.slice(0, 3).map((photo, index) => (
                    <img
                      key={index}
                      src={photo}
                      alt={`${t('photo.photo')} ${index + 1}`}
                      className="w-full h-16 object-cover rounded border"
                    />
                  ))}
                  {capturedPhotos.length > 3 && (
                    <div className="w-full h-16 bg-muted rounded border flex items-center justify-center text-xs text-muted-foreground">
                      +{capturedPhotos.length - 3} {t('common.more')}
                    </div>
                  )}
                </div>
              )}
            </div>

            <Button 
              onClick={handleSubmitReport}
              className="w-full bg-gradient-primary"
              disabled={!selectedCategory || !reportData.title || !reportData.location || isSubmitting}
            >
              <Send className="mr-2 h-4 w-4" />
              {isSubmitting ? t('common.submit') + "..." : t('reports.submitReport')}
            </Button>
          </CardContent>
        </Card>

        {/* Recent Reports - Mobile Focused */}
        <Card className="shadow-card">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-lg">
              <Clock className="h-5 w-5" />
              {t('reports.recentReports')}
            </CardTitle>
            <p className="text-sm text-muted-foreground">Your submitted reports and community updates</p>
          </CardHeader>
          <CardContent className="px-3 sm:px-6">
            <div className="space-y-3">
              {volunteerReports.slice(0, 5).map((report) => {
                const category = reportCategories.find(c => c.id === report.category);
                const Icon = category?.icon || MessageSquareWarning;
                
                return (
                  <div 
                    key={report.id} 
                    className="p-3 sm:p-4 rounded-xl border bg-gradient-to-r from-card/80 to-card/40 backdrop-blur-sm space-y-2 sm:space-y-3 shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer"
                    onClick={() => onViewReportDetail?.(report)}
                  >
                    {/* Mobile-first header */}
                    <div className="flex items-start gap-3">
                      <div className="p-2 rounded-full bg-gradient-primary/10 flex-shrink-0">
                        <Icon className="h-4 w-4 sm:h-5 sm:w-5 text-primary" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-semibold text-sm sm:text-base leading-tight truncate">{getTranslatedReportContent(report).title}</h4>
                        <div className="flex items-center gap-1.5 text-xs sm:text-sm text-muted-foreground mt-1">
                          <MapPin className="h-3 w-3 flex-shrink-0" />
                          <span className="truncate">{report.location}</span>
                        </div>
                      </div>
                      {/* Status badge - mobile optimized */}
                      <Badge 
                        variant="outline" 
                        className={`${getStatusColor(report.status)} text-xs px-2 py-1 flex-shrink-0`}
                      >
                        {getTranslatedStatus(report.status)}
                      </Badge>
                    </div>

                    {/* Description - mobile optimized */}
                    <p className="text-xs sm:text-sm text-muted-foreground line-clamp-2 leading-relaxed pl-11 sm:pl-12">
                      {report.description}
                    </p>

                    {/* Bottom info - mobile layout */}
                    <div className="flex items-center justify-between pl-11 sm:pl-12 pt-1">
                      <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <User className="h-3 w-3 flex-shrink-0" />
                        <span className="truncate">{getTranslatedReporter(report.reporter).replace(/^[^-]+ - /, '')}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge 
                          variant="outline" 
                          className={`${getPriorityColor(report.priority)} text-xs px-1.5 py-0.5`}
                        >
                          {report.priority}
                        </Badge>
                        <span className="text-xs text-muted-foreground whitespace-nowrap">
                          {new Date(report.timestamp).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
              
              {/* Empty state - mobile friendly */}
              {volunteerReports.length === 0 && (
                <div className="text-center py-8 px-4">
                  <div className="w-16 h-16 mx-auto mb-3 rounded-full bg-muted/20 flex items-center justify-center">
                    <MessageSquareWarning className="h-8 w-8 text-muted-foreground/50" />
                  </div>
                  <h3 className="font-medium text-sm mb-1">No reports yet</h3>
                  <p className="text-xs text-muted-foreground">Submit your first report to help keep the community clean!</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Photo Capture Dialog */}
      <PhotoCapture
        isOpen={isPhotoCaptureOpen}
        onClose={handleClosePhotoCapture}
        onPhotosCapture={handlePhotosCapture}
        maxPhotos={5}
      />
    </div>
  );
}