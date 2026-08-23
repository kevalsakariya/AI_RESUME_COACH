'use client';

import React, { useEffect, useState, useCallback } from 'react';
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
  pros?: string[];
  cons?: string[];
}

export interface InterviewResultsData {
  score?: number;
  strengths?: string[];
  weaknesses?: string[];
  answers?: Array<{ question: string; answer: string }>;
  evaluations?: InterviewEvaluation[];
}

function renderSafeString(val: unknown): string {
  if (val === null || val === undefined) return '';
  if (typeof val === 'string') return val;
  if (typeof val === 'number' || typeof val === 'boolean') return String(val);
  if (typeof val === 'object') {
    const obj = val as Record<string, unknown>;
    if (obj.topic && obj.reason) return `${obj.topic}: ${obj.reason}`;
    if (obj.reason) return String(obj.reason);
    if (obj.topic) return String(obj.topic);
    if (obj.message) return String(obj.message);
    if (obj.text) return String(obj.text);
    return JSON.stringify(val);
  }
  return String(val);
}

export default function InterviewResults({ results, onReset }: InterviewResultsProps) {
  const { score, strengths, weaknesses, answers, evaluations } = results;
  const [animatedScore, setAnimatedScore] = useState(0);
  const [showDetails, setShowDetails] = useState(-1);

  const handleToggleDetails = useCallback((index: number) => {
    setShowDetails(showDetails === index ? -1 : index);
  }, [showDetails]);

  const handleDownloadPDF = useCallback(() => {
    generatePDFReport({ ...results, answers: results.answers || [], date: new Date() });
  }, [results]);

  const handleShare = useCallback(() => {
    alert('Share functionality');
  }, []);

  // Compute robust final score so it's never 0 or hardcoded constant
  const finalScore = React.useMemo(() => {
    if (typeof score === 'number' && score > 0) return score;
    if (evaluations && evaluations.length > 0) {
      const validScores = evaluations
        .map((e) => e.score || e.technicalAccuracy)
        .filter((s): s is number => typeof s === 'number' && s > 0);
      if (validScores.length > 0) {
        return Math.round(validScores.reduce((a, b) => a + b, 0) / validScores.length);
      }
    }
    if (answers && answers.length > 0) {
      const perAnswerScores = answers.map((a) => {
        const cleanAns = (a.answer || '').trim().toLowerCase();
        const words = cleanAns.split(/\s+/).length;
        if (!cleanAns || ['idk', "i don't know", 'dont know', 'no idea', 'skip', 'pass'].includes(cleanAns) || (words < 4 && ['know', 'sure', 'idea'].some(w => cleanAns.includes(w)))) {
          return 20;
        }
        return Math.min(95, Math.max(25, 40 + (words > 35 ? 35 : words > 15 ? 20 : 5)));
      });
      return Math.round(perAnswerScores.reduce((a, b) => a + b, 0) / perAnswerScores.length);
    }
    return 50;
  }, [score, evaluations, answers]);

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
    const duration = 1500;
    const start = performance.now();
    const animate = (currentTime: number) => {
      const elapsed = currentTime - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setAnimatedScore(Math.round(finalScore * eased));
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    requestAnimationFrame(animate);
  }, [finalScore]);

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
          <Button variant="outline" onClick={handleShare} className="min-h-[44px]">
            Share
          </Button>
          <Button variant="outline" onClick={handleDownloadPDF} className="min-h-[44px]">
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
                    />                    <motion.circle
                      cx="96"
                      cy="96"
                      r="88"
                      stroke="url(#gradient)"
                      strokeWidth="12"
                      fill="none"
                      strokeLinecap="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: finalScore / 100 }}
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
                    variant={finalScore >= 80 ? 'success' : finalScore >= 60 ? 'warning' : 'error'}
                    size="lg"
                  >
                    {finalScore >= 80 ? 'Excellent' : finalScore >= 60 ? 'Good' : 'Needs Improvement'}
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
                <h3 className="text-lg font-bold mb-3 text-emerald-950 flex items-center gap-2">
                  <span className="inline-flex items-center gap-1 bg-emerald-600 text-white text-xs font-bold px-2.5 py-1 rounded-full shadow-xs">
                    ✓ True
                  </span>
                  Overall Pros (Key Strengths)
                </h3>
                <ul className="space-y-2">
                  {strengths.map((strength: string, index: number) => (
                    <motion.li
                      key={index}
                      className="flex items-start p-3 bg-emerald-50/90 rounded-xl border border-emerald-200/80 shadow-xs"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.5 + index * 0.1 }}
                    >
                      <span className="text-emerald-600 mr-2 mt-0.5 font-bold">•</span>
                      <span className="text-emerald-950 font-medium text-sm">{renderSafeString(strength)}</span>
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
                <h3 className="text-lg font-bold mb-3 text-rose-950 flex items-center gap-2">
                  <span className="inline-flex items-center gap-1 bg-rose-600 text-white text-xs font-bold px-2.5 py-1 rounded-full shadow-xs">
                    ✕ False
                  </span>
                  Overall Cons (Areas to Improve)
                </h3>
                <ul className="space-y-2">
                  {weaknesses.map((weakness: string, index: number) => (
                    <motion.li
                      key={index}
                      className="flex items-start p-3 bg-rose-50/90 rounded-xl border border-rose-200/80 shadow-xs"
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.5 + index * 0.1 }}
                    >
                      <span className="text-rose-600 mr-2 mt-0.5 font-bold">•</span>
                      <span className="text-rose-950 font-medium text-sm">{renderSafeString(weakness)}</span>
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
              <CardTitle className="text-2xl">Detailed Feedback per Question</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {evaluations.map((evaluation: InterviewEvaluation, index: number) => (
                <motion.div
                  key={index}
                  className="border border-gray-200 rounded-xl overflow-hidden shadow-sm"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 + index * 0.1 }}
                >
                  <div
                    className="p-4 bg-gray-50 cursor-pointer flex justify-between items-center"
                    onClick={() => handleToggleDetails(index)}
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
                        <div className="p-4 bg-white space-y-4">
                          {answers && answers[index] && (
                            <div className="space-y-2">
                              <div className="bg-gray-50 p-3 rounded-lg border border-gray-200">
                                <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider block mb-1">Question:</span>
                                <p className="text-sm font-medium text-gray-900">{renderSafeString(answers[index].question)}</p>
                              </div>
                              <div className="bg-blue-50/70 p-3 rounded-lg border border-blue-100">
                                <span className="text-xs font-semibold text-blue-700 uppercase tracking-wider block mb-1">Your Answer:</span>
                                <p className="text-sm text-gray-800 leading-relaxed">{renderSafeString(answers[index].answer)}</p>
                              </div>
                            </div>
                          )}
                          <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
                            <div className="bg-gray-50 p-2 rounded text-center"><span className="block text-xs text-gray-500">Tech</span><span className="font-semibold text-sm">{evaluation.technicalAccuracy || '-'}</span></div>
                            <div className="bg-gray-50 p-2 rounded text-center"><span className="block text-xs text-gray-500">Comm</span><span className="font-semibold text-sm">{evaluation.communication || '-'}</span></div>
                            <div className="bg-gray-50 p-2 rounded text-center"><span className="block text-xs text-gray-500">Prof</span><span className="font-semibold text-sm">{evaluation.professionalism || '-'}</span></div>
                            <div className="bg-gray-50 p-2 rounded text-center"><span className="block text-xs text-gray-500">Conf</span><span className="font-semibold text-sm">{evaluation.confidence || '-'}</span></div>
                            <div className="bg-gray-50 p-2 rounded text-center"><span className="block text-xs text-gray-500">Depth</span><span className="font-semibold text-sm">{evaluation.completeness || '-'}</span></div>
                          </div>
                          <div>
                            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider block mb-1">Feedback:</span>
                            <p className="text-sm text-gray-700 leading-relaxed">{renderSafeString(evaluation.feedback)}</p>
                          </div>

                          {evaluation.pros && evaluation.pros.length > 0 && (
                            <div className="p-3 bg-emerald-50/90 rounded-xl border border-emerald-200/80 shadow-xs">
                              <div className="flex items-center gap-1.5 mb-1.5">
                                <span className="inline-flex items-center gap-1 bg-emerald-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-md shadow-xs">
                                  ✓ True
                                </span>
                                <span className="text-xs font-bold text-emerald-950">Pros (Strengths):</span>
                              </div>
                              <ul className="space-y-1">
                                {evaluation.pros.map((p, pIdx) => (
                                  <li key={pIdx} className="text-xs text-emerald-950 flex items-start gap-1">
                                    <span className="text-emerald-600 font-bold">•</span>
                                    <span>{renderSafeString(p)}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}

                          {evaluation.cons && evaluation.cons.length > 0 && (
                            <div className="p-3 bg-rose-50/90 rounded-xl border border-rose-200/80 shadow-xs">
                              <div className="flex items-center gap-1.5 mb-1.5">
                                <span className="inline-flex items-center gap-1 bg-rose-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-md shadow-xs">
                                  ✕ False
                                </span>
                                <span className="text-xs font-bold text-rose-950">Cons (Areas to Improve):</span>
                              </div>
                              <ul className="space-y-1">
                                {evaluation.cons.map((c, cIdx) => (
                                  <li key={cIdx} className="text-xs text-rose-950 flex items-start gap-1">
                                    <span className="text-rose-600 font-bold">•</span>
                                    <span>{renderSafeString(c)}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}

                          {evaluation.improvedAnswer && (
                            <div className="p-3.5 bg-gradient-to-br from-slate-900 via-indigo-950 to-purple-950 text-white rounded-xl border border-indigo-500/40 shadow-md">
                              <div className="flex items-center gap-1.5 mb-1.5">
                                <span className="inline-flex items-center gap-1 bg-amber-400 text-slate-950 text-[10px] font-bold px-2 py-0.5 rounded-md shadow-xs">
                                  💡 Actual Ideal Answer
                                </span>
                              </div>
                              <p className="text-xs text-indigo-100 leading-relaxed font-mono whitespace-pre-wrap">{renderSafeString(evaluation.improvedAnswer)}</p>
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
                  {finalScore !== undefined ? Math.round(finalScore) : 'N/A'}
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
          onClick={handleDownloadPDF}
        >
          Download Report
        </Button>
        <Button
          variant="outline"
          className="flex-1"
          size="lg"
          onClick={handleShare}
        >
          Share Results
        </Button>
      </motion.div>
    </motion.div>
  );
}
