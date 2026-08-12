import React from 'react';
import { Briefcase } from 'lucide-react';

export default function Navbar() {
  return (
    <header className="navbar-header">
      <div className="navbar-container">
        <div className="navbar-brand">
          <div className="navbar-icon">
            <Briefcase size={20} />
          </div>
          <span className="navbar-title">
            DevBoard<span className="brand-dot">.</span>
          </span>
        </div>
        <span className="navbar-badge">Day 10 Review Project</span>
      </div>
    </header>
  );
}