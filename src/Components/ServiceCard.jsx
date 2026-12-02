import React from 'react';

const ServiceCard = ({ title, text, features, children }) => (
  <div className="rounded-lg border border-gray-200 bg-white p-5">
    <h3 className="mb-2 text-[17px] font-bold text-gray-900">{title}</h3>
    {text && <p className="leading-relaxed text-gray-600">{text}</p>}
    {features && features.length > 0 && (
      <p className="mt-2.5 text-sm leading-relaxed text-gray-600">{features.join(' · ')}</p>
    )}
    {children}
  </div>
);

export default ServiceCard;