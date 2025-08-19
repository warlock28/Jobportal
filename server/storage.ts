import { type Job, type InsertJob, type Application, type InsertApplication } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Jobs
  getJobs(): Promise<Job[]>;
  getJob(id: string): Promise<Job | undefined>;
  createJob(job: InsertJob): Promise<Job>;
  updateJob(id: string, job: Partial<InsertJob>): Promise<Job | undefined>;
  deleteJob(id: string): Promise<boolean>;
  
  // Applications
  getApplications(): Promise<Application[]>;
  getApplicationsByJobId(jobId: string): Promise<Application[]>;
  getApplication(id: string): Promise<Application | undefined>;
  createApplication(application: InsertApplication): Promise<Application>;
  updateApplicationStatus(id: string, status: string): Promise<Application | undefined>;
}

export class MemStorage implements IStorage {
  private jobs: Map<string, Job>;
  private applications: Map<string, Application>;

  constructor() {
    this.jobs = new Map();
    this.applications = new Map();
    
    // Add some initial sample jobs
    this.initializeSampleData();
  }

  private async initializeSampleData() {
    const sampleJobs = [
      {
        title: "Senior Frontend Developer",
        company: "TechCorp Inc.",
        location: "San Francisco, CA",
        type: "full-time",
        salary: "$120k - $150k",
        experience: "senior",
        description: "We're looking for an experienced Frontend Developer to join our growing team. You'll work with React, TypeScript, and modern web technologies to build amazing user experiences.",
        requirements: "5+ years of experience with React.js and TypeScript\nStrong understanding of modern CSS and responsive design\nExperience with state management (Redux, Context API)\nKnowledge of testing frameworks (Jest, React Testing Library)\nBachelor's degree in Computer Science or related field",
        skills: "React, TypeScript, Node.js"
      },
      {
        title: "UX/UI Designer",
        company: "DesignStudio Pro",
        location: "New York, NY",
        type: "full-time",
        salary: "$85k - $110k",
        experience: "mid",
        description: "Join our creative team as a UX/UI Designer. You'll design intuitive interfaces and create exceptional user experiences for web and mobile applications.",
        requirements: "3+ years of UX/UI design experience\nProficiency in Figma, Adobe XD, and Sketch\nStrong portfolio demonstrating design thinking\nExperience with user research and testing\nKnowledge of HTML/CSS basics",
        skills: "Figma, Adobe XD, Prototyping"
      },
      {
        title: "Full Stack Engineer",
        company: "StartupHub",
        location: "Remote",
        type: "full-time",
        salary: "$90k - $130k",
        experience: "mid",
        description: "Remote opportunity for a Full Stack Engineer to work on cutting-edge projects using modern technologies. Great benefits and flexible working hours.",
        requirements: "4+ years of full-stack development experience\nProficiency in React and Node.js\nDatabase design experience (MongoDB, PostgreSQL)\nExperience with cloud platforms (AWS, Google Cloud)\nStrong problem-solving skills",
        skills: "React, Node.js, MongoDB, AWS"
      }
    ];

    for (const jobData of sampleJobs) {
      await this.createJob(jobData);
    }
  }

  async getJobs(): Promise<Job[]> {
    return Array.from(this.jobs.values()).sort((a, b) => 
      new Date(b.postedDate!).getTime() - new Date(a.postedDate!).getTime()
    );
  }

  async getJob(id: string): Promise<Job | undefined> {
    return this.jobs.get(id);
  }

  async createJob(insertJob: InsertJob): Promise<Job> {
    const id = randomUUID();
    const job: Job = {
      ...insertJob,
      id,
      postedDate: new Date(),
      requirements: insertJob.requirements || "",
      skills: insertJob.skills || "",
    };
    this.jobs.set(id, job);
    return job;
  }

  async updateJob(id: string, jobData: Partial<InsertJob>): Promise<Job | undefined> {
    const existing = this.jobs.get(id);
    if (!existing) return undefined;
    
    const updated: Job = { ...existing, ...jobData };
    this.jobs.set(id, updated);
    return updated;
  }

  async deleteJob(id: string): Promise<boolean> {
    const deleted = this.jobs.delete(id);
    // Also delete related applications
    const relatedApplications = Array.from(this.applications.entries())
      .filter(([_, app]) => app.jobId === id);
    
    for (const [appId] of relatedApplications) {
      this.applications.delete(appId);
    }
    
    return deleted;
  }

  async getApplications(): Promise<Application[]> {
    return Array.from(this.applications.values()).sort((a, b) => 
      new Date(b.appliedDate!).getTime() - new Date(a.appliedDate!).getTime()
    );
  }

  async getApplicationsByJobId(jobId: string): Promise<Application[]> {
    return Array.from(this.applications.values())
      .filter(app => app.jobId === jobId)
      .sort((a, b) => new Date(b.appliedDate!).getTime() - new Date(a.appliedDate!).getTime());
  }

  async getApplication(id: string): Promise<Application | undefined> {
    return this.applications.get(id);
  }

  async createApplication(insertApplication: InsertApplication): Promise<Application> {
    const id = randomUUID();
    const application: Application = {
      ...insertApplication,
      id,
      status: "pending",
      appliedDate: new Date(),
      coverLetter: insertApplication.coverLetter || "",
      resume: insertApplication.resume || "",
    };
    this.applications.set(id, application);
    return application;
  }

  async updateApplicationStatus(id: string, status: string): Promise<Application | undefined> {
    const existing = this.applications.get(id);
    if (!existing) return undefined;
    
    const updated: Application = { ...existing, status };
    this.applications.set(id, updated);
    return updated;
  }
}

export const storage = new MemStorage();
