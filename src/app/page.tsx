'use client';

import React, { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import type { InterviewResultsData } from '@/components/InterviewResults';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { authClient } from '@/lib/auth-client';
import type { InterviewConfig } from '@/components/InterviewSetup';

// Dynamic imports for code splitting
const InterviewSetup = dynamic(() => import('@/components/InterviewSetup'), {
  loading: () => (
    <div className="flex items-center justify-center py-20">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
    </div>
  ),
  ssr: false
});

const InterviewSession = dynamic(() => import('@/components/InterviewSession'), {
  loading: () => (
    <div className="flex items-center justify-center py-20">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
    </div>
  ),
  ssr: false
});

const InterviewResults = dynamic(() => import('@/components/InterviewResults'), {
  loading: () => (
    <div className="flex items-center justify-center py-20">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
    </div>
  ),
  ssr: false
});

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

  console.log('[HOME PAGE] Session state:', session);
  console.log('[HOME PAGE] Is pending:', isPending);

  // Redirect to login if no session and not pending
  useEffect(() => {
    if (!isPending && !session?.user) {
      console.log('[HOME PAGE] No session found, redirecting to login');
      window.location.href = '/auth/signin';
    }
  }, [session, isPending]);

  const handleResumeUploaded = (uploadedResume: Record<string, unknown>) => {
    console.log('Resume uploaded:', uploadedResume);
    const newResumeObj = (
      uploadedResume.resume && typeof uploadedResume.resume === 'object'
        ? uploadedResume.resume
        : uploadedResume
    ) as Record<string, unknown>;

    setResume((prev) => {
      const merged = { ...prev, ...newResumeObj };
      const incomingText = newResumeObj.parsedContent || newResumeObj.raw_text || newResumeObj.text;
      if (incomingText && typeof incomingText === 'string' && incomingText.trim().length > 0) {
        merged.parsedContent = incomingText;
      } else if (prev?.parsedContent) {
        merged.parsedContent = prev.parsedContent;
      }
      return merged as UploadedResume;
    });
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
