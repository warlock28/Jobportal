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
    <Card className="hover:shadow-md transition-shadow cursor-pointer" data-testid={`job-card-${job.id}`}>
      <CardContent className="p-6">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between">
          <div className="flex-1">
            <div className="flex items-start gap-4">
              <div className={`w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 ${getGradientClass(job.company)}`}>
                <span className="text-white font-bold text-lg">
                  {getCompanyInitials(job.company)}
                </span>
              </div>
              
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-slate-800 hover:text-primary transition-colors" data-testid={`job-title-${job.id}`}>
                  {job.title}
                </h3>
                <p className="text-slate-600 font-medium" data-testid={`job-company-${job.id}`}>{job.company}</p>
                <p className="text-slate-500 text-sm flex items-center mt-1">
                  <MapPin className="w-4 h-4 mr-1" />
                  <span data-testid={`job-location-${job.id}`}>{job.location}</span>
                  <span className="mx-2">•</span>
                  <span data-testid={`job-type-${job.id}`}>{job.type}</span>
                  <span className="mx-2">•</span>
                  <span data-testid={`job-posted-${job.id}`}>{formatDate(job.postedDate)}</span>
                </p>
              </div>
            </div>
            
            <p className="text-slate-600 mt-3 line-clamp-2" data-testid={`job-description-${job.id}`}>
              {job.description}
            </p>
            
            {skills.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-4">
                {skills.map((skill, index) => (
                  <span key={index} className="px-3 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full">
                    {skill}
                  </span>
                ))}
              </div>
            )}
          </div>
          
          <div className="mt-4 md:mt-0 md:ml-6 flex flex-col items-end">
            <p className="text-xl font-bold text-slate-800" data-testid={`job-salary-${job.id}`}>{job.salary}</p>
            <Button 
              onClick={() => onViewDetails(job)}
              className="mt-3"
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
