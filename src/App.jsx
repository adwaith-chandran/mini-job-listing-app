import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CategoryFilters from './components/CategoryFilters';
import JobList from './components/JobList';
import JobModal from './components/JobModal';
import { MOCK_JOBS } from "./Data/jobsData";
import './App.css'; // Single central stylesheet

export default function App() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeJobModal, setActiveJobModal] = useState(null);
  const [appliedJobs, setAppliedJobs] = useState([]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setJobs(MOCK_JOBS);
      setLoading(false);
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  const filteredJobs = jobs.filter((job) => {
    const matchesSearch =
      job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.tags.some((tag) => tag.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesCategory = selectedCategory === 'All' || job.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const handleApply = (jobId) => {
    if (!appliedJobs.includes(jobId)) {
      setAppliedJobs([...appliedJobs, jobId]);
    }
  };

  const handleResetFilters = () => {
    setSearchTerm('');
    setSelectedCategory('All');
  };

  return (
    <div className="app-container">
      <Navbar />
      <Hero searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

      <main className="main-content">
        <CategoryFilters
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
        />

        <p className="results-count">
          Showing <span>{filteredJobs.length}</span> positions
        </p>

        <JobList
          jobs={filteredJobs}
          loading={loading}
          onSelectJob={setActiveJobModal}
          onApply={handleApply}
          appliedJobs={appliedJobs}
          onReset={handleResetFilters}
        />
      </main>

      {activeJobModal && (
        <JobModal
          job={activeJobModal}
          onClose={() => setActiveJobModal(null)}
          onApply={handleApply}
          isApplied={appliedJobs.includes(activeJobModal.id)}
        />
      )}

      <footer className="app-footer">
        <p>Mini Job Listing Application — Single Centralized Stylesheet.</p>
      </footer>
    </div>
  );
}