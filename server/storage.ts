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
        company: "TechNova Solutions",
        location: "Bangalore, Karnataka",
        type: "full-time",
        salary: "₹15,00,000 - ₹25,00,000",
        experience: "senior",
        description: "Join India's leading tech company as a Senior Frontend Developer. Work with cutting-edge React, TypeScript, and modern web technologies to build world-class user experiences for millions of users.",
        requirements: "5+ years of experience with React.js and TypeScript\nStrong understanding of modern CSS and responsive design\nExperience with state management (Redux, Zustand)\nKnowledge of testing frameworks (Jest, React Testing Library)\nBachelor's degree in Computer Science or related field",
        skills: "React, TypeScript, Next.js"
      },
      {
        title: "UX/UI Designer",
        company: "Design Craft India",
        location: "Mumbai, Maharashtra",
        type: "full-time",
        salary: "₹8,00,000 - ₹15,00,000",
        experience: "mid",
        description: "Shape the future of digital experiences as a UX/UI Designer. Create intuitive interfaces and exceptional user experiences for web and mobile applications used by millions across India.",
        requirements: "3+ years of UX/UI design experience\nProficiency in Figma, Adobe XD, and Sketch\nStrong portfolio demonstrating design thinking\nExperience with user research and testing\nKnowledge of HTML/CSS basics",
        skills: "Figma, Adobe XD, Prototyping"
      },
      {
        title: "Full Stack Engineer",
        company: "InnovateTech Hub",
        location: "Hyderabad, Telangana",
        type: "full-time",
        salary: "₹12,00,000 - ₹20,00,000",
        experience: "mid",
        description: "Exciting opportunity for a Full Stack Engineer to work on revolutionary projects using modern technologies. Join our dynamic team with excellent benefits and flexible working hours.",
        requirements: "4+ years of full-stack development experience\nProficiency in React and Node.js\nDatabase design experience (MongoDB, PostgreSQL)\nExperience with cloud platforms (AWS, Azure)\nStrong problem-solving skills",
        skills: "React, Node.js, MongoDB, AWS"
      },
      {
        title: "DevOps Engineer",
        company: "CloudTech Systems",
        location: "Pune, Maharashtra",
        type: "full-time",
        salary: "₹10,00,000 - ₹18,00,000",
        experience: "mid",
        description: "Lead cloud infrastructure and DevOps initiatives at a rapidly growing tech company. Work with containerization, CI/CD pipelines, and modern cloud technologies.",
        requirements: "3+ years of DevOps experience\nExperience with Docker, Kubernetes\nKnowledge of AWS/Azure cloud platforms\nCI/CD pipeline setup and management\nStrong scripting skills (Python, Bash)",
        skills: "Docker, Kubernetes, AWS, Jenkins"
      },
      {
        title: "Data Scientist",
        company: "AI Solutions India",
        location: "Chennai, Tamil Nadu",
        type: "full-time",
        salary: "₹12,00,000 - ₹22,00,000",
        experience: "senior",
        description: "Join our AI team as a Data Scientist to work on machine learning models and data analytics solutions that impact millions of users across India and globally.",
        requirements: "4+ years of data science experience\nProficiency in Python, R, SQL\nExperience with ML frameworks (TensorFlow, PyTorch)\nStrong statistical analysis skills\nMaster's degree in Data Science or related field",
        skills: "Python, Machine Learning, TensorFlow"
      },
      {
        title: "Mobile App Developer",
        company: "MobileFirst Tech",
        location: "Gurgaon, Haryana",
        type: "full-time",
        salary: "₹8,00,000 - ₹16,00,000",
        experience: "mid",
        description: "Build amazing mobile experiences for Android and iOS platforms. Work with Flutter/React Native to create cross-platform applications used by millions.",
        requirements: "3+ years of mobile development experience\nProficiency in Flutter or React Native\nExperience with native Android/iOS development\nKnowledge of mobile UI/UX best practices\nPublished apps on Play Store/App Store",
        skills: "Flutter, React Native, Android, iOS"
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
