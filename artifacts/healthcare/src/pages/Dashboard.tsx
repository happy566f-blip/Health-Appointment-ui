import { useEffect } from 'react';
import { useLocation } from 'wouter';
import { useAppContext } from '@/context/AppContext';
import { DashboardSidebar } from '@/components/DashboardSidebar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Calendar, Clock, MapPin, CheckCircle2, XCircle } from 'lucide-react';
import { format, parseISO } from 'date-fns';

export default function Dashboard() {
  const { user, appointments, cancelAppointment } = useAppContext();
  const [location, setLocation] = useLocation();

  useEffect(() => {
    if (!user) {
      setLocation('/login?redirect=/dashboard');
    }
  }, [user, setLocation]);

  if (!user) return null;

  const currentTab = new URLSearchParams(window.location.search).get('tab') || 'appointments';

  const upcomingAppointments = appointments
    .filter(app => app.status === 'upcoming')
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  const pastAppointments = appointments
    .filter(app => app.status !== 'upcoming')
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const renderStatusBadge = (status: string) => {
    switch (status) {
      case 'upcoming':
        return <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100 dark:bg-blue-900/30 dark:text-blue-400 border-blue-200">Upcoming</Badge>;
      case 'completed':
        return <Badge className="bg-green-100 text-green-700 hover:bg-green-100 dark:bg-green-900/30 dark:text-green-400 border-green-200"><CheckCircle2 className="w-3 h-3 mr-1"/> Completed</Badge>;
      case 'cancelled':
        return <Badge variant="destructive" className="bg-red-100 text-red-700 hover:bg-red-100 dark:bg-red-900/30 dark:text-red-400 border-red-200"><XCircle className="w-3 h-3 mr-1"/> Cancelled</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const AppointmentCard = ({ app }: { app: typeof appointments[0] }) => (
    <Card className="mb-4 border-border hover:shadow-md transition-shadow">
      <CardContent className="p-6">
        <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <h3 className="font-bold text-lg">{app.doctorName}</h3>
              {renderStatusBadge(app.status)}
            </div>
            <p className="text-primary text-sm font-medium mb-3">{app.doctorSpecialization}</p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span>{format(parseISO(app.date), 'MMMM d, yyyy')}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span>{app.timeSlot}</span>
              </div>
              <div className="flex items-center gap-2 sm:col-span-2">
                <MapPin className="w-4 h-4" />
                <span>Patient: {app.patientName}</span>
              </div>
            </div>
          </div>
          
          {app.status === 'upcoming' && (
            <div className="flex shrink-0">
              <Button 
                variant="outline" 
                className="text-destructive border-destructive hover:bg-destructive hover:text-destructive-foreground"
                onClick={() => cancelAppointment(app.id)}
                data-testid={`btn-cancel-appt-${app.id}`}
              >
                Cancel Appointment
              </Button>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="container mx-auto px-4 py-8 min-h-screen">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="md:col-span-1">
          <DashboardSidebar />
        </div>
        
        <div className="md:col-span-3">
          <h1 className="text-3xl font-serif font-bold mb-8">
            {currentTab === 'appointments' && 'Upcoming Appointments'}
            {currentTab === 'history' && 'Appointment History'}
            {currentTab === 'profile' && 'Patient Profile'}
            {currentTab === 'settings' && 'Account Settings'}
          </h1>

          {currentTab === 'appointments' && (
            <div>
              {upcomingAppointments.length === 0 ? (
                <Card className="bg-muted/30 border-dashed">
                  <CardContent className="flex flex-col items-center justify-center py-16 text-center">
                    <Calendar className="w-16 h-16 text-muted-foreground/30 mb-4" />
                    <h3 className="text-xl font-medium mb-2">No Upcoming Appointments</h3>
                    <p className="text-muted-foreground mb-6">You don't have any scheduled appointments.</p>
                    <Button onClick={() => setLocation('/doctors')}>Find a Doctor</Button>
                  </CardContent>
                </Card>
              ) : (
                <div className="space-y-4">
                  {upcomingAppointments.map(app => <AppointmentCard key={app.id} app={app} />)}
                </div>
              )}
            </div>
          )}

          {currentTab === 'history' && (
            <div>
              {pastAppointments.length === 0 ? (
                <Card className="bg-muted/30 border-dashed">
                  <CardContent className="flex flex-col items-center justify-center py-16 text-center">
                    <Clock className="w-16 h-16 text-muted-foreground/30 mb-4" />
                    <h3 className="text-xl font-medium mb-2">No Appointment History</h3>
                    <p className="text-muted-foreground">Your past appointments will appear here.</p>
                  </CardContent>
                </Card>
              ) : (
                <div className="space-y-4">
                  {pastAppointments.map(app => <AppointmentCard key={app.id} app={app} />)}
                </div>
              )}
            </div>
          )}

          {(currentTab === 'profile' || currentTab === 'settings') && (
            <Card>
              <CardContent className="py-16 text-center text-muted-foreground">
                <p>This section is under construction.</p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
