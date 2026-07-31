'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { toast } from 'sonner';
import { useUploadThing } from '@/lib/uploadthing';

interface InterviewSetupProps {
  onResumeUploaded: (resume: Record<string, unknown>) => void;
  onStartInterview: (config: InterviewConfig) => void;
}

export interface InterviewConfig {
  jobRole: string;
  experienceLevel: 'entry' | 'mid' | 'senior' | 'lead';
  mode: 'normal' | 'smart' | 'ultra-pro';
  categories: string[];
  companyName?: string;
}

const JOB_ROLES = [
  'Software Engineer',
  'Frontend Developer',
  'Backend Developer',
  'Full Stack Developer',
  'DevOps Engineer',
  'Data Scientist',
  'Machine Learning Engineer',
  'Product Manager',
  'Technical Lead',
  'Engineering Manager',
];

const EXPERIENCE_LEVELS: Array<{ value: InterviewConfig['experienceLevel']; label: string }> = [
  { value: 'entry', label: 'Entry Level (0-2 years)' },
  { value: 'mid', label: 'Mid Level (2-5 years)' },
  { value: 'senior', label: 'Senior (5-10 years)' },
  { value: 'lead', label: 'Lead/Principal (10+ years)' },
];

const INTERVIEW_MODES: Array<{ value: InterviewConfig['mode']; label: string; description: string }> = [
  {
    value: 'normal',
    label: 'Normal Mode',
    description: 'Resume-based questions and answers with role-specific preparation',
  },
  {
    value: 'smart',
    label: 'Smart Mode',
    description: 'Adaptive interviewer with real-time answer evaluation and feedback',
  },
  {
    value: 'ultra-pro',
    label: 'Ultra-Pro Mode',
    description: 'Comprehensive analysis with strengths/weaknesses and detailed scoring',
  },
];

const CATEGORIES = [
  'HR',
  'Technical',
  'Projects',
  'Achievements',
  'Certificates',
  'DSA',
  'LLD',
  'HLD',
  'DevOps',
  'Database',
  'JavaScript/React/Node',
];

export default function InterviewSetup({ onResumeUploaded, onStartInterview }: InterviewSetupProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [jobRole, setJobRole] = useState('');
  const [experienceLevel, setExperienceLevel] = useState<'entry' | 'mid' | 'senior' | 'lead'>('mid');
  const [mode, setMode] = useState<'normal' | 'smart' | 'ultra-pro'>('normal');
  const [selectedCategories, setSelectedCategories] = useState<string[]>(['Technical', 'HR']);
  const [companyName, setCompanyName] = useState('');
  const [uploadedUrl, setUploadedUrl] = useState<string>('');
  const [uploadedFileName, setUploadedFileName] = useState<string>('');
  const [analyzing, setAnalyzing] = useState(false);

  const handleAnalyze = async () => {
    if (!uploadedUrl) {
      toast.error('Please upload a resume first', { id: 'resume-upload' });
      return;
    }

    if (!jobRole) {
      toast.error('Please select a job role', { id: 'resume-upload' });
      return;
    }

    setAnalyzing(true);
    try {
      toast.loading('Analyzing resume...', { id: 'resume-upload' });
      console.log('Starting analysis with:', { uploadedUrl, uploadedFileName, jobRole });

      const response = await fetch('/api/v1/ai/ResumeReviewer', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          fileUrl: uploadedUrl,
          fileName: uploadedFileName,
          fileType: uploadedFileName.endsWith('.pdf') ? 'application/pdf' : 
                   uploadedFileName.endsWith('.docx') ? 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' :
                   uploadedFileName.endsWith('.doc') ? 'application/msword' : 'text/plain',
          jobDescription: jobRole,
        }),
      });

      console.log('Response status:', response.status);
      const data = await response.json();
      console.log('Response data:', data);

      if (!response.ok) {
        throw new Error(data.error || 'Analysis failed');
      }

      toast.success('Resume analyzed successfully!', { id: 'resume-upload' });
      onResumeUploaded(data);
    } catch (error) {
      console.error('Error analyzing resume:', error);
      toast.error('Failed to analyze resume. Please try again.', { id: 'resume-upload' });
    } finally {
      setAnalyzing(false);
    }
  };

  const [localUploading, setLocalUploading] = useState(false);

  const { startUpload, isUploading } = useUploadThing('pdfUploader', {
    onClientUploadComplete: async (res) => {
      if (res && res[0]) {
        setUploadedUrl(res[0].ufsUrl);
        setUploadedFileName(res[0].name);
        toast.success('Resume uploaded successfully!', { id: 'resume-upload' });
        
        if (jobRole) {
          await handleAnalyze();
        }
      }
    },
    onUploadError: (error) => {
      toast.error(`Upload failed: ${error.message}`, { id: 'resume-upload' });
    },
  });

  const isUploadingState = isUploading || localUploading;

  const handleFileUpload = async (file: File) => {
    setLocalUploading(true);
    toast.loading('Uploading resume...', { id: 'resume-upload' });
    try {
      const formData = new FormData();
      formData.append('file', file);

      const response = await fetch('/api/v1/resume/upload', {
        method: 'POST',
        headers: {
          'x-user-id': 'user-default',
        },
        body: formData,
      });

      if (response.ok) {
        const data = await response.json();
        const filename = file.name;
        const fileUrl = data.resume?.fileUrl || URL.createObjectURL(file);
        setUploadedUrl(fileUrl);
        setUploadedFileName(filename);
        toast.success('Resume uploaded successfully!', { id: 'resume-upload' });
        onResumeUploaded(data);
        if (jobRole) {
          await handleAnalyze();
        }
      } else {
        startUpload([file]);
      }
    } catch (err) {
      console.warn('Backend file upload fallback to UploadThing:', err);
      startUpload([file]);
    } finally {
      setLocalUploading(false);
    }
  };

  const toggleCategory = (category: string) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );
  };

  const handleStartInterview = () => {
    if (!jobRole || !uploadedUrl) {
      alert('Please upload a resume and select a job role');
      return;
    }

    const config: InterviewConfig = {
      jobRole,
      experienceLevel,
      mode,
      categories: selectedCategories,
      companyName: companyName || undefined,
    };

    onStartInterview(config);
  };

  const handleNextStep = async () => {
    if (currentStep === 1 && !uploadedUrl) {
      alert('Please upload a resume first');
      return;
    }
    
    if (currentStep === 1 && uploadedUrl && jobRole) {
      await handleAnalyze();
    }
    
    setCurrentStep(currentStep + 1);
  };

  const handleBackStep = () => {
    setCurrentStep(currentStep - 1);
  };

  return (
    <motion.div
      className="max-w-4xl mx-auto p-4 sm:p-6 space-y-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      {/* Header with Logo and Navigation - Glass morphism */}
      <div className="bg-white/80 backdrop-blur-md border border-gray-200 rounded-2xl p-4 sm:p-6 shadow-sm">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center">
              <span className="text-white text-lg sm:text-xl font-bold">AI</span>
            </div>
            <span className="text-lg sm:text-xl font-bold text-gray-900">Interview Coach</span>
          </div>
          <div className="flex gap-2 sm:gap-3">
            <Button variant="ghost" size="default" className="min-h-[44px] text-sm sm:text-base">Dashboard</Button>
            <Button variant="ghost" size="default" className="min-h-[44px] text-sm sm:text-base">Profile</Button>
          </div>
        </div>
      </div>

      {/* Progress Indicator - Exact spacing per specs */}
      <motion.div
        className="bg-white border-b border-gray-200 h-16 flex items-center justify-center gap-4"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <div className={`flex items-center gap-2 ${currentStep >= 1 ? 'text-blue-600' : 'text-gray-400'}`}>
          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
            currentStep >= 1 ? 'bg-gradient-to-br from-blue-600 to-purple-600 text-white' : 'bg-gray-200 text-gray-600'
          }`}>
            {currentStep > 1 ? '✓' : '1'}
          </div>
          <span className="font-medium text-sm sm:text-base">Upload Resume</span>
        </div>
        <div className={`w-12 sm:w-16 h-1 ${currentStep >= 2 ? 'bg-gradient-to-r from-blue-600 to-purple-600' : 'bg-gray-200'}`} />
        <div className={`flex items-center gap-2 ${currentStep >= 2 ? 'text-blue-600' : 'text-gray-400'}`}>
          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
            currentStep >= 2 ? 'bg-gradient-to-br from-blue-600 to-purple-600 text-white' : 'bg-gray-200 text-gray-600'
          }`}>
            2
          </div>
          <span className="font-medium text-sm sm:text-base">Configure Interview</span>
        </div>
        </motion.div>

      {/* Step 1: Resume Upload */}
      {currentStep === 1 && (
        <Card variant="elevated" className="rounded-2xl">
          <CardHeader className="p-6 sm:p-8">
            <CardTitle className="text-xl sm:text-2xl">Step 1 of 3: Upload Resume</CardTitle>
            <CardDescription>Upload your resume to get started</CardDescription>
          </CardHeader>
          <CardContent>
            <motion.div 
              className="space-y-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              <motion.div
                className={`border-2 border-dashed rounded-xl p-8 sm:p-12 text-center transition-all cursor-pointer ${
                  isUploadingState 
                    ? 'border-blue-400 bg-blue-50' 
                    : 'border-gray-300 hover:border-blue-400 hover:bg-blue-50'
                }`}
                whileHover={!isUploadingState ? { scale: 1.02 } : {}}
                whileTap={!isUploadingState ? { scale: 0.98 } : {}}
                onClick={() => {
                  if (!isUploadingState) {
                    const input = document.createElement('input');
                    input.type = 'file';
                    input.accept = '.pdf,.doc,.docx,.txt';
                    input.onchange = (e) => {
                      const file = (e.target as HTMLInputElement).files?.[0];
                      if (file) {
                        handleFileUpload(file);
                      }
                    };
                    input.click();
                  }
                }}
              >
                <div className="mt-4">
                  {isUploadingState ? (
                    <div className="w-16 h-16 sm:w-20 sm:h-20 mx-auto mb-4 bg-blue-100 rounded-full flex items-center justify-center">
                      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                    </div>
                  ) : (
                    <div className="w-16 h-16 sm:w-20 sm:h-20 mx-auto mb-4 bg-blue-100 rounded-full flex items-center justify-center">
                      <span className="text-3xl sm:text-4xl">📄</span>
                    </div>
                  )}
                  <p className="text-base sm:text-lg font-medium text-gray-700">
                    {isUploadingState ? 'Processing resume...' : 'Drop your resume here or click to upload'}
                  </p>
                  <p className="text-sm text-gray-500 mt-1">PDF, DOC, DOCX, or TXT up to 10MB</p>
                </div>
              </motion.div>
              <AnimatePresence>
                {uploadedUrl && (
                  <motion.div 
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="flex flex-col gap-3"
                  >
                    <div className="flex items-center gap-2 p-4 bg-green-50 rounded-xl border border-green-200">
                      <Badge variant="success">✓</Badge>
                      <span className="text-sm text-green-700 font-medium">
                        Resume uploaded: {uploadedFileName}
                      </span>
                    </div>
                    {jobRole && (
                      <Button
                        onClick={handleAnalyze}
                        disabled={analyzing}
                        className="w-full"
                        size="lg"
                      >
                        {analyzing ? 'Analyzing...' : 'Analyze Resume'}
                      </Button>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </CardContent>
        </Card>
      )}

      {/* Step 2: Interview Configuration */}
      {currentStep === 2 && (
        <Card variant="elevated">
          <CardHeader>
            <CardTitle className="text-2xl">Step 2 of 3: Configure Interview</CardTitle>
            <CardDescription>Configure your interview session</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <label className="block text-sm font-medium mb-2 text-gray-700">Job Role</label>
            <motion.select
              value={jobRole}
              onChange={async (e) => {
                setJobRole(e.target.value);
                // Automatically trigger analysis if resume is already uploaded
                if (uploadedUrl && e.target.value) {
                  await handleAnalyze();
                }
              }}
              className="w-full h-12 rounded-xl border border-gray-200 bg-white px-4 text-sm text-gray-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              whileFocus={{ scale: 1.01 }}
            >
              <option value="">Select a role</option>
              {JOB_ROLES.map((role) => (
                <option key={role} value={role}>
                  {role}
                </option>
              ))}
            </motion.select>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.35 }}
          >
            <label className="block text-sm font-medium mb-2 text-gray-700">Experience Level</label>
            <div className="grid grid-cols-2 gap-3">
              {EXPERIENCE_LEVELS.map((level) => (
                <motion.button
                  key={level.value}
                  onClick={() => setExperienceLevel(level.value)}
                  className={`p-4 rounded-xl border-2 text-sm font-medium transition-all ${
                    experienceLevel === level.value
                      ? 'border-blue-500 bg-gradient-to-br from-blue-50 to-purple-50 text-blue-700'
                      : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50 text-gray-700'
                  }`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {level.label}
                </motion.button>
              ))}
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <label className="block text-sm font-medium mb-2 text-gray-700">Interview Mode</label>
            <div className="space-y-3">
              {INTERVIEW_MODES.map((interviewMode) => (
                <motion.div
                  key={interviewMode.value}
                  onClick={() => setMode(interviewMode.value)}
                  className={`p-5 rounded-xl border-2 cursor-pointer transition-all ${
                    mode === interviewMode.value
                      ? 'border-blue-500 bg-gradient-to-br from-blue-50 to-purple-50'
                      : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                  }`}
                  whileHover={{ scale: 1.01, y: -2 }}
                  whileTap={{ scale: 0.99 }}
                >
                  <h3 className="font-semibold text-base text-gray-900">{interviewMode.label}</h3>
                  <p className="text-sm text-gray-600 mt-1 leading-relaxed">
                    {interviewMode.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.45 }}
          >
            <label className="block text-sm font-medium mb-2 text-gray-700">Interview Categories</label>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
              {CATEGORIES.map((category) => (
                <motion.button
                  key={category}
                  onClick={() => toggleCategory(category)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    selectedCategories.includes(category)
                      ? 'bg-blue-600 text-white shadow-md'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {category}
                </motion.button>
              ))}
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
          >
            <label className="block text-sm font-medium mb-2 text-gray-700">Company Name (Optional)</label>
            <Input
              type="text"
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              placeholder="e.g., Google, Amazon, Microsoft"
            />
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55 }}
          >
            <Button
              onClick={handleStartInterview}
              className="w-full"
              disabled={!jobRole || !uploadedUrl}
              size="lg"
            >
              Start Interview →
            </Button>
          </motion.div>
        </CardContent>
      </Card>
      )}

      {/* Navigation Buttons */}
      <div className="flex justify-between gap-4">
        {currentStep > 1 && (
          <Button
            variant="outline"
            onClick={handleBackStep}
            size="lg"
            className="min-h-[48px]"
          >
            ← Back
          </Button>
        )}
        {currentStep === 1 && (
          <div className="flex-1" />
        )}
        {currentStep === 1 && (
          <Button
            onClick={handleNextStep}
            disabled={!uploadedUrl}
            size="lg"
            className="min-h-[48px]"
          >
            Next →
          </Button>
        )}
        {currentStep === 2 && (
          <Button
            onClick={handleStartInterview}
            disabled={!uploadedUrl}
            size="lg"
            className="min-h-[48px]"
          >
            Start Interview
          </Button>
        )}
      </div>
    </motion.div>
  );
}
