import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { toast } from 'sonner';

export interface User {
  id: string;
  name: string;
  email: string;
}

export interface Appointment {
  id: string;
  doctorId: string;
  doctorName: string;
  doctorSpecialization: string;
  patientName: string;
  age: string;
  gender: string;
  date: string;
  timeSlot: string;
  problem: string;
  status: 'upcoming' | 'completed' | 'cancelled';
  bookedAt: string;
}

interface AppContextType {
  user: User | null;
  login: (user: User) => void;
  logout: () => void;
  appointments: Appointment[];
  bookAppointment: (appointment: Omit<Appointment, 'id' | 'status' | 'bookedAt'>) => void;
  cancelAppointment: (id: string) => void;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  useEffect(() => {
    const storedUser = localStorage.getItem('healthcare_user');
    if (storedUser) setUser(JSON.parse(storedUser));

    const storedAppointments = localStorage.getItem('healthcare_appointments');
    if (storedAppointments) setAppointments(JSON.parse(storedAppointments));

    const storedTheme = localStorage.getItem('healthcare_theme') as 'light' | 'dark' | null;
    if (storedTheme) {
      setTheme(storedTheme);
      if (storedTheme === 'dark') document.documentElement.classList.add('dark');
    } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setTheme('dark');
      document.documentElement.classList.add('dark');
    }
  }, []);

  const login = (userData: User) => {
    setUser(userData);
    localStorage.setItem('healthcare_user', JSON.stringify(userData));
    toast.success('Successfully logged in!');
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('healthcare_user');
    toast.info('Logged out successfully.');
  };

  const bookAppointment = (appointmentData: Omit<Appointment, 'id' | 'status' | 'bookedAt'>) => {
    const newAppointment: Appointment = {
      ...appointmentData,
      id: Math.random().toString(36).substring(2, 9),
      status: 'upcoming',
      bookedAt: new Date().toISOString()
    };
    
    const updatedAppointments = [...appointments, newAppointment];
    setAppointments(updatedAppointments);
    localStorage.setItem('healthcare_appointments', JSON.stringify(updatedAppointments));
    toast.success('Appointment booked successfully!');
  };

  const cancelAppointment = (id: string) => {
    const updatedAppointments = appointments.map(app => 
      app.id === id ? { ...app, status: 'cancelled' as const } : app
    );
    setAppointments(updatedAppointments);
    localStorage.setItem('healthcare_appointments', JSON.stringify(updatedAppointments));
    toast.success('Appointment cancelled.');
  };

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem('healthcare_theme', newTheme);
    if (newTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  return (
    <AppContext.Provider value={{
      user, login, logout, appointments, bookAppointment, cancelAppointment, theme, toggleTheme
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
}
