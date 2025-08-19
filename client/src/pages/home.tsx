import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import Header from "@/components/header";
import JobCard from "@/components/job-card";
import JobFilters from "@/components/job-filters";
import JobDetailsModal from "@/components/job-details-modal";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search } from "lucide-react";
import { Job } from "@shared/schema";

export default function Home() {
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [locationFilter, setLocationFilter] = useState("");
  const [filters, setFilters] = useState({
    fullTime: false,
    partTime: false,
    contract: false,
    remote: false,
    experience: "",
    salary: "",
  });

  const { data: jobs = [], isLoading } = useQuery<Job[]>({
    queryKey: ["/api/jobs"],
  });

  const filteredJobs = jobs.filter(job => {
    // Search filter
    if (searchQuery && !job.title.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !job.company.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false;
    }

    // Location filter
    if (locationFilter && locationFilter !== "all" && !job.location.toLowerCase().includes(locationFilter.toLowerCase())) {
      return false;
    }

    // Job type filters
    const typeMatches = 
      (!filters.fullTime && !filters.partTime && !filters.contract && !filters.remote) ||
      (filters.fullTime && job.type === "full-time") ||
      (filters.partTime && job.type === "part-time") ||
      (filters.contract && job.type === "contract") ||
      (filters.remote && job.type === "remote");

    if (!typeMatches) return false;

    // Experience filter
    if (filters.experience && filters.experience !== "all" && job.experience !== filters.experience) {
      return false;
    }

    return true;
  });

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary to-blue-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6" data-testid="hero-title">Find Your Dream Job</h1>
          <p className="text-xl md:text-2xl mb-8 text-blue-100" data-testid="hero-subtitle">
            Discover thousands of opportunities from top companies
          </p>
          
          {/* Search Bar */}
          <div className="max-w-4xl mx-auto">
            <div className="flex flex-col md:flex-row gap-4 bg-white p-4 rounded-xl shadow-lg">
              <div className="flex-1">
                <Input
                  type="text"
                  placeholder="Job title, keywords..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="text-slate-700"
                  data-testid="search-input"
                />
              </div>
              <div className="flex-1">
                <Select value={locationFilter || "all"} onValueChange={(value) => setLocationFilter(value === "all" ? "" : value)}>
                  <SelectTrigger className="text-slate-700" data-testid="location-filter">
                    <SelectValue placeholder="Select location" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All locations</SelectItem>
                    <SelectItem value="New York">New York, NY</SelectItem>
                    <SelectItem value="San Francisco">San Francisco, CA</SelectItem>
                    <SelectItem value="Los Angeles">Los Angeles, CA</SelectItem>
                    <SelectItem value="Chicago">Chicago, IL</SelectItem>
                    <SelectItem value="Remote">Remote</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button className="bg-primary hover:bg-blue-700" data-testid="button-search">
                <Search className="w-4 h-4 mr-2" />
                Search Jobs
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Job Listings Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <div className="lg:w-1/4">
            <JobFilters filters={filters} onFiltersChange={setFilters} />
          </div>

          {/* Job Cards */}
          <div className="lg:w-3/4">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-slate-800" data-testid="jobs-section-title">
                Latest Job Openings
              </h2>
              <p className="text-slate-600" data-testid="jobs-count">
                <span>{filteredJobs.length}</span> jobs found
              </p>
            </div>

            {isLoading ? (
              <div className="space-y-4">
                {[...Array(3)].map((_, i) => (
                  <div key={i} className="bg-white rounded-xl p-6 animate-pulse">
                    <div className="h-4 bg-slate-200 rounded w-3/4 mb-2"></div>
                    <div className="h-4 bg-slate-200 rounded w-1/2 mb-4"></div>
                    <div className="h-16 bg-slate-200 rounded"></div>
                  </div>
                ))}
              </div>
            ) : filteredJobs.length === 0 ? (
              <div className="text-center py-12">
                <div className="text-slate-400 mb-4">
                  <Search className="w-16 h-16 mx-auto" />
                </div>
                <h3 className="text-xl font-semibold text-slate-600 mb-2" data-testid="no-jobs-message">
                  No jobs found
                </h3>
                <p className="text-slate-500">
                  Try adjusting your search criteria or filters to find more opportunities.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredJobs.map((job) => (
                  <JobCard
                    key={job.id}
                    job={job}
                    onViewDetails={setSelectedJob}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      <JobDetailsModal
        job={selectedJob}
        isOpen={!!selectedJob}
        onClose={() => setSelectedJob(null)}
      />
    </div>
  );
}
