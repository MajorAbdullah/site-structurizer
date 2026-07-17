
import React, { useState, useCallback } from 'react';
import { PageAnalysis } from './types';
import { analyzeUrl } from './services/geminiService';
import UrlInputForm from './components/UrlInputForm';
import AnalysisReport from './components/AnalysisReport';
import Loader from './components/Loader';
import ErrorMessage from './components/ErrorMessage';
import HeroSection from './components/HeroSection';
import { AnalyticsIcon } from './components/Icons';

const App: React.FC = () => {
  const [analysisResults, setAnalysisResults] = useState<PageAnalysis[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [analyzedUrls, setAnalyzedUrls] = useState<Set<string>>(new Set());

  const handleAnalyze = useCallback(async (url: string) => {
    if (!url || analyzedUrls.has(url)) {
      const existingResult = analysisResults.find(r => r.url === url);
      if(existingResult) {
        // Scroll to existing result if already analyzed
        const element = document.getElementById(`report-${url.replace(/[^a-zA-Z0-9]/g, '-')}`);
        element?.scrollIntoView({ behavior: 'smooth' });
      }
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const result = await analyzeUrl(url);
      setAnalysisResults(prevResults => [result, ...prevResults]);
      setAnalyzedUrls(prevUrls => new Set(prevUrls).add(url));
    } catch (e: any) {
      setError(`Failed to analyze the URL. Please ensure it's a valid, publicly accessible URL. Error: ${e.message}`);
    } finally {
      setIsLoading(false);
    }
  }, [analyzedUrls, analysisResults]);

  return (
    <div className="min-h-screen bg-brand-light font-sans text-text-primary">
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <AnalyticsIcon className="w-8 h-8 text-brand-primary" />
            <h1 className="text-2xl font-bold text-brand-dark">Site Structurizer</h1>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <HeroSection />
        <div className="mt-8 max-w-4xl mx-auto">
          <UrlInputForm onAnalyze={handleAnalyze} isLoading={isLoading} />
        </div>
        
        {isLoading && <Loader />}
        {error && <ErrorMessage message={error} />}

        {analysisResults.length > 0 && (
          <div className="mt-12">
            <h2 className="text-3xl font-bold text-center text-brand-dark mb-8">Analysis Reports</h2>
            <AnalysisReport results={analysisResults} onAnalyzeLink={handleAnalyze} analyzedUrls={analyzedUrls} />
          </div>
        )}
      </main>
      
      <footer className="bg-brand-secondary text-white mt-16 py-8">
        <div className="container mx-auto px-4 text-center">
          <p>&copy; {new Date().getFullYear()} Site Structurizer. All rights reserved.</p>
          <p className="text-sm opacity-75 mt-2">Powered by AI to deconstruct the web.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
   