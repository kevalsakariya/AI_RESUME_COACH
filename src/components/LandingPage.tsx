'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';

export default function LandingPage() {
  return (
    <motion.div
      className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Header with glass morphism */}
      <header className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-md border-b border-gray-200 z-50 h-[72px]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex justify-between items-center">
          <motion.div
            className="flex items-center gap-2"
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center">
              <span className="text-white text-lg sm:text-xl font-bold">AI</span>
            </div>
            <span className="text-lg sm:text-xl font-bold text-gray-900">Interview Coach</span>
          </motion.div>
          <motion.div
            className="flex gap-2 sm:gap-3"
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <Button variant="ghost" size="default" className="min-h-[44px]">Login</Button>
            <Button size="default" className="min-h-[44px]">Get Started</Button>
          </motion.div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-24 sm:pt-32 md:pt-40 pb-16 sm:pb-20 md:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <motion.h1
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4 sm:mb-6 leading-tight"
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            Master Your Next Interview with AI
          </motion.h1>
          <motion.p
            className="text-base sm:text-lg md:text-xl text-gray-600 mb-6 sm:mb-8 max-w-2xl mx-auto leading-relaxed"
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
          >
            Practice real interview questions with intelligent feedback and personalized coaching
          </motion.p>
          <motion.div
            className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center"
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.6 }}
          >
            <Button size="lg" className="text-base sm:text-lg px-6 sm:px-8 min-h-[48px]">
              Start Free Practice
            </Button>
            <Button variant="outline" size="lg" className="text-base sm:text-lg px-6 sm:px-8 min-h-[48px]">
              Watch Demo
            </Button>
          </motion.div>
          
          {/* Feature Preview Image Placeholder */}
          <motion.div 
            className="mt-16 max-w-4xl mx-auto"
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.8 }}
          >
            <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-8 border border-gray-200">
              <div className="bg-white rounded-xl p-6 shadow-lg">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center">
                    <span className="text-white text-lg">🤖</span>
                  </div>
                  <div className="flex-1 bg-gray-100 rounded-lg p-3">
                    <p className="text-sm text-gray-700">Tell me about a challenging project you led...</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gray-300 flex items-center justify-center ml-auto">
                    <span className="text-gray-600 text-lg">👤</span>
                  </div>
                  <div className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg p-3">
                    <p className="text-sm text-white">I led a team of 5 developers to build...</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            className="text-2xl sm:text-3xl font-bold text-gray-900 text-center mb-8 sm:mb-12"
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            Why Choose AI Interview Coach?
          </motion.h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {[
              {
                icon: '⚡',
                title: 'Real-time Feedback',
                description: 'Get instant analysis of your answers with actionable suggestions for improvement'
              },
              {
                icon: '🎯',
                title: 'Multi-mode Practice',
                description: 'Choose from Normal, Smart, or Ultra-Pro modes based on your preparation level'
              },
              {
                icon: '📊',
                title: 'Analytics Dashboard',
                description: 'Track your progress over time with detailed performance metrics and insights'
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.9 + index * 0.1 }}
              >
                <Card variant="elevated" className="h-full">
                  <CardContent className="p-4 sm:p-6">
                    <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-xl bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center mb-3 sm:mb-4">
                      <span className="text-2xl sm:text-3xl">{feature.icon}</span>
                    </div>
                    <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                    <p className="text-sm sm:text-base text-gray-600 leading-relaxed">{feature.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-white py-6 sm:py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4 sm:gap-6">
          <p className="text-sm sm:text-base text-gray-600">© 2024 AI Interview Coach. All rights reserved.</p>
          <div className="flex gap-4 sm:gap-6">
            <a href="#" className="text-sm sm:text-base text-gray-600 hover:text-gray-900 transition-colors">Privacy</a>
            <a href="#" className="text-sm sm:text-base text-gray-600 hover:text-gray-900 transition-colors">Terms</a>
            <a href="#" className="text-sm sm:text-base text-gray-600 hover:text-gray-900 transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </motion.div>
  );
}
