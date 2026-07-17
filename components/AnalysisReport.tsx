
import React from 'react';
import { PageAnalysis } from '../types';
import PageReport from './PageReport';

interface AnalysisReportProps {
  results: PageAnalysis[];
  onAnalyzeLink: (url: string) => void;
  analyzedUrls: Set<string>;
}

const AnalysisReport: React.FC<AnalysisReportProps> = ({ results, onAnalyzeLink, analyzedUrls }) => {
  return (
    <div className="space-y-8 animate-fade-in">
      {results.map((result) => (
        <PageReport 
          key={result.url} 
          report={result} 
          onAnalyzeLink={onAnalyzeLink} 
          analyzedUrls={analyzedUrls}
        />
      ))}
    </div>
  );
};

export default AnalysisReport;
   