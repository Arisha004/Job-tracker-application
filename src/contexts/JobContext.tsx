import React, { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import { JobApplication } from '@/types/job';

interface ImportedJobData {
  [key: string]: unknown;
}

interface ParsedFileData {
  [key: string]: unknown;
}

interface JobState {
  jobs: JobApplication[];
  loading: boolean;
}

type JobAction =
  | { type: 'SET_JOBS'; payload: JobApplication[] }
  | { type: 'ADD_JOB'; payload: JobApplication }
  | { type: 'UPDATE_JOB'; payload: JobApplication }
  | { type: 'DELETE_JOB'; payload: string }
  | { type: 'SET_LOADING'; payload: boolean };

const initialState: JobState = {
  jobs: [],
  loading: false,
};

const jobReducer = (state: JobState, action: JobAction): JobState => {
  switch (action.type) {
    case 'SET_JOBS':
      return { ...state, jobs: action.payload };
    case 'ADD_JOB':
      return { ...state, jobs: [...state.jobs, action.payload] };
    case 'UPDATE_JOB':
      return {
        ...state,
        jobs: state.jobs.map(job =>
          job.id === action.payload.id ? action.payload : job
        ),
      };
    case 'DELETE_JOB':
      return {
        ...state,
        jobs: state.jobs.filter(job => job.id !== action.payload),
      };
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    default:
      return state;
  }
};

interface JobContextType extends JobState {
  addJob: (job: Omit<JobApplication, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateJob: (job: JobApplication) => void;
  deleteJob: (id: string) => void;
  getJobById: (id: string) => JobApplication | undefined;
  exportJobs: () => void;
  importJobs: (file: File) => Promise<void>;
}

const JobContext = createContext<JobContextType | undefined>(undefined);

export const useJobContext = () => {
  const context = useContext(JobContext);
  if (!context) {
    throw new Error('useJobContext must be used within a JobProvider');
  }
  return context;
};

interface JobProviderProps {
  children: ReactNode;
}

export const JobProvider: React.FC<JobProviderProps> = ({ children }) => {
  const [state, dispatch] = useReducer(jobReducer, initialState);

  // Load jobs from localStorage on mount
  useEffect(() => {
    const savedJobs = localStorage.getItem('jobApplications');
    if (savedJobs) {
      try {
        const jobs = JSON.parse(savedJobs);
        console.log('Loaded jobs from localStorage:', jobs.length);
        dispatch({ type: 'SET_JOBS', payload: jobs });
      } catch (error) {
        console.error('Failed to parse saved jobs:', error);
      }
    }
  }, []);

  // Save jobs to localStorage whenever jobs change
  useEffect(() => {
    console.log('Saving jobs to localStorage:', state.jobs.length);
    localStorage.setItem('jobApplications', JSON.stringify(state.jobs));
  }, [state.jobs]);

  const addJob = (jobData: Omit<JobApplication, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newJob: JobApplication = {
      ...jobData,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    console.log('Adding job:', newJob);
dispatch({ type: 'ADD_JOB', payload: newJob });
  };

  const updateJob = (job: JobApplication) => {
    const updatedJob = {
      ...job,
      updatedAt: new Date().toISOString(),
    };
    dispatch({ type: 'UPDATE_JOB', payload: updatedJob });
  };

  const deleteJob = (id: string) => {
    dispatch({ type: 'DELETE_JOB', payload: id });
  };

  const getJobById = (id: string) => {
    console.log('Looking for job with ID:', id);
    console.log('Available jobs:', state.jobs.map(j => ({ id: j.id, title: j.jobTitle })));
    console.log('Total jobs in state:', state.jobs.length);
    const job = state.jobs.find(job => job.id === id);
    console.log('Found job:', job);
    return job;
  };

  const exportJobs = () => {
    const dataStr = JSON.stringify(state.jobs, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = `job-applications-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const mapToJobApplication = (item: ImportedJobData, index: number): JobApplication => {
    // Common field mappings for different formats
    const fieldMappings = {
      companyName: ['companyName', 'company', 'company_name', 'employer', 'organization', 'firm'],
      jobTitle: ['jobTitle', 'title', 'job_title', 'position', 'role', 'job'],
      status: ['status', 'application_status', 'stage', 'state'],
      applicationDate: ['applicationDate', 'dateApplied', 'date_applied', 'applied_date', 'date', 'created'],
      notes: ['notes', 'description', 'comments', 'memo', 'details', 'note']
    };

    const getValue = (obj: ImportedJobData, possibleKeys: string[]): string => {
      for (const key of possibleKeys) {
        if (obj[key] !== undefined && obj[key] !== null) {
          return String(obj[key]).trim();
        }
      }
      return '';
    };

    // Extract values using field mappings
    const companyName = getValue(item, fieldMappings.companyName) || `Company ${index + 1}`;
    const jobTitle = getValue(item, fieldMappings.jobTitle) || `Position ${index + 1}`;
    const status = getValue(item, fieldMappings.status);
    const applicationDate = getValue(item, fieldMappings.applicationDate);
    const notes = getValue(item, fieldMappings.notes);

    // Map status to valid values
    const mapStatus = (statusValue: string): JobApplication['status'] => {
      const normalized = statusValue.toLowerCase();
      if (normalized.includes('interview') || normalized.includes('phone') || normalized.includes('screen')) {
        return 'Interviewing';
      }
      if (normalized.includes('offer') || normalized.includes('accepted')) {
        return 'Offer';
      }
      if (normalized.includes('reject') || normalized.includes('declined') || normalized.includes('no')) {
        return 'Rejected';
      }
      return 'Applied';
    };

    // Parse and validate date
    const parseDate = (dateValue: string): string => {
      if (!dateValue) return new Date().toISOString().split('T')[0];
      
      try {
        const parsedDate = new Date(dateValue);
        if (isNaN(parsedDate.getTime())) {
          return new Date().toISOString().split('T')[0];
        }
        return parsedDate.toISOString().split('T')[0];
      } catch {
        return new Date().toISOString().split('T')[0];
      }
    };

    const jobId = item.id || crypto.randomUUID();
    console.log('Creating job with ID:', jobId, 'Company:', companyName, 'Title:', jobTitle);
    
    return {
      id: jobId,
      companyName,
      jobTitle,
      status: mapStatus(status),
      applicationDate: parseDate(applicationDate),
      notes,
      createdAt: item.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
  };

  const importJobs = async (file: File): Promise<void> => {
    console.log('Importing jobs from file:', file.name);
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const content = e.target?.result as string;
          const parsedData = JSON.parse(content);
          
          let jobsToImport: JobApplication[] = [];
          
          if (Array.isArray(parsedData)) {
            // Handle array of objects
            jobsToImport = parsedData
              .filter(item => typeof item === 'object' && item !== null)
              .map((item, index) => mapToJobApplication(item, index));
          } else if (typeof parsedData === 'object' && parsedData !== null) {
            // Handle single object or object with nested arrays
            
            // Check if it's a single job object
            if (parsedData.companyName || parsedData.company || parsedData.jobTitle || parsedData.title) {
              jobsToImport = [mapToJobApplication(parsedData, 0)];
            } else {
              // Look for arrays in the object properties
              const possibleArrayKeys = ['jobs', 'applications', 'data', 'items', 'records', 'results'];
              let foundArray = null;
              
              for (const key of possibleArrayKeys) {
                if (Array.isArray(parsedData[key])) {
                  foundArray = parsedData[key];
                  break;
                }
              }
              
              if (foundArray) {
                jobsToImport = foundArray
                  .filter(item => typeof item === 'object' && item !== null)
                  .map((item, index) => mapToJobApplication(item, index));
              } else {
                // Try to extract from all object values that are arrays
                const allArrays = Object.values(parsedData).filter(Array.isArray);
                if (allArrays.length > 0) {
                  const largestArray = allArrays.reduce((a, b) => a.length > b.length ? a : b) as ImportedJobData[];
                  jobsToImport = largestArray
                    .filter(item => typeof item === 'object' && item !== null)
                    .map((item, index) => mapToJobApplication(item, index));
                } else {
                  throw new Error('No suitable data found in JSON file');
                }
              }
            }
          } else {
            throw new Error('JSON file must contain an object or array');
          }
          
          if (jobsToImport.length === 0) {
            throw new Error('No valid job data found in the JSON file');
          }
          
          // Add each imported job individually to preserve existing jobs
          console.log('Jobs to import:', jobsToImport);
          jobsToImport.forEach(job => {
            console.log('Adding imported job with ID:', job.id);
            dispatch({ type: 'ADD_JOB', payload: job });
          });
          
          console.log('Import completed successfully');
          resolve();
        } catch (error) {
          if (error instanceof Error) {
            reject(error);
          } else {
            reject(new Error('Failed to parse JSON file. Please ensure it\'s a valid JSON format.'));
          }
        }
      };
      reader.onerror = () => reject(new Error('Failed to read file'));
      reader.readAsText(file);
    });
  };

  return (
    <JobContext.Provider
      value={{
        ...state,
        addJob,
        updateJob,
        deleteJob,
        getJobById,
        exportJobs,
        importJobs,
      }}
    >
      {children}
    </JobContext.Provider>
  );
};