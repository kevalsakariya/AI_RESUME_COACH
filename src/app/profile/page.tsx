'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';
import { authClient } from '@/lib/auth-client';
import { UploadButton } from '@/lib/uploadthing';
import axios from 'axios';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000';

type ActivityItem = {
  id: number;
  type: 'interview';
  title: string;
  date: string;
  status: 'completed' | 'in_progress';
};

type ResumeItem = {
  id: string;
  name: string;
  url: string;
  uploadedAt: string;
};

export default function ProfilePage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<'info' | 'settings' | 'activity' | 'resume'>('info');
  const [nameDraft, setNameDraft] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [activityHistory] = useState<ActivityItem[]>([
    { id: 1, type: 'interview', title: 'Technical Interview - Frontend', date: '2024-01-15', status: 'completed' },
    { id: 2, type: 'interview', title: 'Behavioral Interview', date: '2024-01-10', status: 'completed' },
    { id: 3, type: 'interview', title: 'System Design Interview', date: '2024-01-05', status: 'in_progress' },
  ]);
  const [resumes, setResumes] = useState<ResumeItem[]>([]);
  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;
  const profileName = nameDraft ?? user?.name ?? '';
  const profileEmail = user?.email ?? '';

  useEffect(() => {
    if (isPending) {
      return;
    }

    if (!user) {
      router.push('/auth/signin');
    }
  }, [isPending, router, user]);

  useEffect(() => {
    if (activeTab === 'resume' && user) {
      fetchResumes();
    }
  }, [activeTab, user]);

  const fetchResumes = async () => {
    try {
      console.log('[PROFILE PAGE] Fetching resumes with cookies');
      const response = await axios.get(`${API_BASE_URL}/api/v1/resume/list`, {
        withCredentials: true,
      });
      
      console.log('[PROFILE PAGE] Fetched resumes data:', response.data);
      console.log('[PROFILE PAGE] Number of resumes:', response.data.resumes?.length || 0);
      setResumes(response.data.resumes || []);
    } catch (error) {
      console.error('[PROFILE PAGE] Failed to fetch resumes:', error);
      if (axios.isAxiosError(error) && error.response?.status === 401) {
        console.error('[PROFILE PAGE] Authentication required, redirecting to login');
        router.push('/auth/signin');
      }
    }
  };

  const handleUploadComplete = async (res: any[]) => {
    if (res && res.length > 0) {
      const uploadedFile = res[0];
      toast.loading('Uploading resume and extracting text...', { id: 'resume-upload' });
      
      try {
        console.log('[PROFILE PAGE] Uploading resume to backend');
        const response = await axios.post(`${API_BASE_URL}/api/v1/resume/upload`, {
          fileUrl: uploadedFile.url,
          fileName: uploadedFile.name,
          fileSize: uploadedFile.size,
        }, {
          withCredentials: true,
          headers: {
            'Content-Type': 'application/json',
          },
        });

        console.log('[PROFILE PAGE] Upload response data:', response.data);
        const newResume: ResumeItem = {
          id: response.data.resume?.id || Date.now().toString(),
          name: uploadedFile.name,
          url: uploadedFile.url,
          uploadedAt: new Date().toISOString(),
        };
        setResumes(prev => [...prev, newResume]);
        toast.success('Resume uploaded successfully!', { id: 'resume-upload' });
        // Refresh the resume list
        fetchResumes();
      } catch (error) {
        console.error('[PROFILE PAGE] Upload exception:', error);
        toast.error('Failed to process resume', { id: 'resume-upload' });
      }
    }
  };

  const handleDeleteResume = async (id: string) => {
    try {
      await axios.delete(`/api/v1/resume/${id}`, {
        withCredentials: true,
      });
      setResumes(prev => prev.filter(r => r.id !== id));
      toast.success('Resume deleted successfully');
    } catch (error) {
      console.error('Failed to delete resume:', error);
      toast.error('Failed to delete resume');
    }
  };

  const handleSignOut = async () => {
    try {
      await authClient.signOut({
        fetchOptions: {
          onSuccess: () => router.push('/'),
        },
      });
    } catch (error) {
      console.error('Sign out failed:', error);
    }
  };

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    try {
      await axios.put('/api/v1/user/profile', {
        name: profileName,
      }, {
        withCredentials: true,
        headers: { 'Content-Type': 'application/json' },
      });

      toast.success('Profile updated successfully');
    } catch (error) {
      console.error('Profile update failed:', error);
      toast.error('Failed to update profile');
    } finally {
      setSaving(false);
    }
  };

  if (isPending || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-900">AI Interview Coach</h1>
          <Button variant="outline" size="sm" onClick={() => router.push('/')}>
            Back to Home
          </Button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Profile Header */}
          <Card className="mb-6">
            <CardContent className="p-6">
              <div className="flex items-center gap-6">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white text-2xl font-bold">
                  {(profileName || 'U').charAt(0).toUpperCase()}
                </div>
                <div className="flex-1">
                  <h2 className="text-2xl font-bold text-gray-900">{profileName || 'User'}</h2>
                  <p className="text-gray-600">{profileEmail || 'user@example.com'}</p>
                </div>
                <Button variant="outline" onClick={handleSignOut}>
                  Sign Out
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Tabs */}
          <div className="flex gap-2 mb-6 border-b border-gray-200">
            <button
              onClick={() => setActiveTab('info')}
              className={`px-6 py-3 font-medium transition-colors ${
                activeTab === 'info'
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              User Information
            </button>
            <button
              onClick={() => setActiveTab('settings')}
              className={`px-6 py-3 font-medium transition-colors ${
                activeTab === 'settings'
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Account Settings
            </button>
            <button
              onClick={() => setActiveTab('activity')}
              className={`px-6 py-3 font-medium transition-colors ${
                activeTab === 'activity'
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Activity History
            </button>
            <button
              onClick={() => setActiveTab('resume')}
              className={`px-6 py-3 font-medium transition-colors ${
                activeTab === 'resume'
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Resumes
            </button>
          </div>

          {/* Tab Content */}
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
          >
            {activeTab === 'info' && (
              <Card>
                <CardHeader>
                  <CardTitle>User Information</CardTitle>
                  <CardDescription>View and manage your personal information</CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleUpdateProfile} className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Full Name
                      </label>
                      <Input
                        value={profileName}
                        onChange={(e) => setNameDraft(e.target.value)}
                        placeholder="John Doe"
                        className="h-12"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Email Address
                      </label>
                      <Input
                        value={profileEmail}
                        placeholder="john@example.com"
                        className="h-12"
                        disabled
                      />
                      <p className="text-xs text-gray-500 mt-1">Email cannot be changed</p>
                    </div>
                    <Button type="submit" loading={saving} className="w-full">
                      {saving ? 'Saving...' : 'Update Profile'}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            )}

            {activeTab === 'settings' && (
              <Card>
                <CardHeader>
                  <CardTitle>Account Settings</CardTitle>
                  <CardDescription>Manage your account preferences and security</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-gray-900">Security</h3>
                    <Button variant="outline" className="w-full">
                      Change Password
                    </Button>
                    <Button variant="outline" className="w-full">
                      Enable Two-Factor Authentication
                    </Button>
                  </div>
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-gray-900">Preferences</h3>
                    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div>
                        <p className="font-medium text-gray-900">Email Notifications</p>
                        <p className="text-sm text-gray-600">Receive interview reminders and tips</p>
                      </div>
                      <input type="checkbox" className="w-5 h-5 text-blue-600" defaultChecked />
                    </div>
                    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div>
                        <p className="font-medium text-gray-900">Dark Mode</p>
                        <p className="text-sm text-gray-600">Switch to dark theme</p>
                      </div>
                      <input type="checkbox" className="w-5 h-5 text-blue-600" />
                    </div>
                  </div>
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-gray-900">Danger Zone</h3>
                    <Button variant="destructive" className="w-full">
                      Delete Account
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {activeTab === 'activity' && (
              <Card>
                <CardHeader>
                  <CardTitle>Activity History</CardTitle>
                  <CardDescription>View your recent interview sessions and activities</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {activityHistory.map((activity) => (
                      <motion.div
                        key={activity.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                      >
                        <div className="flex items-center gap-4">
                          <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                            activity.type === 'interview' ? 'bg-blue-100' : 'bg-purple-100'
                          }`}>
                            {activity.type === 'interview' ? (
                              <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                              </svg>
                            ) : (
                              <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                              </svg>
                            )}
                          </div>
                          <div>
                            <p className="font-medium text-gray-900">{activity.title}</p>
                            <p className="text-sm text-gray-600">{activity.date}</p>
                          </div>
                        </div>
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-medium ${
                            activity.status === 'completed'
                              ? 'bg-green-100 text-green-700'
                              : 'bg-yellow-100 text-yellow-700'
                          }`}
                        >
                          {activity.status === 'completed' ? 'Completed' : 'In Progress'}
                        </span>
                      </motion.div>
                    ))}
                    {activityHistory.length === 0 && (
                      <div className="text-center py-8 text-gray-500">
                        <p>No activity history yet</p>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            )}

            {activeTab === 'resume' && (
              <Card>
                <CardHeader>
                  <CardTitle>My Resumes</CardTitle>
                  <CardDescription>Manage your uploaded resumes</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="w-full">
                    <div className="border-2 border-dashed border-blue-300 rounded-xl p-8 text-center bg-gradient-to-br from-blue-50 to-indigo-50 hover:border-blue-500 hover:from-blue-100 hover:to-indigo-100 transition-all cursor-pointer">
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
                          toast.error(msg);
                        }}
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    {resumes.map((resume) => (
                      <motion.div
                        key={resume.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                      >
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-lg bg-red-100 flex items-center justify-center">
                            <span className="text-red-600 text-lg">📄</span>
                          </div>
                          <div>
                            <p className="font-medium text-gray-900">{resume.name}</p>
                            <p className="text-sm text-gray-600">
                              {new Date(resume.uploadedAt).toLocaleDateString()}
                            </p>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => window.open(resume.url, '_blank')}
                          >
                            View
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleDeleteResume(resume.id)}
                            className="text-red-600 hover:text-red-700 hover:bg-red-50"
                          >
                            Delete
                          </Button>
                        </div>
                      </motion.div>
                    ))}
                    {resumes.length === 0 && (
                      <div className="text-center py-8 text-gray-500">
                        <p>No resumes uploaded yet</p>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            )}
          </motion.div>
        </motion.div>
      </main>
    </div>
  );
}
