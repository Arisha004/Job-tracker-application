import React from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Building, Calendar, Eye, Trash2 } from 'lucide-react';
import { JobApplication } from '@/types/job';
import { useJobContext } from '@/contexts/JobContext';
import { toast } from 'sonner';

interface JobCardProps {
  job: JobApplication;
}

const JobCard: React.FC<JobCardProps> = ({ job }) => {
  const { deleteJob } = useJobContext();

  const getStatusColor = (status: JobApplication['status']) => {
    switch (status) {
      case 'Applied':
        return 'bg-blue-100 text-blue-800';
      case 'Interviewing':
        return 'bg-yellow-100 text-yellow-800';
      case 'Offer':
        return 'bg-green-100 text-green-800';
      case 'Rejected':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const handleDelete = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (window.confirm('Are you sure you want to delete this job application?')) {
      deleteJob(job.id);
      toast.success('Job application deleted successfully');
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <Card className="hover:shadow-md transition-shadow cursor-pointer">
      <Link to={`/job/${job.id}`}>
        <CardHeader className="pb-2">
          <div className="flex justify-between items-start">
            <div className="space-y-1">
              <h3 className="font-semibold text-lg text-gray-900 line-clamp-1">
                {job.jobTitle}
              </h3>
              <div className="flex items-center text-gray-600 text-sm">
                <Building className="h-4 w-4 mr-1" />
                <span className="line-clamp-1">{job.companyName}</span>
              </div>
            </div>
            <Badge className={getStatusColor(job.status)}>
              {job.status}
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex justify-between items-center">
            <div className="flex items-center text-gray-500 text-sm">
              <Calendar className="h-4 w-4 mr-1" />
              <span>Applied: {formatDate(job.applicationDate)}</span>
            </div>
            <div className="flex space-x-1">
              <Button
                variant="ghost"
                size="sm"
                asChild
                className="text-blue-600 hover:text-blue-700 hover:bg-blue-50"
              >
                <Link to={`/job/${job.id}`}>
                  <Eye className="h-4 w-4" />
                </Link>
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleDelete}
                className="text-red-600 hover:text-red-700 hover:bg-red-50"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
          {job.notes && (
            <p className="text-gray-600 text-sm mt-2 line-clamp-2">
              {job.notes}
            </p>
          )}
        </CardContent>
      </Link>
    </Card>
  );
};

export default JobCard;