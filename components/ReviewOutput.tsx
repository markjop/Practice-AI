
import React from 'react';
import { ReviewResult, ReviewFinding } from '../types';
import { Loader } from './Loader';
import { BugIcon, PerformanceIcon, StyleIcon, SuggestionIcon, AlertTriangleIcon } from './icons';

interface ReviewOutputProps {
  review: ReviewResult | null;
  isLoading: boolean;
  error: string | null;
}

const categoryConfig = {
    bugs: { title: 'Bugs', icon: <BugIcon />, color: 'rose' },
    performance: { title: 'Performance', icon: <PerformanceIcon />, color: 'amber' },
    style: { title: 'Style', icon: <StyleIcon />, color: 'sky' },
    suggestions: { title: 'Suggestions', icon: <SuggestionIcon />, color: 'teal' },
};

const FindingCard: React.FC<{ finding: ReviewFinding, color: string }> = ({ finding, color }) => (
    <div className={`bg-slate-800/50 border-l-4 border-${color}-500 p-4 rounded-r-lg mb-3`}>
        {finding.line && (
            <p className="text-xs font-mono text-slate-400 mb-1">Line: {finding.line}</p>
        )}
        <p className="text-slate-300 mb-2"><strong className="text-slate-100">Issue:</strong> {finding.issue}</p>
        <p className="text-slate-300"><strong className="text-slate-100">Suggestion:</strong> {finding.suggestion}</p>
    </div>
);

const ReviewCategory: React.FC<{ title: string; icon: React.ReactNode; findings: ReviewFinding[]; color: string }> = ({ title, icon, findings, color }) => {
    if (findings.length === 0) return null;
    return (
        <div className="mb-6">
            <div className={`flex items-center gap-2 text-${color}-400 mb-3`}>
                {icon}
                <h3 className="text-lg font-semibold">{title} ({findings.length})</h3>
            </div>
            {findings.map((finding, index) => (
                <FindingCard key={index} finding={finding} color={color} />
            ))}
        </div>
    );
};

export const ReviewOutput: React.FC<ReviewOutputProps> = ({ review, isLoading, error }) => {
    const renderContent = () => {
        if (isLoading) {
            return <div className="flex flex-col items-center justify-center h-full"><Loader /><p className="mt-4 text-slate-400">Analyzing code...</p></div>;
        }
        if (error) {
            return <div className="flex flex-col items-center justify-center h-full text-center text-red-400 bg-red-900/20 p-6 rounded-lg"><AlertTriangleIcon /><p className="mt-2 font-semibold">An Error Occurred</p><p className="text-sm">{error}</p></div>;
        }
        if (review) {
            const allFindings = Object.values(review).flat();
            if (allFindings.length === 0) {
                 return <div className="flex flex-col items-center justify-center h-full text-center"><h2 className="text-xl font-bold text-green-400">Great Job!</h2><p className="text-slate-400 mt-2">No issues found in your code.</p></div>
            }
            return (
                <div>
                    <h2 className="text-2xl font-bold text-white mb-4">Code Review Feedback</h2>
                    <ReviewCategory title="Bugs" icon={<BugIcon />} findings={review.bugs} color="rose" />
                    <ReviewCategory title="Performance" icon={<PerformanceIcon />} findings={review.performance} color="amber" />
                    <ReviewCategory title="Style" icon={<StyleIcon />} findings={review.style} color="sky" />
                    <ReviewCategory title="Suggestions" icon={<SuggestionIcon />} findings={review.suggestions} color="teal" />
                </div>
            );
        }
        return (
            <div className="flex flex-col items-center justify-center h-full text-center">
                <h2 className="text-xl font-bold text-slate-400">Ready for Review</h2>
                <p className="text-slate-500 mt-2">Paste your code and click "Review Code" to get started.</p>
            </div>
        );
    }
    
    return (
        <div className="bg-slate-800 border border-slate-700 rounded-lg p-6 h-full min-h-[520px]">
            {renderContent()}
        </div>
    );
};
