import { Link } from 'wouter';
import { Doctor } from '@/data/doctors';
import { StarRating } from './StarRating';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MapPin, Clock, DollarSign } from 'lucide-react';
import { motion } from 'framer-motion';

interface DoctorCardProps {
  doctor: Doctor;
  index?: number;
}

export function DoctorCard({ doctor, index = 0 }: DoctorCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
    >
      <Card className="h-full flex flex-col overflow-hidden bg-white/70 dark:bg-card/70 backdrop-blur-md border border-border shadow-lg hover:shadow-xl transition-all duration-300 group rounded-2xl" data-testid={`doctor-card-${doctor.id}`}>
        <div className="relative h-48 overflow-hidden bg-muted">
          <img 
            src={doctor.image} 
            alt={doctor.name} 
            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
          <div className="absolute top-3 right-3">
            <Badge variant="secondary" className="bg-white/90 dark:bg-black/90 backdrop-blur text-foreground font-semibold">
              <StarRating rating={doctor.rating} className="mr-1" />
              {doctor.rating} ({doctor.reviewCount})
            </Badge>
          </div>
        </div>
        
        <CardContent className="p-5 flex-grow">
          <div className="mb-2">
            <h3 className="font-serif font-bold text-xl text-foreground line-clamp-1">{doctor.name}</h3>
            <p className="text-primary font-medium text-sm">{doctor.specialization}</p>
          </div>
          
          <div className="space-y-2 mt-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              <span>{doctor.experience} Years Experience</span>
            </div>
            <div className="flex items-center gap-2 line-clamp-1">
              <MapPin className="w-4 h-4" />
              <span>{doctor.hospital}</span>
            </div>
            <div className="flex items-center gap-2">
              <DollarSign className="w-4 h-4" />
              <span>${doctor.consultationFee} Consultation Fee</span>
            </div>
          </div>
        </CardContent>
        
        <CardFooter className="p-5 pt-0 mt-auto flex flex-col gap-3">
          <Link href={`/doctors/${doctor.id}`} className="w-full">
            <Button variant="outline" className="w-full" data-testid={`btn-view-doctor-${doctor.id}`}>
              View Profile
            </Button>
          </Link>
          <Link href={`/book/${doctor.id}`} className="w-full">
            <Button className="w-full" data-testid={`btn-book-doctor-${doctor.id}`}>
              Book Appointment
            </Button>
          </Link>
        </CardFooter>
      </Card>
    </motion.div>
  );
}
