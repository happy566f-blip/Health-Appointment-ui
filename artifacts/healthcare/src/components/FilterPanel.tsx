import { specializations } from '@/data/doctors';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Separator } from '@/components/ui/separator';

interface FilterPanelProps {
  selectedSpecializations: string[];
  onSpecializationChange: (specs: string[]) => void;
  minRating: number;
  onRatingChange: (rating: number) => void;
}

export function FilterPanel({ 
  selectedSpecializations, 
  onSpecializationChange,
  minRating,
  onRatingChange
}: FilterPanelProps) {

  const handleSpecToggle = (spec: string, checked: boolean) => {
    if (checked) {
      onSpecializationChange([...selectedSpecializations, spec]);
    } else {
      onSpecializationChange(selectedSpecializations.filter(s => s !== spec));
    }
  };

  return (
    <Card className="bg-card border-border sticky top-24" data-testid="filter-panel">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg">Filters</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <h4 className="font-medium mb-3 text-sm text-muted-foreground uppercase tracking-wider">Specialization</h4>
          <div className="space-y-2.5">
            {specializations.map((spec) => (
              <div key={spec} className="flex items-center space-x-2">
                <Checkbox 
                  id={`spec-${spec}`} 
                  checked={selectedSpecializations.includes(spec)}
                  onCheckedChange={(checked) => handleSpecToggle(spec, checked as boolean)}
                  data-testid={`filter-spec-${spec.toLowerCase().replace(/\s+/g, '-')}`}
                />
                <Label htmlFor={`spec-${spec}`} className="text-sm font-normal cursor-pointer leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                  {spec}
                </Label>
              </div>
            ))}
          </div>
        </div>

        <Separator />

        <div>
          <h4 className="font-medium mb-3 text-sm text-muted-foreground uppercase tracking-wider">Minimum Rating</h4>
          <RadioGroup 
            value={minRating.toString()} 
            onValueChange={(val) => onRatingChange(Number(val))}
            className="space-y-2.5"
          >
            {[0, 4, 4.5, 4.8].map((rating) => (
              <div key={`rating-${rating}`} className="flex items-center space-x-2">
                <RadioGroupItem value={rating.toString()} id={`rating-${rating}`} data-testid={`filter-rating-${rating}`} />
                <Label htmlFor={`rating-${rating}`} className="text-sm font-normal cursor-pointer">
                  {rating === 0 ? "Any Rating" : `${rating}+ Stars`}
                </Label>
              </div>
            ))}
          </RadioGroup>
        </div>
      </CardContent>
    </Card>
  );
}
