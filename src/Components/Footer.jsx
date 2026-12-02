import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => (
  <footer className="border-t border-gray-200 bg-white">
    <div className="mx-auto flex max-w-[1080px] flex-col gap-2 px-6 py-7 text-sm text-gray-600 sm:flex-row sm:justify-between">
      <span>© Resicode Solutions</span>
      <Link to="/terms" className="text-gray-900 hover:text-indigo-600">
        Terms
      </Link>
    </div>
  </footer>
);

export default Footer;
