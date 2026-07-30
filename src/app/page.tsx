'use client';

import React, { useState } from 'react';
import InterviewSetup, { InterviewConfig } from '@/components/InterviewSetup';
import InterviewSession from '@/components/InterviewSession';
import InterviewResults from '@/components/InterviewResults';
import type { InterviewResultsData } from '@/components/InterviewResults';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { authClient } from '@/lib/auth-client';

type UploadedResume = Record<string, unknown> & {
  parsedContent: unknown;
};

function isUploadedResume(resume: Record<string, unknown>): resume is UploadedResume {
  return 'parsedContent' in resume;
}

export default function Home() {
  const [step, setStep] = useState<'setup' | 'session' | 'results'>('setup');
  const [resume, setResume] = useState<UploadedResume | null>(null);
  const [config, setConfig] = useState<InterviewConfig | null>(null);
  const [results, setResults] = useState<InterviewResultsData | null>(null);
  const { data: session, isPending } = authClient.useSession();

  const handleResumeUploaded = (uploadedResume: Record<string, unknown>) => {
    console.log('Resume uploaded:', uploadedResume);
    
    // Handle both old and new API response formats
    if (uploadedResume.resume && typeof uploadedResume.resume === 'object') {
      // New format: { analysis, resume }
      setResume(uploadedResume.resume as UploadedResume);
    } else if (isUploadedResume(uploadedResume)) {
      // Old format: direct resume object
      setResume(uploadedResume);
    } else {
      console.error('Invalid resume format:', uploadedResume);
    }
  };

  const handleStartInterview = (interviewConfig: InterviewConfig) => {
    setConfig(interviewConfig);
    setStep('session');
  };

  const handleInterviewComplete = (interviewResults: InterviewResultsData) => {
    setResults(interviewResults);
    setStep('results');
  };

  const handleReset = () => {
    setStep('setup');
    setResume(null);
    setConfig(null);
    setResults(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-900">AI Interview Coach</h1>
          <div className="flex items-center gap-4">
            {step !== 'setup' && (
              <button
                onClick={handleReset}
                className="text-sm text-gray-600 hover:text-gray-900"
              >
                Start New Interview
              </button>
            )}
            <div className="w-px h-6 bg-gray-300" />
            {!isPending && (
              session?.user ? (
                <Link href="/profile">
                  <Button variant="primary" size="sm">
                    Profile
                  </Button>
                </Link>
              ) : (
                <Link href="/auth/signin">
                  <Button variant="primary" size="sm">
                    Login / Register
                  </Button>
                </Link>
              )
            )}
          </div>
        </div>
      </header>

      <main className="py-8">
        {step === 'setup' && (
          <InterviewSetup
            onResumeUploaded={handleResumeUploaded}
            onStartInterview={handleStartInterview}
          />
        )}

        {step === 'session' && config && resume !== null && (
          <InterviewSession
            config={config}
            resume={resume}
            onComplete={handleInterviewComplete}
          />
        )}

        {step === 'results' && results !== null && (
          <InterviewResults results={results} onReset={handleReset} />
        )}
      </main>
    </div>
  );
}
