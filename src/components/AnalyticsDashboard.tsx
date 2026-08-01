'use client';

import React, { useCallback, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import axios from 'axios';

interface Interview {
  _id: string;
  jobRole: string;
  experienceLevel: string;
  mode: string;
  score?: number;
  createdAt: string;
  sessions: unknown[];
}

export default function AnalyticsDashboard() {
  const [interviews, setInterviews] = useState<Interview[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');

  const fetchInterviews = useCallback(async () => {
    try {
      const response = await axios.get('/api/v1/interview/interviews', {
        withCredentials: true,
      });
      setInterviews(response.data.interviews);
    } catch (error) {
      console.error('Failed to fetch interviews:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      fetchInterviews();
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, [fetchInterviews]);

  const averageScore = interviews.length > 0
    ? interviews.reduce((sum, i) => sum + (i.score || 0), 0) / interviews.length
    : 0;

  const interviewsByMode = interviews.reduce((acc, interview) => {
    acc[interview.mode] = (acc[interview.mode] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const interviewsByRole = interviews.reduce((acc, interview) => {
    acc[interview.jobRole] = (acc[interview.jobRole] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  if (loading) {
    return (
      <motion.div 
        className="max-w-6xl mx-auto p-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <div className="text-center py-12">
          <div className="inline-block">
            <motion.div 
              className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full"
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            />
          </div>
          <p className="mt-4 text-gray-600">Loading analytics...</p>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      className="max-w-6xl mx-auto p-4 sm:p-6 space-y-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      {/* Header with Logo and Navigation - Glass morphism */}
      <div className="bg-white/80 backdrop-blur-md border border-gray-200 rounded-2xl p-4 sm:p-6 shadow-sm h-16 sm:h-auto flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center">
            <span className="text-white text-lg sm:text-xl font-bold">AI</span>
          </div>
          <span className="text-lg sm:text-xl font-bold text-gray-900">Dashboard</span>
        </div>
        <div className="flex gap-2 sm:gap-3">
          <Button className="min-h-[44px]">New Interview</Button>
          <Button variant="outline" className="min-h-[44px]">Settings</Button>
          <Button variant="outline" className="min-h-[44px]">Profile</Button>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex gap-2 border-b border-gray-200 pb-2">
        {['Overview', 'Progress', 'History', 'Settings'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab.toLowerCase())}
            className={`px-4 py-2 font-medium transition-colors ${
              activeTab === tab.toLowerCase()
                ? 'text-blue-600 border-b-2 border-blue-600'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {activeTab === 'overview' && (
        <>
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <h1 className="text-3xl font-bold text-gray-900">Overview</h1>
            <Button 
              onClick={fetchInterviews} 
              variant="secondary"
            >
              Refresh
            </Button>
          </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card variant="elevated">
            <CardHeader>
              <CardTitle className="text-sm font-medium text-gray-600">Total Interviews</CardTitle>
            </CardHeader>
            <CardContent>
              <motion.div 
                className="text-3xl font-bold text-gray-900"
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.2, type: "spring" }}
              >
                {interviews.length}
              </motion.div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
        >
          <Card variant="elevated">
            <CardHeader>
              <CardTitle className="text-sm font-medium text-gray-600">Average Score</CardTitle>
            </CardHeader>
            <CardContent>
              <motion.div 
                className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.25, type: "spring" }}
              >
                {Math.round(averageScore)}/100
              </motion.div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card variant="elevated">
            <CardHeader>
              <CardTitle className="text-sm font-medium text-gray-600">Completed Sessions</CardTitle>
            </CardHeader>
            <CardContent>
              <motion.div 
                className="text-3xl font-bold text-gray-900"
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.3, type: "spring" }}
              >
                {interviews.reduce((sum, i) => sum + i.sessions.length, 0)}
              </motion.div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
        >
          <Card variant="elevated">
            <CardHeader>
              <CardTitle className="text-sm font-medium text-gray-600">Most Used Mode</CardTitle>
            </CardHeader>
            <CardContent>
              <motion.div 
                className="text-3xl font-bold capitalize text-gray-900"
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.35, type: "spring" }}
              >
                {Object.entries(interviewsByMode).sort((a, b) => b[1] - a[1])[0]?.[0] || 'N/A'}
              </motion.div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card variant="elevated">
            <CardHeader>
              <CardTitle className="text-xl">Interviews by Mode</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {Object.entries(interviewsByMode).map(([mode, count], index) => (
                  <motion.div 
                    key={mode} 
                    className="flex items-center justify-between"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 + index * 0.1 }}
                  >
                    <span className="capitalize text-gray-700 font-medium">{mode}</span>
                    <div className="flex items-center gap-2">
                      <div className="w-32 bg-gray-200 rounded-full h-2 overflow-hidden">
                        <motion.div 
                          className="bg-gradient-to-r from-blue-600 to-purple-600 h-2 rounded-full"
                          initial={{ width: 0 }}
                          animate={{ width: `${(count / interviews.length) * 100}%` }}
                          transition={{ delay: 0.5 + index * 0.1, duration: 0.5 }}
                        />
                      </div>
                      <Badge variant="info" className="text-sm">{count}</Badge>
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
        >
          <Card variant="elevated">
            <CardHeader>
              <CardTitle className="text-xl">Interviews by Job Role</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {Object.entries(interviewsByRole)
                  .sort((a, b) => b[1] - a[1])
                  .slice(0, 5)
                  .map(([role, count], index) => (
                    <motion.div 
                      key={role} 
                      className="flex items-center justify-between"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.45 + index * 0.1 }}
                    >
                      <span className="text-gray-700 font-medium">{role}</span>
                      <div className="flex items-center gap-2">
                        <div className="w-32 bg-gray-200 rounded-full h-2 overflow-hidden">
                          <motion.div 
                            className="bg-gradient-to-r from-green-500 to-green-600 h-2 rounded-full"
                            initial={{ width: 0 }}
                            animate={{ width: `${(count / interviews.length) * 100}%` }}
                            transition={{ delay: 0.55 + index * 0.1, duration: 0.5 }}
                          />
                        </div>
                        <Badge variant="success" className="text-sm">{count}</Badge>
                      </div>
                    </motion.div>
                  ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <Card variant="elevated">
          <CardHeader>
            <CardTitle className="text-xl">Recent Interviews</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {interviews.slice(0, 10).map((interview, index) => (
                <motion.div
                  key={interview._id}
                  className="flex items-center justify-between p-4 border border-gray-200 rounded-xl hover:border-blue-300 hover:bg-blue-50 transition-all cursor-pointer"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + index * 0.05 }}
                  whileHover={{ scale: 1.01 }}
                >
                  <div>
                    <h3 className="font-semibold text-gray-900">{interview.jobRole}</h3>
                    <p className="text-sm text-gray-600 mt-1">
                      <Badge variant="info" className="mr-2">{interview.mode}</Badge>
                      {interview.experienceLevel} level
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-bold text-gray-900">
                      {interview.score !== undefined ? `${Math.round(interview.score)}/100` : 'N/A'}
                    </div>
                    <div className="text-sm text-gray-500 mt-1">
                      {new Date(interview.createdAt).toLocaleDateString()}
                    </div>
                  </div>
                </motion.div>
              ))}
              {interviews.length === 0 && (
                <motion.div 
                  className="text-center py-12"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <p className="text-gray-500">No interviews yet</p>
                  <p className="text-sm text-gray-400 mt-1">Start your first interview to see analytics</p>
                </motion.div>
              )}
            </div>
          </CardContent>
        </Card>
      </motion.div>
        </>
      )}
      {activeTab !== 'overview' && (
        <div className="text-center py-12">
          <p className="text-gray-500">Coming soon...</p>
        </div>
      )}
    </motion.div>
  );
}
