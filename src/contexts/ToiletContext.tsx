import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface Toilet {
  id: string;
  name: string;
  location: string;
  address: string;
  staffAssigned: string[];
  status: 'operational' | 'maintenance' | 'out-of-order';
  lastCleaned: string;
  cleaningFrequency: 'hourly' | 'daily' | 'weekly';
  facilities: string[];
  capacity: number;
  qrCode: string;
  coordinates?: { lat: number; lng: number };
}

interface ToiletContextType {
  toilets: Toilet[];
  getToiletById: (id: string) => Toilet | undefined;
  getToiletsByStatus: (status: 'operational' | 'maintenance' | 'out-of-order') => Toilet[];
  getToiletsByStaff: (staffId: string) => Toilet[];
  addToilet: (toilet: Omit<Toilet, 'id'>) => void;
  updateToilet: (id: string, toilet: Partial<Omit<Toilet, 'id'>>) => void;
  updateToiletStatus: (id: string, status: 'operational' | 'maintenance' | 'out-of-order') => void;
  assignStaffToToilet: (toiletId: string, staffId: string) => void;
  removeStaffFromToilet: (toiletId: string, staffId: string) => void;
}

const ToiletContext = createContext<ToiletContextType | undefined>(undefined);

export const useToilet = () => {
  const context = useContext(ToiletContext);
  if (!context) {
    throw new Error('useToilet must be used within a ToiletProvider');
  }
  return context;
};

interface ToiletProviderProps {
  children: ReactNode;
}

export const ToiletProvider: React.FC<ToiletProviderProps> = ({ children }) => {
  const [toilets, setToilets] = useState<Toilet[]>([
    {
      id: 'T001',
      name: 'Central Park Public Restroom',
      location: 'Central Park - Block A',
      address: 'Central Park, Sector 5, New Delhi',
      staffAssigned: ['staff1', 'staff2'],
      status: 'operational',
      lastCleaned: '2024-01-15T10:30:00Z',
      cleaningFrequency: 'hourly',
      facilities: ['Male', 'Female', 'Disabled Access', 'Baby Changing'],
      capacity: 20,
      qrCode: 'CSG001A',
      coordinates: { lat: 28.6139, lng: 77.2090 }
    },
    {
      id: 'T002',
      name: 'Market Square Restroom',
      location: 'Market Square',
      address: 'Main Market, Block B, New Delhi',
      staffAssigned: ['staff2', 'staff3'],
      status: 'operational',
      lastCleaned: '2024-01-15T09:45:00Z',
      cleaningFrequency: 'hourly',
      facilities: ['Male', 'Female', 'Disabled Access'],
      capacity: 15,
      qrCode: 'CSG002B',
      coordinates: { lat: 28.6304, lng: 77.2177 }
    },
    {
      id: 'T003',
      name: 'Bus Station Facilities',
      location: 'Bus Station',
      address: 'Interstate Bus Terminal, Sector 12',
      staffAssigned: ['staff1', 'staff4'],
      status: 'maintenance',
      lastCleaned: '2024-01-15T08:15:00Z',
      cleaningFrequency: 'hourly',
      facilities: ['Male', 'Female', 'Disabled Access', 'Baby Changing', 'Shower'],
      capacity: 30,
      qrCode: 'CSG003C',
      coordinates: { lat: 28.6200, lng: 77.2100 }
    },
    {
      id: 'T004',
      name: 'Railway Platform Restroom',
      location: 'Railway Platform',
      address: 'New Delhi Railway Station, Platform 1',
      staffAssigned: ['staff2'],
      status: 'operational',
      lastCleaned: '2024-01-15T07:30:00Z',
      cleaningFrequency: 'hourly',
      facilities: ['Male', 'Female', 'Disabled Access'],
      capacity: 25,
      qrCode: 'CSG004D',
      coordinates: { lat: 28.6430, lng: 77.2194 }
    },
    {
      id: 'T005',
      name: 'Shopping Mall Restroom',
      location: 'Shopping Mall',
      address: 'City Mall, Level 2, Sector 8',
      staffAssigned: ['staff3', 'staff4'],
      status: 'operational',
      lastCleaned: '2024-01-15T11:00:00Z',
      cleaningFrequency: 'daily',
      facilities: ['Male', 'Female', 'Disabled Access', 'Baby Changing', 'Family Room'],
      capacity: 40,
      qrCode: 'CSG005E',
      coordinates: { lat: 28.6250, lng: 77.2150 }
    },
    {
      id: 'T006',
      name: 'Community Center Restroom',
      location: 'Community Center',
      address: 'Community Hall, Sector 15',
      staffAssigned: ['staff1'],
      status: 'out-of-order',
      lastCleaned: '2024-01-14T16:20:00Z',
      cleaningFrequency: 'daily',
      facilities: ['Male', 'Female', 'Disabled Access'],
      capacity: 12,
      qrCode: 'CSG006F',
      coordinates: { lat: 28.6180, lng: 77.2080 }
    },
    {
      id: 'T007',
      name: 'Hospital Area Restroom',
      location: 'Hospital Area',
      address: 'City Hospital, Ground Floor',
      staffAssigned: ['staff4'],
      status: 'operational',
      lastCleaned: '2024-01-15T12:15:00Z',
      cleaningFrequency: 'hourly',
      facilities: ['Male', 'Female', 'Disabled Access', 'Baby Changing', 'Medical Waste'],
      capacity: 18,
      qrCode: 'CSG007G',
      coordinates: { lat: 28.6350, lng: 77.2250 }
    },
    {
      id: 'T008',
      name: 'School Zone Restroom',
      location: 'School Zone',
      address: 'Primary School Campus, Sector 20',
      staffAssigned: ['staff3'],
      status: 'operational',
      lastCleaned: '2024-01-15T08:45:00Z',
      cleaningFrequency: 'daily',
      facilities: ['Male', 'Female', 'Child-Friendly'],
      capacity: 10,
      qrCode: 'CSG008H',
      coordinates: { lat: 28.6120, lng: 77.2020 }
    }
  ]);

  const getToiletById = (id: string) => {
    return toilets.find(toilet => toilet.id === id);
  };

  const getToiletsByStatus = (status: 'operational' | 'maintenance' | 'out-of-order') => {
    return toilets.filter(toilet => toilet.status === status);
  };

  const getToiletsByStaff = (staffId: string) => {
    return toilets.filter(toilet => toilet.staffAssigned.includes(staffId));
  };

  const addToilet = (toilet: Omit<Toilet, 'id'>) => {
    const newId = `T${String(toilets.length + 1).padStart(3, '0')}`;
    const newToilet: Toilet = {
      ...toilet,
      id: newId
    };
    setToilets(prev => [...prev, newToilet]);
  };

  const updateToilet = (id: string, updatedToilet: Partial<Omit<Toilet, 'id'>>) => {
    setToilets(prev => 
      prev.map(toilet => 
        toilet.id === id ? { ...toilet, ...updatedToilet } : toilet
      )
    );
  };

  const updateToiletStatus = (id: string, status: 'operational' | 'maintenance' | 'out-of-order') => {
    setToilets(prev => 
      prev.map(toilet => 
        toilet.id === id ? { ...toilet, status } : toilet
      )
    );
  };

  const assignStaffToToilet = (toiletId: string, staffId: string) => {
    setToilets(prev => 
      prev.map(toilet => 
        toilet.id === toiletId && !toilet.staffAssigned.includes(staffId)
          ? { ...toilet, staffAssigned: [...toilet.staffAssigned, staffId] }
          : toilet
      )
    );
  };

  const removeStaffFromToilet = (toiletId: string, staffId: string) => {
    setToilets(prev => 
      prev.map(toilet => 
        toilet.id === toiletId
          ? { ...toilet, staffAssigned: toilet.staffAssigned.filter(id => id !== staffId) }
          : toilet
      )
    );
  };

  return (
    <ToiletContext.Provider value={{
      toilets,
      getToiletById,
      getToiletsByStatus,
      getToiletsByStaff,
      addToilet,
      updateToilet,
      updateToiletStatus,
      assignStaffToToilet,
      removeStaffFromToilet
    }}>
      {children}
    </ToiletContext.Provider>
  );
};
