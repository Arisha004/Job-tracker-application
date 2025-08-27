export interface JobApplication {
  id: string;
  companyName: string;
  jobTitle: string;
  status: 'Applied' | 'Interviewing' | 'Offer' | 'Rejected';
  applicationDate: string;
  notes: string;
  createdAt: string;
  updatedAt: string;
}

export type JobStatus = JobApplication['status'];