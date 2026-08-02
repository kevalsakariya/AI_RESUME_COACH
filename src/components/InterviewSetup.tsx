'use client';

import React, { useState, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Select, SelectItem } from './ui/select';
import { toast } from 'sonner';
import { UploadButton } from '@/lib/uploadthing';
import { authClient } from '@/lib/auth-client';
import axios from 'axios';
import { useResumeUpload } from '@/hooks/useResumeUpload';
import { useResumeAnalysis } from '@/hooks/useResumeAnalysis';
import { useResumes } from '@/hooks/useResumes';
import { useQueryClient } from '@tanstack/react-query';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000';

type ResumeItem = {
  id: string;
  name: string;
  url: string;
  uploadedAt: string;
};

interface InterviewSetupProps {
  onResumeUploaded: (resume: Record<string, unknown>) => void;
  onStartInterview: (config: InterviewConfig) => void;
  initialResumes?: ResumeItem[];
  isLoadingResumes?: boolean;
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

export default function InterviewSetup({ onResumeUploaded, onStartInterview, initialResumes = [], isLoadingResumes = false }: InterviewSetupProps) {
  console.log('[INTERVIEW SETUP] Component rendering');
  const [currentStep, setCurrentStep] = useState(1);
  const [jobRole, setJobRole] = useState('');
  const [experienceLevel, setExperienceLevel] = useState<'entry' | 'mid' | 'senior' | 'lead'>('mid');
  const [mode, setMode] = useState<'normal' | 'smart' | 'ultra-pro'>('normal');
  const [selectedCategories, setSelectedCategories] = useState<string[]>(['Technical', 'HR']);
  const [companyName, setCompanyName] = useState('');
  const [uploadedUrl, setUploadedUrl] = useState<string>('');
  const [uploadedFileName, setUploadedFileName] = useState<string>('');
  const [resumeId, setResumeId] = useState<string>('');
  const [analyzing, setAnalyzing] = useState(false);
  const [selectedExistingResume, setSelectedExistingResume] = useState<string>('');
  const [isFromExisting, setIsFromExisting] = useState(false);
  const { data: session } = authClient.useSession();
  const queryClient = useQueryClient();

  // Custom hooks for API calls
  const { data: existingResumes = [], isLoading: isLoadingResumesFromHook, error: resumesError } = useResumes();
  const resumeUpload = useResumeUpload();
  const resumeAnalysis = useResumeAnalysis();

  // Use initialResumes if provided, otherwise use hook data
  // Use resumes from wrapper - no duplicate fetching
  const resumes = initialResumes.length > 0 ? initialResumes : existingResumes;
  const isLoading = isLoadingResumes || isLoadingResumesFromHook;

  const handleAnalyze = useCallback(async (jobRoleParam?: string) => {
    const roleToUse = jobRoleParam || jobRole;

    if (!uploadedUrl) {
      toast.error('Please upload a resume first', { id: 'resume-upload' });
      return;
    }

    if (!roleToUse) {
      toast.error('Please select a job role', { id: 'resume-upload' });
      return;
    }

    setAnalyzing(true);
    try {
      toast.loading('Analyzing resume...', { id: 'resume-upload' });
      console.log('Starting analysis with:', { uploadedUrl, uploadedFileName, jobRole: roleToUse });

      const fileType = uploadedFileName.endsWith('.pdf') ? 'application/pdf' :
                       uploadedFileName.endsWith('.docx') ? 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' :
                       uploadedFileName.endsWith('.doc') ? 'application/msword' : 'text/plain';

      const result = await resumeAnalysis.mutateAsync({
        fileUrl: uploadedUrl,
        fileName: uploadedFileName,
        fileType,
        jobDescription: roleToUse,
      });

      console.log('Response data:', result);

      toast.success('Resume analyzed successfully!', { id: 'resume-upload' });
      onResumeUploaded(result);
    } catch (error) {
      console.error('Error analyzing resume:', error);
      toast.error('Failed to analyze resume. Please try again.', { id: 'resume-upload' });
    } finally {
      setAnalyzing(false);
    }
  }, [uploadedUrl, uploadedFileName, jobRole, onResumeUploaded, resumeAnalysis]);

  const handleUploadComplete = useCallback(async (res: any[]) => {
    if (res && res.length > 0) {
      const uploadedFile = res[0];
      setUploadedUrl(uploadedFile.url);
      setUploadedFileName(uploadedFile.name);
      setSelectedExistingResume('');
      setIsFromExisting(false);
      toast.success('Resume uploaded successfully!', { id: 'resume-upload' });

      try {
        const result = await resumeUpload.mutateAsync({
          fileUrl: uploadedFile.url,
          fileName: uploadedFile.name,
          fileSize: uploadedFile.size,
        });

        if (result) {
          setResumeId(result.resume.id);
          onResumeUploaded(result as unknown as Record<string, unknown>);
        }
      } catch (error) {
        console.error('Failed to process resume:', error);
      }
    }
  }, [resumeUpload, onResumeUploaded]);

  const handleDirectUpload = useCallback(async (file: File) => {
    if (!session?.user) {
      toast.error('Please login to move forward', { id: 'resume-upload' });
      return;
    }

    toast.loading('Uploading resume...', { id: 'resume-upload' });
    try {
      const formData = new FormData();
      formData.append('file', file);

      const response = await axios.post('/api/v1/resume/upload', formData, {
        withCredentials: true,
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      const fileUrl = response.data.resume?.fileUrl || URL.createObjectURL(file);
      setUploadedUrl(fileUrl);
      setUploadedFileName(file.name);
      setResumeId(response.data.resume.id);
      setSelectedExistingResume('');
      setIsFromExisting(false);
      toast.success('Resume uploaded successfully!', { id: 'resume-upload' });
      onResumeUploaded(response.data);

      // Invalidate and refetch resumes query to update list everywhere
      queryClient.invalidateQueries({ queryKey: ['resumes'] });
    } catch (error) {
      console.error('Upload failed:', error);
      toast.error('Upload failed. Please try again.', { id: 'resume-upload' });
    }
  }, [session, onResumeUploaded, queryClient]);

  const handleExistingResumeSelect = useCallback((resumeId: string) => {
    if (resumeId === '') {
      setSelectedExistingResume('');
      setUploadedUrl('');
      setUploadedFileName('');
      setResumeId('');
      setIsFromExisting(false);
      return;
    }
    const selectedResume = resumes.find((r: ResumeItem) => r.id === resumeId);
    if (selectedResume) {
      setSelectedExistingResume(resumeId);
      setUploadedUrl(selectedResume.url);
      setUploadedFileName(selectedResume.name);
      setResumeId(resumeId);
      setIsFromExisting(true);
      // Notify parent component about the selected resume
      onResumeUploaded({ resume: selectedResume });
    }
  }, [resumes, onResumeUploaded]);

  const toggleCategory = useCallback((category: string) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );
  }, []);

  const handleStartInterview = useCallback(() => {
    if (!jobRole || (!uploadedUrl && !selectedExistingResume)) {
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
  }, [jobRole, uploadedUrl, selectedExistingResume, experienceLevel, mode, selectedCategories, companyName, onStartInterview]);

  const handleNextStep = useCallback(async () => {
    if (currentStep === 1) {
      // Validation: Must select either existing resume OR upload new one
      if (!selectedExistingResume && !uploadedUrl) {
        toast.error('Please select an existing resume or upload a new one');
        return;
      }

      // Only analyze if a new resume was uploaded (not from existing selection)
      if (uploadedUrl && !isFromExisting && jobRole) {
        await handleAnalyze();
      }
    }

    setCurrentStep(currentStep + 1);
  }, [currentStep, selectedExistingResume, uploadedUrl, isFromExisting, jobRole, handleAnalyze]);

  const handleBackStep = useCallback(() => {
    setCurrentStep(currentStep - 1);
  }, []);

  return (
    <motion.div
      className="max-w-4xl mx-auto p-4 sm:p-6 space-y-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >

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
            <CardDescription>Select an existing resume or upload a new one</CardDescription>
          </CardHeader>
          <CardContent>
            <motion.div 
              className="space-y-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              {/* Existing Resume Dropdown */}
              {isLoading ? (
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">Select Existing Resume</label>
                  <div className="w-full h-12 px-4 flex items-center justify-between rounded-xl border-2 border-gray-200 bg-gray-100 animate-pulse">
                    <div className="h-4 w-32 bg-gray-200 rounded"></div>
                    <div className="w-4 h-4 bg-gray-200 rounded"></div>
                  </div>
                </div>
              ) : (
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">Select Existing Resume</label>
                  <Select
                    value={selectedExistingResume}
                    onValueChange={handleExistingResumeSelect}
                    placeholder="-- Select a resume --"
                    disabled={!!uploadedUrl && !isFromExisting}
                  >
                    <SelectItem value="">-- Select a resume --</SelectItem>
                    {resumes.map((resume: ResumeItem) => (
                      <SelectItem key={resume.id} value={resume.id}>
                        {resume.name} (Uploaded: {new Date(resume.uploadedAt).toLocaleDateString()})
                      </SelectItem>
                    ))}
                  </Select>
                  {resumes.length === 0 && !resumesError && (
                    <p className="text-xs text-gray-500 mt-1">No existing resumes found</p>
                  )}
                </div>
              )}

              {/* Divider */}
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-300"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-2 bg-white text-gray-500">OR</span>
                </div>
              </div>

              {/* New Upload Section */}
              <div className={`space-y-4 ${selectedExistingResume ? 'opacity-50 pointer-events-none' : ''}`}>
                <div className="w-full">
                  <div className="border-2 border-dashed border-blue-300 rounded-xl p-8 text-center bg-gradient-to-br from-blue-50 to-indigo-50 hover:border-blue-500 hover:from-blue-100 hover:to-indigo-100 transition-all cursor-pointer"
                    onClick={() => {
                      const input = document.createElement('input');
                      input.type = 'file';
                      input.accept = '.pdf,.doc,.docx,.txt';
                      input.onchange = (e) => {
                        const file = (e.target as HTMLInputElement).files?.[0];
                        if (file) {
                          handleDirectUpload(file);
                        }
                      };
                      input.click();
                    }}
                  >
                    <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center shadow-lg">
                      <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                      </svg>
                    </div>
                    <p className="text-lg font-semibold text-gray-800 mb-2">Upload Resume</p>
                    <p className="text-sm text-gray-600 mb-4">PDF, DOCX, TXT files up to 10MB</p>
                    <UploadButton
                      endpoint="resumeUploader"
                      onClientUploadComplete={handleUploadComplete}
                      onUploadError={(error: any) => {
                        const msg = typeof error === 'string'
                          ? error
                          : (typeof error?.message === 'string'
                            ? error.message
                            : (typeof error?.message === 'object' && error?.message?.message
                              ? String(error.message.message)
                              : (error?.code && error?.message ? `${error.code}: ${error.message}` : 'Upload failed')));
                        toast.error(msg, { id: 'resume-upload' });
                      }}
                    />
                  </div>
                </div>
              </div>
              
              <AnimatePresence>
                {(uploadedUrl || selectedExistingResume) && (
                  <motion.div 
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="flex flex-col gap-3"
                  >
                    <div className="flex items-center gap-2 p-4 bg-green-50 rounded-xl border border-green-200">
                      <Badge variant="success">✓</Badge>
                      <span className="text-sm text-green-700 font-medium">
                        {selectedExistingResume 
                          ? `Selected: ${existingResumes.find((r: ResumeItem) => r.id === selectedExistingResume)?.name}`
                          : `Resume uploaded: ${uploadedFileName}`
                        }
                      </span>
                    </div>
                    {jobRole && (
                      <Button
                        onClick={() => handleAnalyze()}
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
            <Select
              value={jobRole}
              onValueChange={async (value) => {
                setJobRole(value);
                // Automatically trigger analysis if resume is already uploaded
                if (uploadedUrl && value) {
                  await handleAnalyze(value);
                }
              }}
              placeholder="Select a role"
            >
              {JOB_ROLES.map((role) => (
                <SelectItem key={role} value={role}>
                  {role}
                </SelectItem>
              ))}
            </Select>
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
              disabled={!jobRole || (!uploadedUrl && !selectedExistingResume)}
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
            disabled={!selectedExistingResume && !uploadedUrl}
            size="lg"
            className="min-h-[48px]"
          >
            Next →
          </Button>
        )}
        {currentStep === 2 && (
          <Button
            onClick={handleStartInterview}
            disabled={!jobRole || (!uploadedUrl && !selectedExistingResume)}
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
