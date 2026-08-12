import React from 'react';
import { Building2, MapPin, DollarSign, Clock, ChevronRight, CheckCircle } from 'lucide-react';

export default function JobCard({ job, onSelectJob, onApply, isApplied }) {
  return (
    <div className="job-card">
      <div className="job-card-header">
        <div className="job-card-title-group">
          <h2 className="job-card-title" onClick={() => onSelectJob(job)}>
            {job.title}
          </h2>
          <p className="job-card-company">
            <Building2 size={15} />
            <span>{job.company}</span>
          </p>
        </div>
        <span className="job-type-pill">{job.type}</span>
      </div>

      <div className="job-meta-list">
        <div className="job-meta-item">
          <MapPin size={14} />
          <span>{job.location}</span>
        </div>
        <div className="job-meta-item">
          <DollarSign size={14} />
          <span>{job.salary}</span>
        </div>
        <div className="job-meta-item">
          <Clock size={14} />
          <span>{job.posted}</span>
        </div>
      </div>

      <p className="job-card-description">{job.description}</p>

      <div className="job-card-footer">
        <div className="job-tags">
          {job.tags.map((tag) => (
            <span key={tag} className="tag-pill">{tag}</span>
          ))}
        </div>

        <div className="job-actions">
          <button className="details-btn" onClick={() => onSelectJob(job)}>
            <span>View Details</span>
            <ChevronRight size={14} />
          </button>

          <button
            onClick={() => onApply(job.id)}
            disabled={isApplied}
            className={`apply-btn ${isApplied ? 'applied' : ''}`}
          >
            {isApplied ? (
              <>
                <CheckCircle size={13} />
                <span>Applied</span>
              </>
            ) : (
              <span>Apply Now</span>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}