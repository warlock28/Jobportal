import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface JobFiltersProps {
  filters: {
    fullTime: boolean;
    partTime: boolean;
    contract: boolean;
    remote: boolean;
    experience: string;
    salary: string;
  };
  onFiltersChange: (filters: any) => void;
}

export default function JobFilters({ filters, onFiltersChange }: JobFiltersProps) {
  const handleCheckboxChange = (key: string, checked: boolean) => {
    onFiltersChange({
      ...filters,
      [key]: checked
    });
  };

  return (
    <Card className="sticky top-24">
      <CardContent className="p-6">
        <h3 className="text-lg font-semibold text-slate-800 mb-4">Filter Jobs</h3>
        
        <div className="space-y-6">
          <div>
            <Label className="block text-sm font-medium text-slate-700 mb-2">Job Type</Label>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="fullTime"
                  checked={filters.fullTime}
                  onCheckedChange={(checked) => handleCheckboxChange('fullTime', !!checked)}
                  data-testid="filter-full-time"
                />
                <Label htmlFor="fullTime" className="text-sm text-slate-600">Full-time</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="partTime"
                  checked={filters.partTime}
                  onCheckedChange={(checked) => handleCheckboxChange('partTime', !!checked)}
                  data-testid="filter-part-time"
                />
                <Label htmlFor="partTime" className="text-sm text-slate-600">Part-time</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="contract"
                  checked={filters.contract}
                  onCheckedChange={(checked) => handleCheckboxChange('contract', !!checked)}
                  data-testid="filter-contract"
                />
                <Label htmlFor="contract" className="text-sm text-slate-600">Contract</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="remote"
                  checked={filters.remote}
                  onCheckedChange={(checked) => handleCheckboxChange('remote', !!checked)}
                  data-testid="filter-remote"
                />
                <Label htmlFor="remote" className="text-sm text-slate-600">Remote</Label>
              </div>
            </div>
          </div>

          <div>
            <Label className="block text-sm font-medium text-slate-700 mb-2">Experience Level</Label>
            <Select value={filters.experience || "all"} onValueChange={(value) => onFiltersChange({ ...filters, experience: value === "all" ? "" : value })}>
              <SelectTrigger data-testid="filter-experience">
                <SelectValue placeholder="Any level" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Any level</SelectItem>
                <SelectItem value="entry">Entry Level</SelectItem>
                <SelectItem value="mid">Mid Level</SelectItem>
                <SelectItem value="senior">Senior Level</SelectItem>
                <SelectItem value="executive">Executive</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label className="block text-sm font-medium text-slate-700 mb-2">Salary Range</Label>
            <Select value={filters.salary || "all"} onValueChange={(value) => onFiltersChange({ ...filters, salary: value === "all" ? "" : value })}>
              <SelectTrigger data-testid="filter-salary">
                <SelectValue placeholder="Any salary" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Any salary</SelectItem>
                <SelectItem value="30k-50k">$30k - $50k</SelectItem>
                <SelectItem value="50k-75k">$50k - $75k</SelectItem>
                <SelectItem value="75k-100k">$75k - $100k</SelectItem>
                <SelectItem value="100k-150k">$100k - $150k</SelectItem>
                <SelectItem value="150k+">$150k+</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
