
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { LanguageSelector } from './components/LanguageSelector';
import { CodeInput } from './components/CodeInput';
import { ReviewOutput } from './components/ReviewOutput';
import { reviewCode } from './services/geminiService';
import { ReviewResult } from './types';
import { SUPPORTED_LANGUAGES, DEFAULT_CODE_SNIPPET } from './constants';
import { SparklesIcon } from './components/icons';

const App: React.FC = () => {
  const [code, setCode] = useState<string>(DEFAULT_CODE_SNIPPET);
  const [language, setLanguage] = useState<string>('JavaScript');
  const [review, setReview] = useState<ReviewResult | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleReview = useCallback(async () => {
    if (!code.trim()) {
      setError('Cannot review empty code.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setReview(null);

    try {
      const result = await reviewCode(code, language);
      setReview(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  }, [code, language]);

  return (
    <div className="min-h-screen bg-slate-900 text-slate-300 font-sans">
      <Header />
      <main className="container mx-auto p-4 md:p-6 lg:p-8">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Left Panel: Code Input */}
          <div className="lg:w-1/2 flex flex-col gap-4">
            <LanguageSelector
              languages={SUPPORTED_LANGUAGES}
              selectedLanguage={language}
              onLanguageChange={setLanguage}
            />
            <CodeInput value={code} onChange={setCode} />
            <button
              onClick={handleReview}
              disabled={isLoading}
              className="flex items-center justify-center gap-2 w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-900/50 disabled:cursor-not-allowed text-white font-bold py-3 px-4 rounded-lg transition-colors duration-200"
            >
              <SparklesIcon />
              {isLoading ? 'Reviewing Code...' : 'Review Code'}
            </button>
          </div>

          {/* Right Panel: Review Output */}
          <div className="lg:w-1/2">
            <ReviewOutput review={review} isLoading={isLoading} error={error} />
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
