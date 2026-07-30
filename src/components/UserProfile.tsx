'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';

export default function UserProfile() {
  const [name, setName] = useState('John Doe');
  const [email, setEmail] = useState('john@example.com');
  const [role, setRole] = useState('Software Developer');
  const [defaultMode, setDefaultMode] = useState('smart');
  const [defaultExperience, setDefaultExperience] = useState('mid');
  const [voiceRecognition, setVoiceRecognition] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [notifications, setNotifications] = useState(true);
  const [savedResumes, setSavedResumes] = useState([
    { id: 1, name: 'Resume_2024.pdf', date: '2024-01-15' },
    { id: 2, name: 'Resume_Tech.pdf', date: '2024-02-20' },
  ]);

  const handleSaveChanges = () => {
    alert('Changes saved successfully!');
  };

  const handleDeleteResume = (id: number) => {
    setSavedResumes(prev => prev.filter(resume => resume.id !== id));
  };

  const handleUploadResume = () => {
    const fileInput = document.createElement('input');
    fileInput.type = 'file';
    fileInput.accept = '.pdf';
    fileInput.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) {
        setSavedResumes(prev => [
          ...prev,
          { id: Date.now(), name: file.name, date: new Date().toISOString().split('T')[0] }
        ]);
      }
    };
    fileInput.click();
  };

  return (
    <motion.div 
      className="max-w-4xl mx-auto p-6 space-y-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      {/* Header - Glass morphism */}
      <div className="bg-white/80 backdrop-blur-md border border-gray-200 rounded-2xl p-4 sm:p-6 shadow-sm h-16 sm:h-auto flex items-center justify-between">
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="flex gap-2 items-center">
            <Button variant="ghost" onClick={() => window.location.href = '/dashboard'} className="min-h-[44px]">← Dashboard</Button>
            <Button variant="ghost" onClick={() => window.location.href = '/profile'} className="min-h-[44px]">Profile</Button>
          </div>
          <h1 className="text-lg sm:text-3xl font-bold text-gray-900">Profile</h1>
        </div>
        <Button onClick={handleSaveChanges} className="min-h-[44px]">Save Changes</Button>
      </div>

      {/* Profile Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <Card variant="elevated">
          <CardHeader>
            <CardTitle className="text-2xl">Profile Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Avatar Upload */}
            <div className="flex items-center gap-6">
              <motion.div 
                className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center cursor-pointer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="text-white text-3xl font-bold">JD</span>
              </motion.div>
              <div>
                <p className="font-medium text-gray-900">Profile Picture</p>
                <p className="text-sm text-gray-600 mt-1">Click to upload new avatar</p>
              </div>
            </div>

            {/* Basic Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2 text-gray-700">Name</label>
                <Input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2 text-gray-700">Email</label>
                <Input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="john@example.com"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium mb-2 text-gray-700">Role</label>
                <Input
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  placeholder="Software Developer"
                />
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Preferences */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <Card variant="elevated">
          <CardHeader>
            <CardTitle className="text-2xl">Preferences</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-700">Default Interview Mode</label>
              <motion.select
                value={defaultMode}
                onChange={(e) => setDefaultMode(e.target.value)}
                className="w-full h-12 rounded-xl border border-gray-200 bg-white px-4 text-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              >
                <option value="normal">Normal</option>
                <option value="smart">Smart</option>
                <option value="ultra-pro">Ultra-Pro</option>
              </motion.select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2 text-gray-700">Default Experience Level</label>
              <motion.select
                value={defaultExperience}
                onChange={(e) => setDefaultExperience(e.target.value)}
                className="w-full h-12 rounded-xl border border-gray-200 bg-white px-4 text-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              >
                <option value="entry">Entry Level</option>
                <option value="mid">Mid Level</option>
                <option value="senior">Senior</option>
                <option value="lead">Lead/Principal</option>
              </motion.select>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                <div>
                  <p className="font-medium text-gray-900">Voice Recognition</p>
                  <p className="text-sm text-gray-600 mt-1">Enable voice input for answers</p>
                </div>
                <motion.button
                  onClick={() => setVoiceRecognition(!voiceRecognition)}
                  className={`w-14 h-8 rounded-full p-1 transition-colors ${
                    voiceRecognition ? 'bg-blue-600' : 'bg-gray-300'
                  }`}
                  whileTap={{ scale: 0.95 }}
                >
                  <motion.div
                    className="w-6 h-6 bg-white rounded-full shadow-md"
                    animate={{ x: voiceRecognition ? 24 : 0 }}
                    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                  />
                </motion.button>
              </div>

              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                <div>
                  <p className="font-medium text-gray-900">Dark Mode</p>
                  <p className="text-sm text-gray-600 mt-1">Switch to dark theme</p>
                </div>
                <motion.button
                  onClick={() => setDarkMode(!darkMode)}
                  className={`w-14 h-8 rounded-full p-1 transition-colors ${
                    darkMode ? 'bg-blue-600' : 'bg-gray-300'
                  }`}
                  whileTap={{ scale: 0.95 }}
                >
                  <motion.div
                    className="w-6 h-6 bg-white rounded-full shadow-md"
                    animate={{ x: darkMode ? 24 : 0 }}
                    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                  />
                </motion.button>
              </div>

              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                <div>
                  <p className="font-medium text-gray-900">Notifications</p>
                  <p className="text-sm text-gray-600 mt-1">Receive email notifications</p>
                </div>
                <motion.button
                  onClick={() => setNotifications(!notifications)}
                  className={`w-14 h-8 rounded-full p-1 transition-colors ${
                    notifications ? 'bg-blue-600' : 'bg-gray-300'
                  }`}
                  whileTap={{ scale: 0.95 }}
                >
                  <motion.div
                    className="w-6 h-6 bg-white rounded-full shadow-md"
                    animate={{ x: notifications ? 24 : 0 }}
                    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                  />
                </motion.button>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Saved Resumes */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <Card variant="elevated">
          <CardHeader>
            <CardTitle className="text-2xl">Saved Resumes</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {savedResumes.map((resume) => (
              <motion.div
                key={resume.id}
                className="flex items-center justify-between p-4 bg-gray-50 rounded-xl"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + resume.id * 0.1 }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-red-100 flex items-center justify-center">
                    <span className="text-red-600 text-lg">📄</span>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{resume.name}</p>
                    <p className="text-sm text-gray-600">{resume.date}</p>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleDeleteResume(resume.id)}
                  className="text-red-600 hover:text-red-700 hover:bg-red-50"
                >
                  Delete
                </Button>
              </motion.div>
            ))}
            <Button
              variant="outline"
              className="w-full"
              onClick={handleUploadResume}
            >
              + Upload New Resume
            </Button>
          </CardContent>
        </Card>
      </motion.div>

      {/* Account Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <Card variant="elevated">
          <CardContent className="p-6">
            <div className="flex gap-4">
              <Button
                variant="outline"
                className="flex-1 text-red-600 border-red-200 hover:bg-red-50"
                onClick={() => alert('Delete account functionality')}
              >
                Delete Account
              </Button>
              <Button
                variant="outline"
                className="flex-1"
                onClick={() => alert('Sign out functionality')}
              >
                Sign Out
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  );
}
