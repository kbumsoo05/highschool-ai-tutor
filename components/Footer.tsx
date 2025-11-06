
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-100 border-t border-slate-200">
      <div className="container mx-auto px-6 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center space-x-2">
            <svg className="h-7 w-7 text-indigo-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v11.494m-9-5.747h18M5.47 7.47l-1.94-1.94M18.53 7.47l1.94-1.94M5.47 16.53l-1.94 1.94M18.53 16.53l1.94 1.94" />
            </svg>
            <span className="text-xl font-bold text-slate-900">Pro-Tutor AI</span>
          </div>
          <p className="text-slate-500 mt-4 md:mt-0">
            &copy; {new Date().getFullYear()} Pro-Tutor AI. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
