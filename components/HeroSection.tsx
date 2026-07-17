
import React from 'react';
import { AnalyticsIcon, CodeIcon, SectionIcon } from './Icons';

const FeatureCard: React.FC<{ icon: React.ReactNode; title: string; description: string }> = ({ icon, title, description }) => (
    <div className="flex items-start space-x-4">
        <div className="flex-shrink-0 w-12 h-12 bg-brand-primary text-white rounded-lg flex items-center justify-center">
            {icon}
        </div>
        <div>
            <h3 className="text-lg font-semibold text-brand-dark">{title}</h3>
            <p className="mt-1 text-text-secondary">{description}</p>
        </div>
    </div>
);


const HeroSection: React.FC = () => {
    return (
        <div className="text-center py-10 bg-white rounded-lg shadow-md">
            <h2 className="text-4xl font-extrabold text-brand-dark tracking-tight sm:text-5xl">Deconstruct Any Website with AI</h2>
            <p className="mt-4 max-w-2xl mx-auto text-xl text-text-secondary">
                Enter any URL to get a complete structural breakdown. Understand the layout, semantic hierarchy, and meta information of not just the homepage, but any page on the site.
            </p>
            <div className="mt-12 max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
                <FeatureCard 
                    icon={<CodeIcon className="w-6 h-6"/>} 
                    title="HTML Layout Analysis" 
                    description="Identifies header, main content, footer, and repeated blocks like cards and grids."
                />
                <FeatureCard 
                    icon={<SectionIcon className="w-6 h-6"/>} 
                    title="Semantic Hierarchy" 
                    description="Maps out sections, articles, and navigation with proper semantic tags and headings."
                />
                 <FeatureCard 
                    icon={<AnalyticsIcon className="w-6 h-6"/>} 
                    title="Crawl & Discover" 
                    description="Uncovers internal links, allowing you to analyze the entire website page by page."
                />
            </div>
        </div>
    );
};

export default HeroSection;
   