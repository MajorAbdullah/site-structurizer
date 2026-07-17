
import React from 'react';

const Loader: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center my-12 text-center animate-fade-in">
        <div className="relative flex justify-center items-center">
            <div className="absolute w-24 h-24 rounded-full animate-pulse-fast bg-blue-200"></div>
            <div className="absolute w-16 h-16 rounded-full animate-pulse-fast bg-blue-300" style={{animationDelay: '0.2s'}}></div>
            <svg className="h-12 w-12 text-brand-primary" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
        </div>
        <p className="mt-4 text-lg font-semibold text-brand-secondary">AI is analyzing the website...</p>
        <p className="text-text-secondary">This might take a moment.</p>
    </div>
  );
};

export default Loader;
   