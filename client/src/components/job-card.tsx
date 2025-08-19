import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin } from "lucide-react";
import { Job } from "@shared/schema";

interface JobCardProps {
  job: Job;
  onViewDetails: (job: Job) => void;
}

export default function JobCard({ job, onViewDetails }: JobCardProps) {
  const getCompanyInitials = (company: string) => {
    return company.split(' ').map(word => word[0]).join('').slice(0, 2).toUpperCase();
  };

  const getGradientClass = (company: string) => {
    const gradients = [
      'bg-gradient-to-br from-blue-500 to-purple-600',
      'bg-gradient-to-br from-green-500 to-teal-600',
      'bg-gradient-to-br from-purple-500 to-pink-600',
      'bg-gradient-to-br from-orange-500 to-red-600',
      'bg-gradient-to-br from-cyan-500 to-blue-600',
    ];
    const index = company.length % gradients.length;
    return gradients[index];
  };

  const formatDate = (date: Date | null | undefined) => {
    if (!date) return 'Recently';
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - new Date(date).getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) return '1 day ago';
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.ceil(diffDays / 7)} week${Math.ceil(diffDays / 7) > 1 ? 's' : ''} ago`;
    return `${Math.ceil(diffDays / 30)} month${Math.ceil(diffDays / 30) > 1 ? 's' : ''} ago`;
  };

  const skills = job.skills ? job.skills.split(',').map(s => s.trim()).slice(0, 3) : [];

  return (
    <Card className="hover:shadow-xl hover:scale-[1.02] transition-all duration-300 cursor-pointer border-0 bg-white/80 backdrop-blur-sm" data-testid={`job-card-${job.id}`}>
      <CardContent className="p-6">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between">
          <div className="flex-1">
            <div className="flex items-start gap-4">
              <div className={`w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg ${getGradientClass(job.company)}`}>
                <span className="text-white font-bold text-xl">
                  {getCompanyInitials(job.company)}
                </span>
              </div>
              
              <div className="flex-1">
                <h3 className="text-xl font-bold text-slate-800 hover:text-indigo-600 transition-colors mb-1" data-testid={`job-title-${job.id}`}>
                  {job.title}
                </h3>
                <p className="text-slate-700 font-semibold text-lg" data-testid={`job-company-${job.id}`}>{job.company}</p>
                <div className="flex flex-wrap items-center gap-3 mt-2 text-sm text-slate-600">
                  <span className="flex items-center bg-slate-100 px-2 py-1 rounded-full">
                    <MapPin className="w-3 h-3 mr-1" />
                    <span data-testid={`job-location-${job.id}`}>{job.location}</span>
                  </span>
                  <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full font-medium" data-testid={`job-type-${job.id}`}>
                    {job.type.charAt(0).toUpperCase() + job.type.slice(1)}
                  </span>
                  <span className="text-slate-500" data-testid={`job-posted-${job.id}`}>{formatDate(job.postedDate)}</span>
                </div>
              </div>
            </div>
            
            <p className="text-slate-600 mt-3 line-clamp-2" data-testid={`job-description-${job.id}`}>
              {job.description}
            </p>
            
            {skills.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-4">
                {skills.map((skill, index) => (
                  <span key={index} className="px-3 py-1 bg-gradient-to-r from-indigo-100 to-purple-100 text-indigo-700 text-xs font-semibold rounded-full border border-indigo-200">
                    {skill}
                  </span>
                ))}
              </div>
            )}
          </div>
          
          <div className="mt-6 md:mt-0 md:ml-6 flex flex-col items-end">
            <div className="text-right mb-3">
              <p className="text-2xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent" data-testid={`job-salary-${job.id}`}>
                {job.salary}
              </p>
              <p className="text-xs text-slate-500 font-medium">Per Annum</p>
            </div>
            <Button 
              onClick={() => onViewDetails(job)}
              className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-semibold px-6 py-2 rounded-xl shadow-lg hover:shadow-xl transition-all"
              data-testid={`button-view-details-${job.id}`}
            >
              View Details
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
