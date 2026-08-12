import React from 'react';
import { Building2 } from 'lucide-react';
import JobCard from './JobCard';

export default function JobList({ jobs, loading, onSelectJob, onApply, appliedJobs, onReset }) {
  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p className="loading-text">Fetching active job listings...</p>
      </div>
    );
  }

  if (jobs.length === 0) {
    return (
      <div className="empty-state">
        <Building2 size={48} className="empty-icon" />
        <h3 className="empty-title">No jobs match your search</h3>
        <p className="empty-sub">Try searching with a different keyword or category filter.</p>
        <button onClick={onReset} className="reset-btn">
          Reset Filters
        </button>
      </div>
    );
  }

  return (
    <div className="job-grid">
      {jobs.map((job) => (
        <JobCard
          key={job.id}
          job={job}
          onSelectJob={onSelectJob}
          onApply={onApply}
          isApplied={appliedJobs.includes(job.id)}
        />
      ))}
    </div>
  );
}