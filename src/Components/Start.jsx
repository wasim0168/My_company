import React from 'react';
import { Link } from 'react-router-dom';

// title and text are optional
const Start = ({ title = 'Have a project in mind?', text }) => (
  <section className="mx-auto max-w-[640px] px-6 py-16 text-center">
    <h2 className="mb-3 text-[28px] font-bold">{title}</h2>
    {text && <p className="mb-6 text-gray-600">{text}</p>}
    <Link to="/contact" className="mt-3 inline-block rounded-md bg-indigo-600 px-5 py-3 text-[15px] font-semibold text-white hover:bg-indigo-800">
      Contact us
    </Link>
  </section>
);

export default Start;