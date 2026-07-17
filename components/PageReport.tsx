import React from 'react';
import { PageAnalysis, MainSection } from '../types';
// FIX: Removed unused icon imports that were causing errors.
import { CodeIcon, FooterIcon, HeaderIcon, LinkIcon, MetaIcon, PageIcon, SectionIcon, SearchIcon, CheckCircleIcon } from './Icons';

interface PageReportProps {
  report: PageAnalysis;
  onAnalyzeLink: (url: string) => void;
  analyzedUrls: Set<string>;
}

const InfoCard: React.FC<{ icon: React.ReactNode; title: string; children: React.ReactNode }> = ({ icon, title, children }) => (
  <div className="bg-white rounded-lg shadow-md overflow-hidden animate-slide-in-up">
    <div className="p-4 bg-gray-50 border-b border-gray-200 flex items-center space-x-3">
      {icon}
      <h3 className="text-lg font-semibold text-brand-dark">{title}</h3>
    </div>
    <div className="p-4 text-text-secondary space-y-3">
      {children}
    </div>
  </div>
);

const SectionDetail: React.FC<{ section: MainSection }> = ({ section }) => (
    <div className="p-4 border border-gray-200 rounded-lg bg-gray-50">
        <div className="flex items-center space-x-3 text-brand-secondary font-semibold">
            <CodeIcon className="w-5 h-5"/>
            <span>Tag: <code className="bg-gray-200 text-red-600 px-2 py-1 rounded text-sm">{section.tag}</code></span>
        </div>
        <div className="mt-3 pl-8 border-l-2 border-gray-300">
            <p className="font-medium text-text-primary">Heading: <span className="font-normal">{section.heading}</span></p>
            <p className="mt-2 text-sm">Summary: {section.summary}</p>
            {section.repeatedBlocks && section.repeatedBlocks.toLowerCase() !== 'n/a' && (
                <p className="mt-2 text-sm font-semibold text-indigo-600">Repeated Blocks: <span className="font-normal text-text-secondary">{section.repeatedBlocks}</span></p>
            )}
        </div>
    </div>
);


const PageReport: React.FC<PageReportProps> = ({ report, onAnalyzeLink, analyzedUrls }) => {
  const reportId = `report-${report.url.replace(/[^a-zA-Z0-9]/g, '-')}`;

  return (
    <div id={reportId} className="bg-slate-50 border border-slate-200 rounded-xl shadow-lg p-6 mb-8 scroll-mt-24">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold text-brand-primary flex items-center space-x-2">
            <PageIcon className="w-7 h-7" />
            <a href={report.url} target="_blank" rel="noopener noreferrer" className="hover:underline">{report.url}</a>
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        <InfoCard icon={<MetaIcon className="w-6 h-6 text-teal-500" />} title="Meta & Head Information">
          <p><strong>Title:</strong> {report.headInfo.title}</p>
          <ul className="list-disc list-inside mt-2 space-y-1">
            {report.headInfo.metaTags.map((tag, index) => (
              <li key={index} className="text-sm">
                <strong className="capitalize">{tag.name}:</strong> {tag.content}
              </li>
            ))}
          </ul>
        </InfoCard>

        <InfoCard icon={<HeaderIcon className="w-6 h-6 text-sky-500" />} title="Header Structure">
          <p>{report.header.summary}</p>
          {report.header.components.length > 0 && (
            <div className="mt-2">
              <strong className="text-sm">Key Components:</strong>
              <div className="flex flex-wrap gap-2 mt-1">
                {report.header.components.map((comp, i) => <span key={i} className="bg-sky-100 text-sky-800 text-xs font-medium px-2.5 py-0.5 rounded-full">{comp}</span>)}
              </div>
            </div>
          )}
        </InfoCard>

        <InfoCard icon={<FooterIcon className="w-6 h-6 text-slate-500" />} title="Footer Structure">
          <p>{report.footer.summary}</p>
           {report.footer.components.length > 0 && (
            <div className="mt-2">
              <strong className="text-sm">Key Components:</strong>
              <div className="flex flex-wrap gap-2 mt-1">
                {report.footer.components.map((comp, i) => <span key={i} className="bg-slate-100 text-slate-800 text-xs font-medium px-2.5 py-0.5 rounded-full">{comp}</span>)}
              </div>
            </div>
          )}
        </InfoCard>
        
        {report.internalLinks.length > 0 && (
          <InfoCard icon={<LinkIcon className="w-6 h-6 text-green-500" />} title="Discovered Internal Links">
            <div className="max-h-48 overflow-y-auto space-y-2 pr-2">
            {report.internalLinks.map((link, index) => (
                <div key={index} className="flex items-center justify-between text-sm">
                    <span className="truncate text-blue-600 hover:underline">{link}</span>
                    {analyzedUrls.has(link) ? (
                         <span className="flex items-center text-green-600 font-semibold text-xs ml-2 flex-shrink-0">
                            <CheckCircleIcon className="w-4 h-4 mr-1"/>
                            Analyzed
                        </span>
                    ) : (
                        <button onClick={() => onAnalyzeLink(link)} className="flex items-center bg-green-100 text-green-800 hover:bg-green-200 px-2 py-1 rounded-md ml-2 transition-colors flex-shrink-0">
                            <SearchIcon className="w-4 h-4 mr-1"/>
                            Analyze
                        </button>
                    )}
                </div>
            ))}
            </div>
          </InfoCard>
        )}

        <div className="md:col-span-2">
             <InfoCard icon={<SectionIcon className="w-6 h-6 text-purple-500" />} title="Main Content Sections">
                <div className="space-y-4">
                    {report.mainSections.map((section, index) => <SectionDetail key={index} section={section} />)}
                </div>
            </InfoCard>
        </div>
      </div>
    </div>
  );
};

export default PageReport;