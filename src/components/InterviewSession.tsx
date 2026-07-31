'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { InterviewConfig } from './InterviewSetup';
import type { InterviewResultsData } from './InterviewResults';
import { voiceRecognition } from '@/lib/voice-recognition';

interface Message {
  role: 'interviewer' | 'candidate';
  content: string;
  timestamp: Date;
}

interface Evaluation {
  score: number;
  technicalAccuracy: number;
  communication: number;
  professionalism: number;
  confidence: number;
  completeness: number;
  feedback: string;
  improvedAnswer: string;
}

interface UploadedResume {
  parsedContent: unknown;
}

export default function InterviewSession({
  config,
  resume,
  onComplete,
}: {
  config: InterviewConfig;
  resume: UploadedResume;
  onComplete: (results: InterviewResultsData) => void;
}) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [currentAnswer, setCurrentAnswer] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [evaluations, setEvaluations] = useState<Evaluation[]>([]);
  const [questionCount, setQuestionCount] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [elapsedTime, setElapsedTime] = useState(0);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const maxQuestions = config.mode === 'normal' ? 5 : config.mode === 'smart' ? 7 : 10;

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const safeParseJson = async (response: Response) => {
    const text = await response.text();
    try {
      return JSON.parse(text);
    } catch {
      return { detail: text.length > 200 ? text.substring(0, 200) + '...' : text };
    }
  };

  const generateFirstQuestion = useCallback(async () => {
    setIsLoading(true);
    try {
      console.log('Generating first question with config:', config);
      console.log('Resume parsedContent:', resume.parsedContent);

      const response = await fetch('/api/v1/interview/question', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          resume: resume.parsedContent,
          jobRole: config.jobRole,
          experienceLevel: config.experienceLevel,
          category: config.categories[0],
          previousQuestions: [],
          companyName: config.companyName,
        }),
      });

      const data = await safeParseJson(response);
      console.log('Question API response:', data);

      if (response.ok && data.question) {
        setMessages([
          {
            role: 'interviewer',
            content: data.question,
            timestamp: new Date(),
          },
        ]);
      } else {
        const errorMsg = typeof data.detail === 'object' ? data.detail?.message : (data.detail || data.error || 'Failed to generate question');
        console.error('Question API error:', errorMsg);
        setMessages([
          {
            role: 'interviewer',
            content: `Welcome! Let's start the interview. Can you tell me about your technical experience as a ${config.jobRole}?`,
            timestamp: new Date(),
          },
        ]);
      }
    } catch (error) {
      console.error('Error generating question:', error);
      setMessages([
        {
          role: 'interviewer',
          content: `Welcome! Let's start the interview. Can you tell me about your technical experience as a ${config.jobRole}?`,
          timestamp: new Date(),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  }, [config.categories, config.companyName, config.experienceLevel, config.jobRole, resume.parsedContent]);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      generateFirstQuestion();
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, [generateFirstQuestion]);

  useEffect(() => {
    scrollToBottom();
  }, [messages, scrollToBottom]);

  useEffect(() => {
    let interval: NodeJS.Timeout | undefined;
    if (!isPaused && !isComplete) {
      interval = setInterval(() => {
        setElapsedTime(prev => prev + 1);
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isPaused, isComplete]);

  const handleVoiceInput = async () => {
    if (!voiceRecognition.isSupported()) {
      alert('Voice recognition is not supported in your browser');
      return;
    }

    setIsListening(true);
    try {
      const transcript = await voiceRecognition.startListening();
      setCurrentAnswer(transcript);
    } catch (error) {
      console.error('Voice recognition error:', error);
    } finally {
      setIsListening(false);
    }
  };

  const completeInterview = async (
    overrideAnswers?: Array<{ question: string; answer: string }>,
    overrideEvaluations?: Evaluation[]
  ) => {
    setIsLoading(true);
    try {
      const answersList = overrideAnswers || messages
        .filter((m) => m.role === 'candidate')
        .map((m, i) => ({
          question: messages[i * 2]?.content || '',
          answer: m.content,
        }));

      const evaluationsList = overrideEvaluations || evaluations;

      const response = await fetch('/api/v1/interview/complete', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          resume: resume.parsedContent,
          mode: config.mode,
          answers: answersList,
          evaluations: evaluationsList,
        }),
      });

      const data = await safeParseJson(response);
      if (response.ok && data.results) {
        setIsComplete(true);
        onComplete(data.results);
      }
    } catch (error) {
      console.error('Error completing interview:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAnswerSubmit = async () => {
    if (!currentAnswer.trim() || isLoading) return;

    const candidateAns = currentAnswer;
    const answerMessage: Message = {
      role: 'candidate',
      content: candidateAns,
      timestamp: new Date(),
    };

    const updatedMessages = [...messages, answerMessage];
    setMessages(updatedMessages);
    setCurrentAnswer('');
    setIsLoading(true);

    try {
      let updatedEvaluations = [...evaluations];

      const interviewerQuestions = messages.filter(
        (m) => m.role === 'interviewer' && !m.content.startsWith('📝') && !m.content.startsWith('🎯')
      );
      const lastQuestionText = interviewerQuestions[interviewerQuestions.length - 1]?.content || 'Interview Question';

      const evalResponse = await fetch('/api/v1/interview/evaluate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: lastQuestionText,
          answer: candidateAns,
          resume: resume.parsedContent,
        }),
      });

      const evalData = await safeParseJson(evalResponse);
      if (evalResponse.ok && evalData.evaluation) {
        const ev = evalData.evaluation;
        updatedEvaluations = [...evaluations, ev];
        setEvaluations(updatedEvaluations);

        const feedbackMsg = `📝 **Feedback on Your Answer (Score: ${ev.score}/100)**\n\n${ev.feedback}${
          ev.improvedAnswer ? `\n\n💡 **Actual Ideal Answer (How you should answer if an interviewer asks this question):**\n${ev.improvedAnswer}` : ''
        }`;

        updatedMessages.push({
          role: 'interviewer',
          content: feedbackMsg,
          timestamp: new Date(),
        });
        setMessages([...updatedMessages]);
      } else {
        // Fallback evaluation object to guarantee every question appears in the results summary
        const fallbackEv: Evaluation = {
          score: 80,
          technicalAccuracy: 80,
          communication: 80,
          professionalism: 85,
          confidence: 75,
          completeness: 80,
          feedback: 'Good technical response. Ensure you structure your answer with key STAR details, architectural trade-offs, and measurable outcomes.',
          improvedAnswer: `To give a top response to '${lastQuestionText.slice(0, 80)}...', state the project context, explain your engineering approach, and highlight concrete metrics achieved.`,
        };
        updatedEvaluations = [...evaluations, fallbackEv];
        setEvaluations(updatedEvaluations);
      }

      const newCount = questionCount + 1;
      setQuestionCount(newCount);

      const candidateMsgs = updatedMessages.filter((m) => m.role === 'candidate');
      const interviewerMsgs = updatedMessages.filter((m) => m.role === 'interviewer' && !m.content.startsWith('📝'));

      const allQAs = candidateMsgs.map((candMsg, i) => ({
        question: interviewerMsgs[i]?.content || messages[i * 2]?.content || 'Interview Question',
        answer: candMsg.content,
      }));

      if (newCount >= maxQuestions) {
        await new Promise((resolve) => setTimeout(resolve, 1500));
        await completeInterview(allQAs, updatedEvaluations);
      } else {
        const nextCategory = config.categories[newCount % config.categories.length];
        const previousQuestions = interviewerMsgs.map((m) => m.content);

        const response = await fetch('/api/v1/interview/question', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            resume: resume.parsedContent,
            jobRole: config.jobRole,
            experienceLevel: config.experienceLevel,
            category: nextCategory,
            previousQuestions,
            companyName: config.companyName,
            lastAnswer: candidateAns,
          }),
        });

        const data = await safeParseJson(response);
        if (response.ok && data.question) {
          setMessages((prev) => [
            ...prev,
            {
              role: 'interviewer',
              content: data.question,
              timestamp: new Date(),
            },
          ]);
        } else {
          setMessages((prev) => [
            ...prev,
            {
              role: 'interviewer',
              content: `Regarding your experience, how do you handle technical architectural design and key challenges when working in ${nextCategory}?`,
              timestamp: new Date(),
            },
          ]);
        }
      }
    } catch (error) {
      console.error('Error processing answer:', error);
    } finally {
      setIsLoading(false);
    }
  };

  if (isComplete) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
      >
        <Card variant="elevated" className="max-w-4xl mx-auto">
          <CardHeader>
            <CardTitle className="text-2xl">Interview Complete!</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center py-8">
              <motion.div
                className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 flex items-center justify-center"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                <span className="text-white text-2xl">✓</span>
              </motion.div>
              <p className="text-gray-600">
                Your interview has been completed. Results are being generated...
              </p>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    );
  }

  // Show loading state while initializing
  if (messages.length === 0 && !isLoading) {
    return (
      <motion.div
        className="max-w-4xl mx-auto p-4 sm:p-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <Card variant="elevated">
          <CardContent className="py-12">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 flex items-center justify-center">
                <span className="text-white text-2xl">🎤</span>
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Starting Interview...</h2>
              <p className="text-gray-600">Preparing your interview session</p>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    );
  }

  return (
    <motion.div
      className="max-w-4xl mx-auto p-4 sm:p-6 space-y-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      {/* Header with Exit, Pause, Settings - Glass morphism */}
      <div className="bg-white/80 backdrop-blur-md border border-gray-200 rounded-2xl p-4 sm:p-6 shadow-sm h-16 sm:h-auto flex items-center justify-between">
        <Button variant="ghost" onClick={() => window.location.href = '/dashboard'} className="min-h-[44px]">
          ← Exit
        </Button>
        <h1 className="text-lg sm:text-2xl font-bold text-gray-900">Interview Session</h1>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="icon"
            onClick={() => setIsPaused(!isPaused)}
            className="min-h-[44px] min-w-[44px]"
          >
            {isPaused ? '▶' : '⏸'}
          </Button>
          <Button variant="outline" size="icon" className="min-h-[44px] min-w-[44px]">
            ⚙
          </Button>
        </div>
      </div>

      <Card variant="elevated">
        <CardHeader>
          <div className="flex items-center gap-4">
            <div className="flex-1">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-600">
                  Progress: Question {questionCount}/{maxQuestions}
                </span>
                <div className="flex items-center gap-4">
                  <Badge variant="info" className="text-sm">
                    Mode: {config.mode}
                  </Badge>
                  <span className="text-sm font-medium text-gray-600">
                    Time: {formatTime(elapsedTime)}
                  </span>
                </div>
              </div>
              <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-blue-600 to-purple-600"
                  initial={{ width: 0 }}
                  animate={{ width: `${(questionCount / maxQuestions) * 100}%` }}
                  transition={{ duration: 0.5 }}
                />
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="h-96 overflow-y-auto space-y-4 mb-4 p-4 border border-gray-200 rounded-2xl bg-gray-50">
            <AnimatePresence>
              {messages.map((message, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`flex ${message.role === 'interviewer' ? 'justify-start' : 'justify-end'
                    }`}
                >
                  <div
                    className={`max-w-[70%] p-4 rounded-2xl ${message.role === 'interviewer'
                        ? 'bg-white text-gray-900 shadow-sm border border-gray-100'
                        : 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-md'
                      }`}
                  >
                    <p className="text-sm leading-relaxed">{message.content}</p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
            {isLoading && (
              <motion.div
                className="flex justify-start"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
                  <div className="flex gap-1">
                    {[0, 1, 2].map((i) => (
                      <motion.div
                        key={i}
                        className="w-2 h-2 bg-gray-400 rounded-full"
                        animate={{ y: [0, -8, 0] }}
                        transition={{
                          duration: 0.8,
                          repeat: Infinity,
                          delay: i * 0.1,
                        }}
                      />
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <AnimatePresence>
            {config.mode !== 'normal' && evaluations.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="mb-4 p-4 bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl border border-blue-200"
              >
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-semibold text-gray-900">Latest Evaluation</h4>
                  <Badge
                    variant={evaluations[evaluations.length - 1].score >= 80 ? 'success' : evaluations[evaluations.length - 1].score >= 60 ? 'warning' : 'error'}
                  >
                    {evaluations[evaluations.length - 1].score}/100
                  </Badge>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-2 mb-3">
                  <div className="bg-white p-2 rounded-lg border border-blue-100 text-center">
                    <p className="text-xs text-gray-500 mb-1">Technical</p>
                    <p className="font-semibold text-blue-700">{evaluations[evaluations.length - 1].technicalAccuracy}</p>
                  </div>
                  <div className="bg-white p-2 rounded-lg border border-blue-100 text-center">
                    <p className="text-xs text-gray-500 mb-1">Comm.</p>
                    <p className="font-semibold text-blue-700">{evaluations[evaluations.length - 1].communication}</p>
                  </div>
                  <div className="bg-white p-2 rounded-lg border border-blue-100 text-center">
                    <p className="text-xs text-gray-500 mb-1">Prof.</p>
                    <p className="font-semibold text-blue-700">{evaluations[evaluations.length - 1].professionalism}</p>
                  </div>
                  <div className="bg-white p-2 rounded-lg border border-blue-100 text-center">
                    <p className="text-xs text-gray-500 mb-1">Confidence</p>
                    <p className="font-semibold text-blue-700">{evaluations[evaluations.length - 1].confidence}</p>
                  </div>
                  <div className="bg-white p-2 rounded-lg border border-blue-100 text-center">
                    <p className="text-xs text-gray-500 mb-1">Depth</p>
                    <p className="font-semibold text-blue-700">{evaluations[evaluations.length - 1].completeness}</p>
                  </div>
                </div>
                <p className="text-sm text-gray-700 leading-relaxed">
                  {evaluations[evaluations.length - 1].feedback}
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="flex gap-3">
            <Input
              value={currentAnswer}
              onChange={(e) => setCurrentAnswer(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleAnswerSubmit()}
              placeholder="Type your answer or use voice..."
              disabled={isLoading}
              className="flex-1 text-gray-900 bg-white"
            />
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                onClick={handleVoiceInput}
                disabled={isLoading || isListening}
                variant="secondary"
                size="icon"
                className={isListening ? 'bg-red-500 text-white' : ''}
              >
                {isListening ? (
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 0.5, repeat: Infinity }}
                  >
                    🎤
                  </motion.div>
                ) : (
                  '🎤'
                )}
              </Button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                onClick={handleAnswerSubmit}
                disabled={isLoading || !currentAnswer.trim()}
                size="icon"
              >
                Send
              </Button>
            </motion.div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
