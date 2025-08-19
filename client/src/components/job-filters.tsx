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
    <Card className="sticky top-24 border-0 bg-white/80 backdrop-blur-sm shadow-xl">
      <CardContent className="p-6">
        <h3 className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-6">🔍 Filter Jobs</h3>
        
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
                <SelectItem value="3-5">₹3,00,000 - ₹5,00,000</SelectItem>
                <SelectItem value="5-8">₹5,00,000 - ₹8,00,000</SelectItem>
                <SelectItem value="8-12">₹8,00,000 - ₹12,00,000</SelectItem>
                <SelectItem value="12-18">₹12,00,000 - ₹18,00,000</SelectItem>
                <SelectItem value="18-25">₹18,00,000 - ₹25,00,000</SelectItem>
                <SelectItem value="25+">₹25,00,000+</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
