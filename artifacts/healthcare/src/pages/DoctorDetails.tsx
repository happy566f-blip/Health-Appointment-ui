import { useParams, Link } from 'wouter';
import { useState, useEffect } from 'react';
import { doctors } from '@/data/doctors';
import { Loader } from '@/components/Loader';
import { StarRating } from '@/components/StarRating';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MapPin, Clock, DollarSign, Award, ChevronLeft } from 'lucide-react';
import { AppointmentForm } from '@/components/AppointmentForm';
import NotFound from './not-found';

export default function DoctorDetails() {
  const { id } = useParams<{ id: string }>();
  const [loading, setLoading] = useState(true);
  
  const doctor = doctors.find(d => d.id === id);

  useEffect(() => {
    // Simulate slight loading delay for realism
    const timer = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(timer);
  }, [id]);

  if (loading) return <Loader />;
  if (!doctor) return <NotFound />;

  return (
    <div className="container mx-auto px-4 py-8 pb-20">
      <Link href="/doctors" className="inline-flex items-center text-muted-foreground hover:text-primary mb-6 transition-colors">
        <ChevronLeft className="w-4 h-4 mr-1" />
        Back to Doctors
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          {/* Main Profile Card */}
          <Card className="overflow-hidden border-border bg-card">
            <div className="md:flex">
              <div className="w-full md:w-1/3 lg:w-2/5 h-64 md:h-auto relative">
                <img 
                  src={doctor.image} 
                  alt={doctor.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 md:p-8 flex-1 flex flex-col justify-center">
                <Badge variant="secondary" className="w-fit mb-3">{doctor.specialization}</Badge>
                <h1 className="text-3xl font-serif font-bold mb-2">{doctor.name}</h1>
                <div className="flex items-center gap-2 mb-4">
                  <StarRating rating={doctor.rating} />
                  <span className="text-sm font-medium text-muted-foreground">
                    {doctor.rating} ({doctor.reviewCount} reviews)
                  </span>
                </div>
                
                <div className="space-y-3 text-sm text-muted-foreground">
                  <div className="flex items-center gap-3">
                    <Award className="w-5 h-5 text-primary" />
                    <span>{doctor.experience} Years Experience</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <MapPin className="w-5 h-5 text-primary" />
                    <span>{doctor.hospital}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <DollarSign className="w-5 h-5 text-primary" />
                    <span>${doctor.consultationFee} Consultation Fee</span>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          {/* About Section */}
          <Card className="border-border bg-card">
            <CardContent className="p-6 md:p-8">
              <h2 className="text-2xl font-serif font-bold mb-4">About Dr. {doctor.name.split(' ')[1] || doctor.name}</h2>
              <p className="text-muted-foreground leading-relaxed">
                {doctor.bio}
              </p>
            </CardContent>
          </Card>

          {/* Reviews Section */}
          <Card className="border-border bg-card">
            <CardContent className="p-6 md:p-8">
              <h2 className="text-2xl font-serif font-bold mb-6">Patient Reviews</h2>
              {doctor.reviews.length > 0 ? (
                <div className="space-y-6">
                  {doctor.reviews.map((review, idx) => (
                    <div key={idx} className="border-b border-border last:border-0 pb-6 last:pb-0">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-semibold">{review.patientName}</h4>
                        <span className="text-sm text-muted-foreground">{review.date}</span>
                      </div>
                      <StarRating rating={review.rating} className="mb-3" />
                      <p className="text-muted-foreground italic">"{review.comment}"</p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-muted-foreground">No reviews yet.</p>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Booking Sidebar */}
        <div className="lg:col-span-1">
          <div className="sticky top-24">
            <Card className="border-border bg-card border-primary/20 shadow-xl">
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-4">Schedule a Visit</h3>
                <div className="mb-6">
                  <p className="text-sm text-muted-foreground mb-2">Available Today:</p>
                  <div className="flex flex-wrap gap-2">
                    {doctor.availableSlots.slice(0, 4).map(slot => (
                      <Badge key={slot} variant="outline" className="px-3 py-1 text-sm font-normal bg-muted/50">
                        {slot}
                      </Badge>
                    ))}
                    {doctor.availableSlots.length > 4 && (
                      <Badge variant="outline" className="px-3 py-1 text-sm font-normal bg-muted/50">
                        +{doctor.availableSlots.length - 4} more
                      </Badge>
                    )}
                  </div>
                </div>
                <Link href={`/book/${doctor.id}`}>
                  <Button className="w-full h-12 text-lg" size="lg">
                    Book Appointment
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
