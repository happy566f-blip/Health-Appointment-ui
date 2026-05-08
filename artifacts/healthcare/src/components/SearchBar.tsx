import { useState } from 'react';
import { Search, MapPin } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { specializations } from '@/data/doctors';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useLocation } from 'wouter';

export function SearchBar() {
  const [, setLocation] = useLocation();
  const [search, setSearch] = useState('');
  const [specialization, setSpecialization] = useState('all');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (search) params.append('q', search);
    if (specialization && specialization !== 'all') params.append('specialization', specialization);
    
    setLocation(`/doctors?${params.toString()}`);
  };

  return (
    <div className="w-full max-w-4xl mx-auto bg-white/80 dark:bg-card/80 backdrop-blur-xl p-2 rounded-2xl shadow-xl border border-border">
      <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-2">
        <div className="relative flex-1 flex items-center">
          <Search className="absolute left-3 text-muted-foreground w-5 h-5" />
          <Input 
            placeholder="Search doctors, clinics, hospitals..." 
            className="pl-10 h-12 border-none bg-transparent shadow-none focus-visible:ring-0 text-base"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            data-testid="search-input"
          />
        </div>
        
        <div className="hidden md:block w-px h-8 bg-border my-auto"></div>
        
        <div className="relative flex-1 flex items-center min-w-[200px]">
          <MapPin className="absolute left-3 text-muted-foreground w-5 h-5 z-10" />
          <Select value={specialization} onValueChange={setSpecialization}>
            <SelectTrigger className="pl-10 h-12 border-none bg-transparent shadow-none focus:ring-0 text-base w-full" data-testid="specialization-select">
              <SelectValue placeholder="Specialization" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Specializations</SelectItem>
              {specializations.map((spec) => (
                <SelectItem key={spec} value={spec}>{spec}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        
        <Button type="submit" size="lg" className="h-12 px-8 rounded-xl" data-testid="search-submit">
          Search
        </Button>
      </form>
    </div>
  );
}
