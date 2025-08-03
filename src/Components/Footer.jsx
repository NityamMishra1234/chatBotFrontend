// src/components/Footer.jsx
import React from 'react';

const Footer = () => {
  return (
    <footer className="w-full text-center py-4 bg-gray-100 text-gray-600 mt-auto">
      © {new Date().getFullYear()} Scratchnest. All rights reserved.
    </footer>
  );
};

export default Footer;
