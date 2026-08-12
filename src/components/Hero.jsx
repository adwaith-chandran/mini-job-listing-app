import React from 'react';
import { Search, Sparkles } from 'lucide-react';

export default function Hero({ searchTerm, setSearchTerm }) {
  return (
    <section className="hero-section">
      <div className="hero-container">
        <div className="hero-badge">
          <Sparkles size={14} />
          <span>Mini Job Listing Application</span>
        </div>
        <h1 className="hero-title">Explore Open Tech Positions</h1>
        <p className="hero-description">
          Search roles by title, skill tag, or tech stack in real-time.
        </p>

        <div className="search-wrapper">
          <div className="search-input-box">
            <Search className="search-icon" size={20} />
            <input
              type="text"
              placeholder="Search job title, skill, or company..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
            {searchTerm && (
              <button onClick={() => setSearchTerm('')} className="clear-button">
                Clear
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}