import { useParams, Link, useLocation } from 'wouter';
import { useState, useEffect } from 'react';
import { doctors } from '@/data/doctors';
import { Loader } from '@/components/Loader';
import { AppointmentForm } from '@/components/AppointmentForm';
import { useAppContext } from '@/context/AppContext';
import { ChevronLeft } from 'lucide-react';
import NotFound from './not-found';
import { Card, CardContent } from '@/components/ui/card';

export default function AppointmentBooking() {
  const { doctorId } = useParams<{ doctorId: string }>();
  const [loading, setLoading] = useState(true);
  const { user } = useAppContext();
  const [, setLocation] = useLocation();
  
  const doctor = doctors.find(d => d.id === doctorId);

  useEffect(() => {
    // Require login
    if (!user) {
      setLocation('/login?redirect=/book/' + doctorId);
      return;
    }

    const timer = setTimeout(() => setLoading(false), 300);
    return () => clearTimeout(timer);
  }, [id, user, setLocation, doctorId]);

  if (!user) return null; // Will redirect
  if (loading) return <Loader />;
  if (!doctor) return <NotFound />;

  return (
    <div className="container mx-auto px-4 py-8 pb-20">
      <div className="max-w-4xl mx-auto">
        <Link href={`/doctors/${doctor.id}`} className="inline-flex items-center text-muted-foreground hover:text-primary mb-6 transition-colors">
          <ChevronLeft className="w-4 h-4 mr-1" />
          Back to Doctor Profile
        </Link>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-1">
            <Card className="border-border bg-card sticky top-24">
              <CardContent className="p-6 text-center">
                <div className="w-32 h-32 mx-auto rounded-full overflow-hidden mb-4 border-4 border-muted">
                  <img src={doctor.image} alt={doctor.name} className="w-full h-full object-cover" />
                </div>
                <h3 className="font-serif font-bold text-lg">{doctor.name}</h3>
                <p className="text-primary text-sm font-medium mb-4">{doctor.specialization}</p>
                <div className="text-left text-sm space-y-2 mt-4 border-t border-border pt-4">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Consultation Fee</span>
                    <span className="font-semibold">${doctor.consultationFee}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Hospital</span>
                    <span className="font-medium text-right ml-4 line-clamp-1">{doctor.hospital}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
          
          <div className="md:col-span-2">
            <AppointmentForm doctor={doctor} />
          </div>
        </div>
      </div>
    </div>
  );
}
