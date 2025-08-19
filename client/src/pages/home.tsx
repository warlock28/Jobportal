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
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-indigo-600 via-purple-600 to-blue-700 text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-10"></div>
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-20 left-20 w-72 h-72 bg-white opacity-5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-blue-300 opacity-5 rounded-full blur-3xl"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent" data-testid="hero-title">
            Find Your Dream Job in India
          </h1>
          <p className="text-xl md:text-2xl mb-12 text-blue-100 max-w-3xl mx-auto leading-relaxed" data-testid="hero-subtitle">
            Discover thousands of opportunities from India's top tech companies and startups
          </p>
          
          {/* Search Bar */}
          <div className="max-w-5xl mx-auto">
            <div className="flex flex-col md:flex-row gap-4 bg-white/95 backdrop-blur-sm p-6 rounded-2xl shadow-2xl border border-white/20">
              <div className="flex-1">
                <Input
                  type="text"
                  placeholder="Search for jobs, companies, or skills..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="text-slate-700 h-12 text-lg border-0 bg-gray-50 focus:bg-white transition-colors"
                  data-testid="search-input"
                />
              </div>
              <div className="flex-1">
                <Select value={locationFilter || "all"} onValueChange={(value) => setLocationFilter(value === "all" ? "" : value)}>
                  <SelectTrigger className="text-slate-700 h-12 text-lg border-0 bg-gray-50 focus:bg-white" data-testid="location-filter">
                    <SelectValue placeholder="Select location" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All locations</SelectItem>
                    <SelectItem value="Bangalore">🏙️ Bangalore, Karnataka</SelectItem>
                    <SelectItem value="Mumbai">🌊 Mumbai, Maharashtra</SelectItem>
                    <SelectItem value="Delhi">🏛️ Delhi NCR</SelectItem>
                    <SelectItem value="Hyderabad">💎 Hyderabad, Telangana</SelectItem>
                    <SelectItem value="Chennai">🌴 Chennai, Tamil Nadu</SelectItem>
                    <SelectItem value="Pune">🌿 Pune, Maharashtra</SelectItem>
                    <SelectItem value="Kolkata">🎭 Kolkata, West Bengal</SelectItem>
                    <SelectItem value="Gurgaon">🏢 Gurgaon, Haryana</SelectItem>
                    <SelectItem value="Remote">🌐 Remote</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 h-12 px-8 text-lg font-semibold shadow-lg hover:shadow-xl transition-all" data-testid="button-search">
                <Search className="w-5 h-5 mr-2" />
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
            <div className="flex justify-between items-center mb-8">
              <div>
                <h2 className="text-3xl font-bold bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent mb-2" data-testid="jobs-section-title">
                  💼 Latest Job Openings
                </h2>
                <p className="text-slate-600">Discover your next opportunity</p>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-indigo-600" data-testid="jobs-count">
                  {filteredJobs.length}
                </p>
                <p className="text-sm text-slate-500">jobs found</p>
              </div>
            </div>

            {isLoading ? (
              <div className="space-y-6">
                {[...Array(3)].map((_, i) => (
                  <div key={i} className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 animate-pulse border-0 shadow-xl">
                    <div className="flex items-start gap-4">
                      <div className="w-14 h-14 bg-gradient-to-br from-slate-200 to-slate-300 rounded-xl"></div>
                      <div className="flex-1">
                        <div className="h-6 bg-slate-200 rounded w-3/4 mb-3"></div>
                        <div className="h-5 bg-slate-200 rounded w-1/2 mb-4"></div>
                        <div className="h-20 bg-slate-200 rounded"></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : filteredJobs.length === 0 ? (
              <div className="text-center py-20">
                <div className="text-6xl mb-6">🔍</div>
                <h3 className="text-2xl font-bold text-slate-800 mb-4" data-testid="no-jobs-message">No jobs found</h3>
                <p className="text-slate-600 text-lg">Try adjusting your search criteria or filters</p>
              </div>
            ) : (
              <div className="space-y-6">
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
