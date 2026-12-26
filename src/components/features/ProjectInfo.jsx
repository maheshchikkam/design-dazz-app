import React from 'react';

const ProjectInfo = ({ location, category, year }) => {
  const formattedCategory = category
    ? category.charAt(0).toUpperCase() + category.slice(1)
    : 'Interior Design';

  return (
    <div className="bg-white rounded-lg shadow p-6 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 sm:divide-x sm:divide-secondary">
      <div className="sm:pr-4">
        <p className="text-xs font-semibold uppercase tracking-wider text-brown/60 mb-1">
          Location
        </p>
        <p className="text-base font-medium text-brown">{location || '—'}</p>
      </div>
      <div className="sm:px-4">
        <p className="text-xs font-semibold uppercase tracking-wider text-brown/60 mb-1">
          Category
        </p>
        <p className="text-base font-medium text-brown">{formattedCategory}</p>
      </div>
      <div className="sm:pl-4">
        <p className="text-xs font-semibold uppercase tracking-wider text-brown/60 mb-1">Year</p>
        <p className="text-base font-medium text-brown">{year || '—'}</p>
      </div>
    </div>
  );
};

export default ProjectInfo;
