import { useState, useEffect } from 'react';
import { useLocation } from 'wouter';
import { motion } from 'framer-motion';
import { FilterPanel } from '@/components/FilterPanel';
import { DoctorCard } from '@/components/DoctorCard';
import { SearchBar } from '@/components/SearchBar';
import { doctors } from '@/data/doctors';

export default function DoctorsListing() {
  const [location] = useLocation();
  const searchParams = new URLSearchParams(window.location.search);
  const querySpec = searchParams.get('specialization');
  const querySearch = searchParams.get('q');

  const [selectedSpecs, setSelectedSpecs] = useState<string[]>(querySpec ? [querySpec] : []);
  const [minRating, setMinRating] = useState<number>(0);
  const [filteredDoctors, setFilteredDoctors] = useState(doctors);

  useEffect(() => {
    let result = doctors;

    // Filter by search query
    if (querySearch) {
      const q = querySearch.toLowerCase();
      result = result.filter(d => 
        d.name.toLowerCase().includes(q) || 
        d.specialization.toLowerCase().includes(q) ||
        d.hospital.toLowerCase().includes(q)
      );
    }

    // Filter by specializations
    if (selectedSpecs.length > 0) {
      result = result.filter(d => selectedSpecs.includes(d.specialization));
    }

    // Filter by minimum rating
    if (minRating > 0) {
      result = result.filter(d => d.rating >= minRating);
    }

    setFilteredDoctors(result);
  }, [selectedSpecs, minRating, querySearch]);

  // Update selected specs when URL changes
  useEffect(() => {
    if (querySpec && !selectedSpecs.includes(querySpec)) {
      setSelectedSpecs([querySpec]);
    }
  }, [querySpec]);

  return (
    <div className="container mx-auto px-4 py-8 min-h-screen">
      <div className="mb-8">
        <h1 className="text-3xl font-serif font-bold mb-6">Find a Doctor</h1>
        <SearchBar />
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        <aside className="w-full md:w-64 lg:w-72 shrink-0">
          <FilterPanel 
            selectedSpecializations={selectedSpecs}
            onSpecializationChange={setSelectedSpecs}
            minRating={minRating}
            onRatingChange={setMinRating}
          />
        </aside>

        <main className="flex-1">
          <div className="mb-6 flex justify-between items-center">
            <p className="text-muted-foreground font-medium">
              Showing <span className="text-foreground font-bold">{filteredDoctors.length}</span> doctors
            </p>
          </div>

          {filteredDoctors.length === 0 ? (
            <div className="text-center py-20 bg-card rounded-2xl border border-border">
              <h3 className="text-xl font-semibold mb-2">No doctors found</h3>
              <p className="text-muted-foreground">Try adjusting your filters or search criteria.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredDoctors.map((doctor, idx) => (
                <DoctorCard key={doctor.id} doctor={doctor} index={idx} />
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
