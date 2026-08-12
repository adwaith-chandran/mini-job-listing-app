import React from 'react';

const CATEGORIES = ['All', 'Development', 'Design', 'Marketing'];

export default function CategoryFilters({ selectedCategory, setSelectedCategory }) {
  return (
    <div className="category-bar">
      {CATEGORIES.map((cat) => (
        <button
          key={cat}
          onClick={() => setSelectedCategory(cat)}
          className={`category-btn ${selectedCategory === cat ? 'active' : ''}`}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}