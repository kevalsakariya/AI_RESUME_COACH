'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { Badge } from './ui/badge';
import { generatePDFReport } from '@/lib/pdf-export';

interface InterviewResultsProps {
  results: InterviewResultsData;
  onReset: () => void;
}

interface InterviewEvaluation {
  score: number;
  technicalAccuracy?: number;
  communication?: number;
  professionalism?: number;
  confidence?: number;
  completeness?: number;
  feedback: string;
  improvedAnswer?: string;
}

export interface InterviewResultsData {
  score?: number;
  strengths?: string[];
  weaknesses?: string[];
  answers?: Array<{ question: string; answer: string }>;
  evaluations?: InterviewEvaluation[];
}

export default function InterviewResults({ results, onReset }: InterviewResultsProps) {
  const { score, strengths, weaknesses, answers, evaluations } = results;
  const [animatedScore, setAnimatedScore] = useState(0);
  const [showDetails, setShowDetails] = useState(-1);

  // Calculate averages
  const avgScores = React.useMemo(() => {
    if (!evaluations || evaluations.length === 0) return null;
    const sums = evaluations.reduce((acc, curr) => ({
      technicalAccuracy: (acc.technicalAccuracy || 0) + (curr.technicalAccuracy || 0),
      communication: (acc.communication || 0) + (curr.communication || 0),
      professionalism: (acc.professionalism || 0) + (curr.professionalism || 0),
      confidence: (acc.confidence || 0) + (curr.confidence || 0),
      completeness: (acc.completeness || 0) + (curr.completeness || 0),
    }), {
      technicalAccuracy: 0,
      communication: 0,
      professionalism: 0,
      confidence: 0,
      completeness: 0,
    });
    const len = evaluations.length;
    return {
      technicalAccuracy: Math.round(sums.technicalAccuracy / len),
      communication: Math.round(sums.communication / len),
      professionalism: Math.round(sums.professionalism / len),
      confidence: Math.round(sums.confidence / len),
      completeness: Math.round(sums.completeness / len),
    };
  }, [evaluations]);

  useEffect(() => {
    if (score !== undefined) {
      const duration = 1500;
      const start = performance.now();
      const animate = (currentTime: number) => {
        const elapsed = currentTime - start;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setAnimatedScore(Math.round(score * eased));
        if (progress < 1) {
          requestAnimationFrame(animate);
        }
      };
      requestAnimationFrame(animate);
    }
  }, [score]);

  return (
    <motion.div
      className="max-w-4xl mx-auto p-4 sm:p-6 space-y-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      {/* Header with navigation buttons - Glass morphism */}
      <div className="bg-white/80 backdrop-blur-md border border-gray-200 rounded-2xl p-4 sm:p-6 shadow-sm h-16 sm:h-auto flex items-center justify-between">
        <div className="flex items-center gap-2 sm:gap-3">
          <Button variant="ghost" onClick={onReset} className="min-h-[44px]">
            ← Dashboard
          </Button>
          <h1 className="text-lg sm:text-3xl font-bold text-gray-900">Interview Results</h1>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => alert('Share functionality')} className="min-h-[44px]">
            Share
          </Button>
          <Button variant="outline" onClick={() => generatePDFReport({ ...results, answers: results.answers || [], date: new Date() })} className="min-h-[44px]">
            PDF
          </Button>
        </div>
      </div>

      <Card variant="elevated">
        <CardHeader>
          <CardDescription>Here&apos;s a summary of your interview performance</CardDescription>
        </CardHeader>
        <CardContent>
          {score !== undefined && (
            <motion.div 
              className="mb-6 text-center"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.4 }}
            >
              <h3 className="text-2xl font-bold mb-4 text-gray-900">Overall Score</h3>
              <div className="relative inline-block">
                {/* Circular Progress Indicator */}
                <div className="relative w-48 h-48 mx-auto">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle
                      cx="96"
                      cy="96"
                      r="88"
                      stroke="#e5e7eb"
                      strokeWidth="12"
                      fill="none"
                    />
                    <motion.circle
                      cx="96"
                      cy="96"
                      r="88"
                      stroke="url(#gradient)"
                      strokeWidth="12"
                      fill="none"
                      strokeLinecap="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: score / 100 }}
                      transition={{ delay: 0.3, duration: 1.5, ease: "easeOut" }}
                      style={{
                        strokeDasharray: "553",
                        strokeDashoffset: 0,
                      }}
                    />
                    <defs>
                      <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#2563eb" />
                        <stop offset="100%" stopColor="#9333ea" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <motion.div 
                      className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"
                      initial={{ scale: 0.5, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: 0.3, duration: 0.5, type: "spring" }}
                    >
                      {animatedScore}
                    </motion.div>
                  </div>
                </div>
                <motion.div 
                  className="mt-4"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.8, type: "spring" }}
                >
                  <Badge 
                    variant={score >= 80 ? 'success' : score >= 60 ? 'warning' : 'error'}
                    size="lg"
                  >
                    {score >= 80 ? 'Excellent' : score >= 60 ? 'Good' : 'Needs Improvement'}
                  </Badge>
                </motion.div>
                
                {avgScores && (
                  <motion.div 
                    className="grid grid-cols-2 md:grid-cols-5 gap-3 mt-8 mx-auto max-w-2xl"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1 }}
                  >
                    <div className="bg-white p-3 rounded-xl border border-gray-100 shadow-sm">
                      <p className="text-sm text-gray-500 mb-1">Technical</p>
                      <p className="text-xl font-bold text-blue-600">{avgScores.technicalAccuracy}</p>
                    </div>
                    <div className="bg-white p-3 rounded-xl border border-gray-100 shadow-sm">
                      <p className="text-sm text-gray-500 mb-1">Communication</p>
                      <p className="text-xl font-bold text-blue-600">{avgScores.communication}</p>
                    </div>
                    <div className="bg-white p-3 rounded-xl border border-gray-100 shadow-sm">
                      <p className="text-sm text-gray-500 mb-1">Professionalism</p>
                      <p className="text-xl font-bold text-blue-600">{avgScores.professionalism}</p>
                    </div>
                    <div className="bg-white p-3 rounded-xl border border-gray-100 shadow-sm">
                      <p className="text-sm text-gray-500 mb-1">Confidence</p>
                      <p className="text-xl font-bold text-blue-600">{avgScores.confidence}</p>
                    </div>
                    <div className="bg-white p-3 rounded-xl border border-gray-100 shadow-sm">
                      <p className="text-sm text-gray-500 mb-1">Depth</p>
                      <p className="text-xl font-bold text-blue-600">{avgScores.completeness}</p>
                    </div>
                  </motion.div>
                )}
              </div>
            </motion.div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            {strengths && strengths.length > 0 && (
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
              >
                <h3 className="text-xl font-semibold mb-3 text-green-700 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center">
                    ✓
                  </span>
                  Strengths
                </h3>
                <ul className="space-y-2">
                  {strengths.map((strength: string, index: number) => (
                    <motion.li 
                      key={index} 
                      className="flex items-start p-3 bg-green-50 rounded-lg"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.5 + index * 0.1 }}
                    >
                      <span className="text-green-600 mr-2 mt-0.5">•</span>
                      <span className="text-gray-700">{strength}</span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            )}

            {weaknesses && weaknesses.length > 0 && (
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
              >
                <h3 className="text-xl font-semibold mb-3 text-orange-700 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-orange-100 flex items-center justify-center">
                    !
                  </span>
                  Areas for Improvement
                </h3>
                <ul className="space-y-2">
                  {weaknesses.map((weakness: string, index: number) => (
                    <motion.li 
                      key={index} 
                      className="flex items-start p-3 bg-orange-50 rounded-lg"
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.5 + index * 0.1 }}
                    >
                      <span className="text-orange-600 mr-2 mt-0.5">•</span>
                      <span className="text-gray-700">{weakness}</span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            )}
          </div>
        </CardContent>
      </Card>

      {evaluations && evaluations.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <Card variant="elevated">
            <CardHeader>
              <CardTitle className="text-2xl">Detailed Feedback</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {evaluations.map((evaluation: InterviewEvaluation, index: number) => (
                <motion.div 
                  key={index} 
                  className="border border-gray-200 rounded-xl overflow-hidden"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 + index * 0.1 }}
                >
                  <div 
                    className="p-4 bg-gray-50 cursor-pointer flex justify-between items-center"
                    onClick={() => setShowDetails(showDetails === index ? -1 : index)}
                  >
                    <div className="flex items-center gap-3">
                      <span className="font-semibold text-gray-900">Question {index + 1}</span>
                      <Badge 
                        variant={evaluation.score >= 80 ? 'success' : evaluation.score >= 60 ? 'warning' : 'error'}
                      >
                        {evaluation.score}/100
                      </Badge>
                    </div>
                    <motion.div
                      animate={{ rotate: showDetails === index ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      ▼
                    </motion.div>
                  </div>
                  <AnimatePresence>
                    {showDetails === index && (
                      <motion.div 
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className="p-4 bg-white">
                          <div className="grid grid-cols-2 md:grid-cols-5 gap-2 mb-4">
                            <div className="bg-gray-50 p-2 rounded text-center"><span className="block text-xs text-gray-500">Tech</span><span className="font-semibold text-sm">{evaluation.technicalAccuracy || '-'}</span></div>
                            <div className="bg-gray-50 p-2 rounded text-center"><span className="block text-xs text-gray-500">Comm</span><span className="font-semibold text-sm">{evaluation.communication || '-'}</span></div>
                            <div className="bg-gray-50 p-2 rounded text-center"><span className="block text-xs text-gray-500">Prof</span><span className="font-semibold text-sm">{evaluation.professionalism || '-'}</span></div>
                            <div className="bg-gray-50 p-2 rounded text-center"><span className="block text-xs text-gray-500">Conf</span><span className="font-semibold text-sm">{evaluation.confidence || '-'}</span></div>
                            <div className="bg-gray-50 p-2 rounded text-center"><span className="block text-xs text-gray-500">Depth</span><span className="font-semibold text-sm">{evaluation.completeness || '-'}</span></div>
                          </div>
                          <p className="text-sm text-gray-700 mb-3 leading-relaxed">{evaluation.feedback}</p>
                          {evaluation.improvedAnswer && (
                            <div className="p-3 bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg border border-blue-200">
                              <p className="text-xs font-semibold text-blue-800 mb-1">Suggested Improvement:</p>
                              <p className="text-sm text-blue-900 leading-relaxed">{evaluation.improvedAnswer}</p>
                            </div>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </CardContent>
          </Card>
        </motion.div>
      )}

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
      >
        <Card variant="elevated">
          <CardHeader>
            <CardTitle className="text-2xl">Interview Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              <motion.div 
                className="p-4 bg-gray-50 rounded-xl text-center"
                whileHover={{ scale: 1.02 }}
              >
                <p className="text-3xl font-bold text-gray-900">{answers?.length || 0}</p>
                <p className="text-sm text-gray-600 mt-1">Total Questions</p>
              </motion.div>
              <motion.div 
                className="p-4 bg-gray-50 rounded-xl text-center"
                whileHover={{ scale: 1.02 }}
              >
                <p className="text-3xl font-bold text-gray-900">
                  {score !== undefined ? Math.round(score) : 'N/A'}
                </p>
                <p className="text-sm text-gray-600 mt-1">Average Score</p>
              </motion.div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      <motion.div 
        className="flex gap-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9 }}
      >
        <Button 
          onClick={onReset} 
          className="flex-1"
          size="lg"
        >
          Practice Again
        </Button>
        <Button
          variant="secondary"
          className="flex-1"
          size="lg"
          onClick={() => generatePDFReport({ ...results, answers: results.answers || [], date: new Date() })}
        >
          Download Report
        </Button>
        <Button
          variant="outline"
          className="flex-1"
          size="lg"
          onClick={() => alert('Share functionality')}
        >
          Share Results
        </Button>
      </motion.div>
    </motion.div>
  );
}
