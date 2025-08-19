import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import Header from "@/components/header";
import AddJobModal from "@/components/add-job-modal";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Plus, Briefcase, FileText, Users, Edit, Trash2, Eye, Check, X } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Job, Application } from "@shared/schema";

export default function Admin() {
  const [showAddJobModal, setShowAddJobModal] = useState(false);
  const [activeSection, setActiveSection] = useState<"jobs" | "applications">("jobs");
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: jobs = [], isLoading: jobsLoading } = useQuery<Job[]>({
    queryKey: ["/api/jobs"],
  });

  const { data: applications = [], isLoading: applicationsLoading } = useQuery<Application[]>({
    queryKey: ["/api/applications"],
  });

  const { data: stats = { totalJobs: 0, totalApplications: 0, newToday: 0 } } = useQuery<{
    totalJobs: number;
    totalApplications: number;
    newToday: number;
  }>({
    queryKey: ["/api/stats"],
  });

  const deleteJobMutation = useMutation({
    mutationFn: async (jobId: string) => {
      await apiRequest("DELETE", `/api/jobs/${jobId}`);
    },
    onSuccess: () => {
      toast({
        title: "Success",
        description: "Job post deleted successfully!",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/jobs"] });
      queryClient.invalidateQueries({ queryKey: ["/api/stats"] });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to delete job post.",
        variant: "destructive",
      });
    },
  });

  const updateApplicationStatusMutation = useMutation({
    mutationFn: async ({ id, status }: { id: string; status: string }) => {
      const response = await apiRequest("PATCH", `/api/applications/${id}/status`, { status });
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Success",
        description: "Application status updated successfully!",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/applications"] });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to update application status.",
        variant: "destructive",
      });
    },
  });

  const handleDeleteJob = (jobId: string) => {
    if (confirm("Are you sure you want to delete this job posting?")) {
      deleteJobMutation.mutate(jobId);
    }
  };

  const formatDate = (date: Date | null | undefined) => {
    if (!date) return 'Unknown';
    return new Date(date).toLocaleDateString();
  };

  const getJobTitle = (jobId: string) => {
    const job = jobs.find(j => j.id === jobId);
    return job?.title || "Unknown Job";
  };

  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case "pending": return "secondary";
      case "reviewed": return "default";
      case "rejected": return "destructive";
      default: return "secondary";
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Admin Sidebar */}
          <div className="lg:w-1/4">
            <Card className="sticky top-24">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-slate-800 mb-4">Admin Panel</h3>
                <nav className="space-y-2">
                  <Button
                    variant={activeSection === "jobs" ? "default" : "ghost"}
                    className="w-full justify-start"
                    onClick={() => setActiveSection("jobs")}
                    data-testid="nav-job-management"
                  >
                    <Briefcase className="w-4 h-4 mr-2" />
                    Job Management
                  </Button>
                  <Button
                    variant={activeSection === "applications" ? "default" : "ghost"}
                    className="w-full justify-start"
                    onClick={() => setActiveSection("applications")}
                    data-testid="nav-applications"
                  >
                    <FileText className="w-4 h-4 mr-2" />
                    Applications
                  </Button>
                </nav>
              </CardContent>
            </Card>
          </div>

          {/* Admin Content */}
          <div className="lg:w-3/4">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center">
                    <div className="p-3 bg-blue-100 rounded-lg">
                      <Briefcase className="w-6 h-6 text-primary" />
                    </div>
                    <div className="ml-4">
                      <p className="text-2xl font-bold text-slate-800" data-testid="stat-total-jobs">
                        {stats.totalJobs}
                      </p>
                      <p className="text-slate-600">Active Jobs</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center">
                    <div className="p-3 bg-green-100 rounded-lg">
                      <FileText className="w-6 h-6 text-success" />
                    </div>
                    <div className="ml-4">
                      <p className="text-2xl font-bold text-slate-800" data-testid="stat-total-applications">
                        {stats.totalApplications}
                      </p>
                      <p className="text-slate-600">Applications</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center">
                    <div className="p-3 bg-purple-100 rounded-lg">
                      <Users className="w-6 h-6 text-purple-600" />
                    </div>
                    <div className="ml-4">
                      <p className="text-2xl font-bold text-slate-800" data-testid="stat-new-today">
                        {stats.newToday}
                      </p>
                      <p className="text-slate-600">New Today</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Job Management Section */}
            {activeSection === "jobs" && (
              <div>
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-bold text-slate-800">Job Management</h2>
                  <Button onClick={() => setShowAddJobModal(true)} data-testid="button-add-job">
                    <Plus className="w-4 h-4 mr-2" />
                    Add New Job
                  </Button>
                </div>

                <Card>
                  <CardHeader>
                    <CardTitle>Posted Jobs</CardTitle>
                  </CardHeader>
                  <CardContent>
                    {jobsLoading ? (
                      <div className="text-center py-8">Loading jobs...</div>
                    ) : jobs.length === 0 ? (
                      <div className="text-center py-8">
                        <p className="text-slate-500" data-testid="no-jobs-message">No jobs posted yet.</p>
                      </div>
                    ) : (
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Job Title</TableHead>
                            <TableHead>Company</TableHead>
                            <TableHead>Location</TableHead>
                            <TableHead>Posted</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead>Actions</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {jobs.map((job) => (
                            <TableRow key={job.id} data-testid={`job-row-${job.id}`}>
                              <TableCell>
                                <div>
                                  <div className="font-medium">{job.title}</div>
                                  <div className="text-sm text-slate-500">{job.type}</div>
                                </div>
                              </TableCell>
                              <TableCell>{job.company}</TableCell>
                              <TableCell>{job.location}</TableCell>
                              <TableCell>{formatDate(job.postedDate)}</TableCell>
                              <TableCell>
                                <Badge variant="secondary">Active</Badge>
                              </TableCell>
                              <TableCell>
                                <div className="flex space-x-2">
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    className="text-primary hover:text-blue-700"
                                    data-testid={`button-edit-${job.id}`}
                                  >
                                    <Edit className="w-4 h-4" />
                                  </Button>
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    className="text-red-600 hover:text-red-800"
                                    onClick={() => handleDeleteJob(job.id)}
                                    disabled={deleteJobMutation.isPending}
                                    data-testid={`button-delete-${job.id}`}
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </Button>
                                </div>
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    )}
                  </CardContent>
                </Card>
              </div>
            )}

            {/* Applications Section */}
            {activeSection === "applications" && (
              <div>
                <h2 className="text-2xl font-bold text-slate-800 mb-6">Job Applications</h2>
                
                <Card>
                  <CardHeader>
                    <CardTitle>Recent Applications</CardTitle>
                  </CardHeader>
                  <CardContent>
                    {applicationsLoading ? (
                      <div className="text-center py-8">Loading applications...</div>
                    ) : applications.length === 0 ? (
                      <div className="text-center py-8">
                        <p className="text-slate-500" data-testid="no-applications-message">No applications received yet.</p>
                      </div>
                    ) : (
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Applicant</TableHead>
                            <TableHead>Job Position</TableHead>
                            <TableHead>Applied</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead>Actions</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {applications.map((application) => (
                            <TableRow key={application.id} data-testid={`application-row-${application.id}`}>
                              <TableCell>
                                <div className="flex items-center">
                                  <div className="h-10 w-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                                    <span className="text-white font-medium text-sm">
                                      {application.fullName.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()}
                                    </span>
                                  </div>
                                  <div className="ml-4">
                                    <div className="font-medium">{application.fullName}</div>
                                    <div className="text-sm text-slate-500">{application.email}</div>
                                  </div>
                                </div>
                              </TableCell>
                              <TableCell>{getJobTitle(application.jobId)}</TableCell>
                              <TableCell>{formatDate(application.appliedDate)}</TableCell>
                              <TableCell>
                                <Badge variant={getStatusBadgeVariant(application.status!)}>
                                  {application.status}
                                </Badge>
                              </TableCell>
                              <TableCell>
                                <div className="flex space-x-2">
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    className="text-primary hover:text-blue-700"
                                    data-testid={`button-view-application-${application.id}`}
                                  >
                                    <Eye className="w-4 h-4" />
                                  </Button>
                                  {application.status === "pending" && (
                                    <>
                                      <Button
                                        variant="ghost"
                                        size="sm"
                                        className="text-green-600 hover:text-green-800"
                                        onClick={() => updateApplicationStatusMutation.mutate({ 
                                          id: application.id, 
                                          status: "reviewed" 
                                        })}
                                        disabled={updateApplicationStatusMutation.isPending}
                                        data-testid={`button-approve-${application.id}`}
                                      >
                                        <Check className="w-4 h-4" />
                                      </Button>
                                      <Button
                                        variant="ghost"
                                        size="sm"
                                        className="text-red-600 hover:text-red-800"
                                        onClick={() => updateApplicationStatusMutation.mutate({ 
                                          id: application.id, 
                                          status: "rejected" 
                                        })}
                                        disabled={updateApplicationStatusMutation.isPending}
                                        data-testid={`button-reject-${application.id}`}
                                      >
                                        <X className="w-4 h-4" />
                                      </Button>
                                    </>
                                  )}
                                </div>
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    )}
                  </CardContent>
                </Card>
              </div>
            )}
          </div>
        </div>
      </div>

      <AddJobModal
        isOpen={showAddJobModal}
        onClose={() => setShowAddJobModal(false)}
      />
    </div>
  );
}
