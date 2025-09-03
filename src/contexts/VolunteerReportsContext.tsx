import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface VolunteerReport {
  id: string;
  category: string;
  title: string;
  description: string;
  location: string;
  priority: 'low' | 'medium' | 'high';
  timestamp: string;
  reporter: string;
  status: 'pending' | 'in-progress' | 'resolved';
  gpsCoordinates?: { lat: number; lng: number };
  photos?: string[]; // Array of base64 photo data URLs
}

interface VolunteerReportsContextType {
  volunteerReports: VolunteerReport[];
  addVolunteerReport: (report: Omit<VolunteerReport, 'id' | 'timestamp' | 'status'>) => void;
  updateReportStatus: (id: string, status: 'pending' | 'in-progress' | 'resolved') => void;
  getRecentReports: (limit?: number) => VolunteerReport[];
  getReportsByStatus: (status: 'pending' | 'in-progress' | 'resolved') => VolunteerReport[];
}

const VolunteerReportsContext = createContext<VolunteerReportsContextType | undefined>(undefined);

export const useVolunteerReports = () => {
  const context = useContext(VolunteerReportsContext);
  if (!context) {
    throw new Error('useVolunteerReports must be used within a VolunteerReportsProvider');
  }
  return context;
};

interface VolunteerReportsProviderProps {
  children: ReactNode;
}

export const VolunteerReportsProvider: React.FC<VolunteerReportsProviderProps> = ({ children }) => {
  const [volunteerReports, setVolunteerReports] = useState<VolunteerReport[]>([
    // Sample data
    {
      id: 'VR001',
      category: 'overflowing-bin',
      title: 'Overflowing garbage bin at Park Avenue',
      description: 'Large bin overflowing with garbage, attracting flies and creating smell.',
      location: 'Park Avenue, Sector 5',
      priority: 'high',
      timestamp: new Date(Date.now() - 15 * 60 * 1000).toISOString(), // 15 mins ago
      reporter: 'Volunteer - Amit Singh',
      status: 'pending',
      gpsCoordinates: { lat: 28.6139, lng: 77.2090 },
      photos: [
        'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop&crop=center',
        'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=800&h=600&fit=crop&crop=center'
      ]
    },
    {
      id: 'VR002',
      category: 'dirty-toilet',
      title: 'Toilet requires immediate cleaning',
      description: 'Toilet needs thorough cleaning and restocking of supplies.',
      location: 'Main Market, Block B',
      priority: 'medium',
      timestamp: new Date(Date.now() - 32 * 60 * 1000).toISOString(), // 32 mins ago
      reporter: 'Volunteer - Priya Sharma',
      status: 'in-progress',
      gpsCoordinates: { lat: 28.6304, lng: 77.2177 },
      photos: [
        'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=800&h=600&fit=crop&crop=center'
      ]
    },
    {
      id: 'VR003',
      category: 'garbage-pile',
      title: 'Unauthorized garbage dumping',
      description: 'Someone dumped household garbage near the bus stop.',
      location: 'Bus Stop, Route 24',
      priority: 'medium',
      timestamp: new Date(Date.now() - 60 * 60 * 1000).toISOString(), // 1 hour ago
      reporter: 'Volunteer - Rajesh Kumar',
      status: 'resolved',
      gpsCoordinates: { lat: 28.6200, lng: 77.2100 }
    },
    {
      id: 'VR004',
      category: 'broken-facility',
      title: 'Broken water tap at community center',
      description: 'Water tap is broken and water is getting wasted continuously.',
      location: 'Community Center, Sector 12',
      priority: 'high',
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(), // 2 hours ago
      reporter: 'Volunteer - Sunita Devi',
      status: 'pending',
      gpsCoordinates: { lat: 28.6250, lng: 77.2150 }
    }
  ]);

  const addVolunteerReport = (report: Omit<VolunteerReport, 'id' | 'timestamp' | 'status'>) => {
    const newReport: VolunteerReport = {
      ...report,
      id: `VR${String(volunteerReports.length + 1).padStart(3, '0')}`,
      timestamp: new Date().toISOString(),
      status: 'pending'
    };
    setVolunteerReports(prev => [newReport, ...prev]);
  };

  const updateReportStatus = (id: string, status: 'pending' | 'in-progress' | 'resolved') => {
    setVolunteerReports(prev => 
      prev.map(report => 
        report.id === id ? { ...report, status } : report
      )
    );
  };

  const getRecentReports = (limit = 10) => {
    return volunteerReports
      .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
      .slice(0, limit);
  };

  const getReportsByStatus = (status: 'pending' | 'in-progress' | 'resolved') => {
    return volunteerReports.filter(report => report.status === status);
  };

  return (
    <VolunteerReportsContext.Provider value={{
      volunteerReports,
      addVolunteerReport,
      updateReportStatus,
      getRecentReports,
      getReportsByStatus
    }}>
      {children}
    </VolunteerReportsContext.Provider>
  );
};
