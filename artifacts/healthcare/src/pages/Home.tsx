import { Link } from 'wouter';
import { motion } from 'framer-motion';
import { SearchBar } from '@/components/SearchBar';
import { DoctorCard } from '@/components/DoctorCard';
import { doctors, specializations } from '@/data/doctors';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { CheckCircle2, HeartPulse, Activity, Stethoscope } from 'lucide-react';

export default function Home() {
  const featuredDoctors = doctors.slice(0, 4);
  const featuredServices = [
    { title: 'Primary Care', icon: Stethoscope, desc: 'Comprehensive medical care for all ages' },
    { title: 'Specialist Consults', icon: Activity, desc: 'Connect with top-rated medical specialists' },
    { title: 'Heart Health', icon: HeartPulse, desc: 'Advanced cardiac care and monitoring' },
    { title: 'Health Checks', icon: CheckCircle2, desc: 'Preventive full-body checkups' }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-background z-[-1]" />
        
        <div className="container mx-auto px-4 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto mb-12"
          >
            <h1 className="text-5xl md:text-6xl font-serif font-bold tracking-tight text-foreground mb-6">
              Premium Healthcare,<br className="hidden md:block" />
              <span className="text-primary">At Your Fingertips</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8">
              Book appointments with the best doctors in your city. Experience seamless, reliable, and personalized medical care.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <SearchBar />
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-serif font-bold mb-4">Our Services</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">Providing world-class healthcare solutions tailored to your needs</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredServices.map((service, idx) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <Card className="h-full bg-card hover:shadow-md transition-shadow border-border/50">
                  <CardContent className="p-6 flex flex-col items-center text-center">
                    <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                      <service.icon className="w-8 h-8 text-primary" />
                    </div>
                    <h3 className="text-lg font-semibold mb-2">{service.title}</h3>
                    <p className="text-sm text-muted-foreground">{service.desc}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Doctors Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-serif font-bold mb-4">Top Rated Specialists</h2>
              <p className="text-muted-foreground">Book appointments with our highly experienced and patient-recommended doctors.</p>
            </div>
            <Link href="/doctors" className="mt-4 md:mt-0">
              <Button variant="outline" className="gap-2">View All Doctors</Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredDoctors.map((doctor, idx) => (
              <DoctorCard key={doctor.id} doctor={doctor} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* Specializations Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-serif font-bold mb-4">Find by Specialization</h2>
            <p className="text-primary-foreground/80">Browse specialists across various medical fields</p>
          </div>
          
          <div className="flex flex-wrap justify-center gap-4">
            {specializations.map((spec) => (
              <Link key={spec} href={`/doctors?specialization=${spec}`}>
                <Button variant="secondary" className="rounded-full bg-white/10 hover:bg-white/20 border-white/20 text-white backdrop-blur-sm">
                  {spec}
                </Button>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
