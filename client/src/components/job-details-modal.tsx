import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Job, insertApplicationSchema } from "@shared/schema";
import { z } from "zod";
import { MapPin, Check, Heart, Calendar, Home, GraduationCap, Send } from "lucide-react";

interface JobDetailsModalProps {
  job: Job | null;
  isOpen: boolean;
  onClose: () => void;
}

const applicationFormSchema = insertApplicationSchema.extend({
  jobId: z.string(),
});

type ApplicationFormData = z.infer<typeof applicationFormSchema>;

export default function JobDetailsModal({ job, isOpen, onClose }: JobDetailsModalProps) {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const form = useForm<ApplicationFormData>({
    resolver: zodResolver(applicationFormSchema),
    defaultValues: {
      jobId: job?.id || "",
      fullName: "",
      email: "",
      phone: "",
      experience: "",
      coverLetter: "",
      resume: "",
    },
  });

  const applyMutation = useMutation({
    mutationFn: async (data: ApplicationFormData) => {
      const response = await apiRequest("POST", "/api/applications", data);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Application Submitted",
        description: "Your application has been submitted successfully!",
      });
      form.reset();
      onClose();
      queryClient.invalidateQueries({ queryKey: ["/api/applications"] });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to submit application. Please try again.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: ApplicationFormData) => {
    if (job) {
      applyMutation.mutate({ ...data, jobId: job.id });
    }
  };

  if (!job) return null;

  const getCompanyInitials = (company: string) => {
    return company.split(' ').map(word => word[0]).join('').slice(0, 2).toUpperCase();
  };

  const requirements = job.requirements ? job.requirements.split('\n').filter(req => req.trim()) : [];
  const skills = job.skills ? job.skills.split(',').map(s => s.trim()) : [];

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto" data-testid="job-details-modal">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-slate-800" data-testid="modal-job-title">
            {job.title}
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-6">
          {/* Job Info */}
          <div className="flex items-start gap-4">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center flex-shrink-0">
              <span className="text-white font-bold text-xl">
                {getCompanyInitials(job.company)}
              </span>
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-semibold text-slate-800" data-testid="modal-job-company">{job.company}</h3>
              <p className="text-slate-600 flex items-center mt-1">
                <MapPin className="w-4 h-4 mr-2" />
                <span data-testid="modal-job-location">{job.location}</span>
                <span className="mx-3">•</span>
                <span data-testid="modal-job-type">{job.type}</span>
              </p>
              <p className="text-2xl font-bold text-primary mt-2" data-testid="modal-job-salary">{job.salary}</p>
            </div>
          </div>

          {/* Job Description */}
          <div>
            <h4 className="text-lg font-semibold text-slate-800 mb-3">Job Description</h4>
            <div className="text-slate-600 space-y-3">
              <p data-testid="modal-job-description">{job.description}</p>
            </div>
          </div>

          {/* Requirements */}
          {requirements.length > 0 && (
            <div>
              <h4 className="text-lg font-semibold text-slate-800 mb-3">Requirements</h4>
              <ul className="text-slate-600 space-y-2">
                {requirements.map((requirement, index) => (
                  <li key={index} className="flex items-start" data-testid={`requirement-${index}`}>
                    <Check className="w-4 h-4 text-success mr-3 mt-0.5 flex-shrink-0" />
                    {requirement}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Skills */}
          {skills.length > 0 && (
            <div>
              <h4 className="text-lg font-semibold text-slate-800 mb-3">Required Skills</h4>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill, index) => (
                  <span key={index} className="px-3 py-1 bg-primary/10 text-primary text-sm font-medium rounded-full">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Benefits */}
          <div>
            <h4 className="text-lg font-semibold text-slate-800 mb-3">Benefits</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center text-slate-600">
                <Heart className="w-4 h-4 text-red-500 mr-3" />
                <span>Health, dental, and vision insurance</span>
              </div>
              <div className="flex items-center text-slate-600">
                <Calendar className="w-4 h-4 text-blue-500 mr-3" />
                <span>Flexible PTO policy</span>
              </div>
              <div className="flex items-center text-slate-600">
                <Home className="w-4 h-4 text-green-500 mr-3" />
                <span>Remote work options</span>
              </div>
              <div className="flex items-center text-slate-600">
                <GraduationCap className="w-4 h-4 text-purple-500 mr-3" />
                <span>Learning & development budget</span>
              </div>
            </div>
          </div>

          {/* Apply Form */}
          <div className="bg-slate-50 rounded-xl p-6">
            <h4 className="text-lg font-semibold text-slate-800 mb-4">Apply for this Position</h4>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4" data-testid="application-form">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="fullName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Full Name</FormLabel>
                        <FormControl>
                          <Input {...field} data-testid="input-full-name" />
                        </FormControl>
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email</FormLabel>
                        <FormControl>
                          <Input type="email" {...field} data-testid="input-email" />
                        </FormControl>
                      </FormItem>
                    )}
                  />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Phone</FormLabel>
                        <FormControl>
                          <Input type="tel" {...field} data-testid="input-phone" />
                        </FormControl>
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="experience"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Experience Level</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger data-testid="select-experience">
                              <SelectValue placeholder="Select experience" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="junior">Junior (1-3 years)</SelectItem>
                            <SelectItem value="mid">Mid-level (3-5 years)</SelectItem>
                            <SelectItem value="senior">Senior (5+ years)</SelectItem>
                          </SelectContent>
                        </Select>
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="resume"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Resume/CV URL or Upload Link</FormLabel>
                      <FormControl>
                        <Input 
                          {...field} 
                          value={field.value || ""}
                          placeholder="https://drive.google.com/file/d/... or portfolio link"
                          data-testid="input-resume" 
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="coverLetter"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Cover Letter</FormLabel>
                      <FormControl>
                        <Textarea 
                          rows={4} 
                          {...field} 
                          value={field.value || ""}
                          placeholder="Tell us why you're interested in this position..."
                          data-testid="textarea-cover-letter"
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />

                <div className="flex justify-end space-x-4">
                  <Button type="button" variant="outline" onClick={onClose} data-testid="button-cancel">
                    Cancel
                  </Button>
                  <Button 
                    type="submit" 
                    disabled={applyMutation.isPending}
                    data-testid="button-submit-application"
                  >
                    <Send className="w-4 h-4 mr-2" />
                    {applyMutation.isPending ? "Submitting..." : "Submit Application"}
                  </Button>
                </div>
              </form>
            </Form>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
