import React from 'react';
import { X } from 'lucide-react';

export default function JobModal({ job, onClose, onApply, isApplied }) {
  if (!job) return null;

  return (
    <div className="modal-backdrop">
      <div className="modal-card">
        <div className="modal-header">
          <div>
            <span className="modal-category">{job.category}</span>
            <h2 className="modal-title">{job.title}</h2>
            <p className="modal-subtitle">{job.company} • {job.location}</p>
          </div>
          <button onClick={onClose} className="modal-close-btn">
            <X size={20} />
          </button>
        </div>

        <div className="modal-body">
          <h3 className="section-heading">Overview</h3>
          <p className="modal-description">{job.description}</p>
          
          <h3 className="section-heading pt-3">Requirements</h3>
          <ul className="requirements-list">
            {job.requirements.map((req, idx) => (
              <li key={idx} className="requirement-item">
                <span className="bullet">•</span>
                <span>{req}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="modal-footer">
          <button onClick={onClose} className="modal-cancel-btn">
            Close
          </button>
          <button
            onClick={() => {
              onApply(job.id);
              onClose();
            }}
            className="modal-confirm-btn"
          >
            {isApplied ? 'Already Applied' : 'Confirm Application'}
          </button>
        </div>
      </div>
    </div>
  );
}