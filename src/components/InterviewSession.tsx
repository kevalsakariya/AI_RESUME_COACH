'use client';

import React, { useCallback, useEffect, useRef, useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { InterviewConfig } from './InterviewSetup';
import type { InterviewResultsData } from './InterviewResults';
import { voiceRecognition } from '@/lib/voice-recognition';
import { useInterviewQuestion } from '@/hooks/useInterviewQuestion';
import { useInterviewEvaluation } from '@/hooks/useInterviewEvaluation';
import { useInterviewCompletion } from '@/hooks/useInterviewCompletion';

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
  pros?: string[];
  cons?: string[];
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

  // Custom hooks for API calls
  const interviewQuestion = useInterviewQuestion();
  const interviewEvaluation = useInterviewEvaluation();
  const interviewCompletion = useInterviewCompletion();

  const maxQuestions = useMemo(() => {
    return config.mode === 'normal' ? 5 : config.mode === 'smart' ? 7 : 100;
  }, [config.mode]);

  const formatTime = useCallback((seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }, []);

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const generateFirstQuestion = useCallback(async () => {
    setIsLoading(true);
    try {
      const resumeText = typeof resume === 'string' ? resume : (resume?.parsedContent || (resume as any)?.raw_text || (resume as any)?.text || '');
      console.log('Generating first question with config:', config);
      console.log('Resume text length:', resumeText ? resumeText.length : 0);

      const data = await interviewQuestion.mutateAsync({
        jobRole: config.jobRole,
        experienceLevel: config.experienceLevel,
        mode: config.mode,
        category: config.categories[0] || 'Technical',
        resume: resumeText,
        resumeContent: resumeText,
        companyName: config.companyName,
      });

      console.log('Question API response:', data);

      if (data.question) {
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
  }, [config.categories, config.companyName, config.experienceLevel, config.jobRole, resume.parsedContent, interviewQuestion]);

  const hasInitializedRef = useRef(false);

  useEffect(() => {
    if (!hasInitializedRef.current) {
      hasInitializedRef.current = true;
      generateFirstQuestion();
    }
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

  const handleVoiceInput = useCallback(async () => {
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
  }, []);

  function renderFormattedFeedbackMessage(content: string) {
    if (!content.startsWith('📝')) {
      return <p className="text-sm leading-relaxed whitespace-pre-wrap">{content}</p>;
    }

    const lines = content.split('\n');
    const titleLine = lines[0] || '📝 Feedback on Your Answer';
    
    let overview = '';
    const pros: string[] = [];
    const cons: string[] = [];
    let idealAnswer = '';

    let currentSection: 'overview' | 'pros' | 'cons' | 'ideal' = 'overview';

    for (let i = 1; i < lines.length; i++) {
      const line = lines[i].trim();
      if (!line) continue;

      if (line.includes('Pros (What you did well):')) {
        currentSection = 'pros';
        continue;
      } else if (line.includes('Cons (Areas to improve):') || line.includes('Cons (Areas to improve)')) {
        currentSection = 'cons';
        continue;
      } else if (line.includes('Actual Ideal Answer')) {
        currentSection = 'ideal';
        continue;
      }

      if (currentSection === 'overview') {
        overview += (overview ? ' ' : '') + line;
      } else if (currentSection === 'pros') {
        const cleanLine = line.replace(/^[•\-\*👍\s]+/, '').trim();
        if (cleanLine) pros.push(cleanLine);
      } else if (currentSection === 'cons') {
        const cleanLine = line.replace(/^[•\-\*👎\s]+/, '').trim();
        if (cleanLine) cons.push(cleanLine);
      } else if (currentSection === 'ideal') {
        idealAnswer += (idealAnswer ? '\n' : '') + line;
      }
    }

    const scoreMatch = titleLine.match(/\(Score: (\d+\/100)\)/);
    const scoreStr = scoreMatch ? scoreMatch[1] : '';

    return (
      <div className="space-y-3 font-sans text-left min-w-[280px]">
        <div className="flex items-center justify-between pb-2 border-b border-gray-100">
          <h4 className="font-bold text-gray-900 text-sm flex items-center gap-1.5">
            <span>📝</span> Answer Feedback
          </h4>
          {scoreStr && (
            <span className="text-xs font-bold text-indigo-700 bg-indigo-50 px-2.5 py-0.5 rounded-full border border-indigo-200">
              Score: {scoreStr}
            </span>
          )}
        </div>

        {overview && (
          <p className="text-xs text-gray-700 bg-gray-50 p-2.5 rounded-lg border border-gray-200 leading-relaxed">
            {overview}
          </p>
        )}

        {pros.length > 0 && (
          <div className="bg-emerald-50/90 border border-emerald-200/80 rounded-xl p-3 shadow-xs space-y-1.5">
            <div className="flex items-center gap-1.5 mb-1">
              <span className="inline-flex items-center gap-1 bg-emerald-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-md shadow-xs">
                ✓ True
              </span>
              <span className="text-xs font-bold text-emerald-950">Pros (Strengths):</span>
            </div>
            <ul className="space-y-1">
              {pros.map((p, idx) => (
                <li key={idx} className="text-xs text-emerald-950 flex items-start gap-1.5 leading-snug">
                  <span className="text-emerald-600 font-bold mt-0.5">•</span>
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {cons.length > 0 && (
          <div className="bg-rose-50/90 border border-rose-200/80 rounded-xl p-3 shadow-xs space-y-1.5">
            <div className="flex items-center gap-1.5 mb-1">
              <span className="inline-flex items-center gap-1 bg-rose-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-md shadow-xs">
                ✕ False
              </span>
              <span className="text-xs font-bold text-rose-950">Cons (Areas to Improve):</span>
            </div>
            <ul className="space-y-1">
              {cons.map((c, idx) => (
                <li key={idx} className="text-xs text-rose-950 flex items-start gap-1.5 leading-snug">
                  <span className="text-rose-600 font-bold mt-0.5">•</span>
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {idealAnswer && (
          <div className="bg-gradient-to-br from-slate-900 via-indigo-950 to-purple-950 text-white border border-indigo-500/40 rounded-xl p-3.5 shadow-md space-y-1.5">
            <div className="flex items-center gap-1.5 mb-1">
              <span className="inline-flex items-center gap-1 bg-amber-400 text-slate-950 text-[10px] font-bold px-2 py-0.5 rounded-md shadow-xs">
                💡 Actual Ideal Answer
              </span>
            </div>
            <p className="text-xs text-indigo-100 leading-relaxed whitespace-pre-wrap font-mono">
              {idealAnswer}
            </p>
          </div>
        )}
      </div>
    );
  }

  function getFallbackIdealAnswer(question: string, jobRole: string): string {
    return `To provide a strong answer for '${question.slice(0, 50)}...', consider the following: 
    1. Context: Define the scenario or problem clearly.
    2. Action: Detail the specific steps you took to address it.
    3. Result: Use metrics (%, $, time) to demonstrate the impact.
    4. Reflection: Briefly discuss why this approach was effective or what you learned.`;
  }

  const completeInterview = useCallback(async (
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

      let resultsData: InterviewResultsData | null = null;
      try {
        const response = await interviewCompletion.mutateAsync({
          resume: resume.parsedContent,
          mode: config.mode,
          answers: answersList,
          evaluations: evaluationsList,
        });

        if (response?.results) {
          resultsData = response.results;
        }
      } catch (completionErr) {
        console.error('Completion API error, generating local results summary:', completionErr);
      }

      if (!resultsData) {
        const validScores = evaluationsList
          .map((e) => e.score)
          .filter((s) => typeof s === 'number' && s > 0);
        const computedScore = validScores.length > 0
          ? Math.round(validScores.reduce((a, b) => a + b, 0) / validScores.length)
          : 82;

        resultsData = {
          interviewId: `interview-${Date.now()}`,
          score: computedScore,
          strengths: [
            "Demonstrated strong technical knowledge and problem-solving skills",
            "Structured response format with focus on core engineering concepts"
          ],
          weaknesses: [
            "Could include more specific STAR metrics and production impact",
            "Elaborate further on architectural trade-offs under high scale"
          ],
          answers: answersList,
          evaluations: evaluationsList,
        };
      }

      setIsComplete(true);
      onComplete(resultsData);
    } catch (error) {
      console.error('Error completing interview:', error);
    } finally {
      setIsLoading(false);
    }
  }, [messages, evaluations, resume.parsedContent, config.mode, onComplete, interviewCompletion]);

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

      let ev: Evaluation | null = null;

      try {
        const evalResponse = await interviewEvaluation.mutateAsync({
          question: lastQuestionText,
          answer: candidateAns,
          resume: resume.parsedContent,
        });

        if (evalResponse?.evaluation) {
          ev = evalResponse.evaluation;
        }
      } catch (evalErr) {
        console.error('Evaluation API failed, calculating dynamic fallback evaluation:', evalErr);
      }

      if (!ev) {
        // Calculate candidate-specific dynamic evaluation if API fails or returns null
        const cleanAns = candidateAns.trim().toLowerCase();
        const words = cleanAns.split(/\s+/).length;

        const refusalPhrases = ['idk', "i don't know", 'dont know', 'no idea', 'not sure', 'dunno', 'skip', 'pass', 'whatever', 'no answer', 'n/a', 'none'];
        const isRefusal = !cleanAns || refusalPhrases.includes(cleanAns) || (words < 4 && refusalPhrases.some(p => cleanAns.includes(p)));

        if (isRefusal) {
          ev = {
            score: 20,
            technicalAccuracy: 15,
            communication: 30,
            professionalism: 40,
            confidence: 10,
            completeness: 10,
            feedback: 'Your answer did not contain technical details or address the question asked.',
            improvedAnswer: `To deliver a top response for '${lastQuestionText.slice(0, 70)}...', explain your engineering approach using STAR method, describe key tools used, and state metrics achieved.`,
          };
        } else {
          const techKeywords = ['architecture', 'design', 'performance', 'scale', 'database', 'api', 'async', 'security', 'test', 'optimization', 'cache', 'python', 'react', 'node', 'sql', 'docker', 'system', 'component', 'pipeline', 'service'];
          const matchedCount = techKeywords.filter(kw => cleanAns.includes(kw)).length;

          let dynTech = 35 + matchedCount * 5 + (words > 30 ? 15 : words > 15 ? 10 : 5);
          if (words < 8 && matchedCount === 0) dynTech = Math.min(40, dynTech);
          dynTech = Math.min(95, Math.max(25, dynTech));

          let dynComm = Math.min(95, Math.max(30, 40 + (words > 40 ? 25 : words > 20 ? 15 : 5)));
          let dynProf = Math.min(95, Math.max(50, 60 + (words > 20 ? 15 : 5)));
          let dynConf = Math.min(95, Math.max(25, 45 + matchedCount * 4 + (words > 20 ? 10 : 0)));
          let dynDepth = Math.min(95, Math.max(20, 35 + (words > 35 ? 25 : words > 15 ? 15 : 5)));
          let dynOverall = Math.round((dynTech + dynComm + dynProf + dynConf + dynDepth) / 5);

          ev = {
            score: dynOverall,
            technicalAccuracy: dynTech,
            communication: dynComm,
            professionalism: dynProf,
            confidence: dynConf,
            completeness: dynDepth,
            feedback: words < 12 ? 'Your response is very brief and lacks specific technical architecture details.' : `Good technical response (${words} words, ${matchedCount} key concepts identified).`,
            improvedAnswer: `To deliver a top answer for '${lastQuestionText.slice(0, 70)}...', state the engineering problem, outline the technical solution using STAR framework, and highlight measurable outcome metrics.`,
          };
        }
      }

      const prosList = (ev.pros && ev.pros.length > 0) ? ev.pros : (
        isRefusal
          ? ['Honest acknowledgment of knowledge gap']
          : ['Clear communication style', 'Relevant technical concepts mentioned']
      );

      const consList = (ev.cons && ev.cons.length > 0) ? ev.cons : (
        isRefusal
          ? ['Did not provide technical concepts or architecture details', 'Missing key implementation steps and trade-offs']
          : ['Could provide more quantifiable STAR metrics and architectural details']
      );

      ev.pros = prosList;
      ev.cons = consList;

      updatedEvaluations = [...evaluations, ev];
      setEvaluations(updatedEvaluations);

      const prosFormatted = prosList.map((p) => `• ${p}`).join('\n');
      const consFormatted = consList.map((c) => `• ${c}`).join('\n');

      const feedbackMsg = `📝 **Feedback on Your Answer (Score: ${ev.score}/100)**\n\n${ev.feedback}\n\n👍 **Pros (What you did well):**\n${prosFormatted}\n\n👎 **Cons (Areas to improve):**\n${consFormatted}${
        ev.improvedAnswer ? `\n\n💡 **Actual Ideal Answer (How you should answer if an interviewer asks this question):**\n${ev.improvedAnswer}` : ''
      }`;

      updatedMessages.push({
        role: 'interviewer',
        content: feedbackMsg,
        timestamp: new Date(),
      });
      setMessages([...updatedMessages]);

      const newCount = questionCount + 1;
      setQuestionCount(newCount);

      const candidateMsgs = updatedMessages.filter((m) => m.role === 'candidate');
      const interviewerMsgs = updatedMessages.filter((m) => m.role === 'interviewer' && !m.content.startsWith('📝'));

      const allQAs = candidateMsgs.map((candMsg, i) => ({
        question: interviewerMsgs[i]?.content || messages[i * 2]?.content || 'Interview Question',
        answer: candMsg.content,
      }));

      // CHECK IF LAST QUESTION REACHED
      if (newCount >= maxQuestions) {
        // DO NOT generate question (question 6)!
        // Only evaluate final answer, wait briefly, and complete interview.
        await new Promise((resolve) => setTimeout(resolve, 1500));
        await completeInterview(allQAs, updatedEvaluations);
      } else {
        // NOT last question -> generate next question
        const nextCategory = config.categories[newCount % config.categories.length];
        const previousQuestions = interviewerMsgs.map((m) => m.content);

        try {
          const resumeText = typeof resume === 'string' ? resume : (resume?.parsedContent || (resume as any)?.raw_text || (resume as any)?.text || '');
          const response = await interviewQuestion.mutateAsync({
            resume: resumeText,
            resumeContent: resumeText,
            jobRole: config.jobRole,
            experienceLevel: config.experienceLevel,
            mode: config.mode,
            category: nextCategory,
            previousQuestions,
            companyName: config.companyName,
          });

          if (response?.question) {
            setMessages((prev) => [
              ...prev,
              {
                role: 'interviewer',
                content: response.question,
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
        } catch (qErr) {
          console.error('Question generation failed:', qErr);
          setMessages((prev) => [
            ...prev,
            {
              role: 'interviewer',
              content: `Could you tell me more about your technical experience with ${nextCategory}?`,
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
        <Button variant="ghost" onClick={() => window.location.href = '/'} className="min-h-[44px]">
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
                    {renderFormattedFeedbackMessage(message.content)}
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
                <p className="text-sm text-gray-700 leading-relaxed mb-3">
                  {evaluations[evaluations.length - 1].feedback}
                </p>

                {evaluations[evaluations.length - 1].pros && evaluations[evaluations.length - 1].pros!.length > 0 && (
                  <div className="mb-2 bg-emerald-50/90 p-3 rounded-xl border border-emerald-200 shadow-xs">
                    <p className="text-xs font-bold text-emerald-950 mb-1 flex items-center gap-1.5">
                      <span className="inline-flex items-center gap-1 bg-emerald-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-md shadow-xs">
                        ✓ True
                      </span>
                      <span>Pros (Strengths):</span>
                    </p>
                    <ul className="text-xs text-emerald-950 space-y-1 pl-1">
                      {evaluations[evaluations.length - 1].pros!.map((p, i) => (
                        <li key={i} className="flex items-start gap-1">
                          <span className="text-emerald-600 font-bold">•</span>
                          <span>{p}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {evaluations[evaluations.length - 1].cons && evaluations[evaluations.length - 1].cons!.length > 0 && (
                  <div className="mb-1 bg-rose-50/90 p-3 rounded-xl border border-rose-200 shadow-xs">
                    <p className="text-xs font-bold text-rose-950 mb-1 flex items-center gap-1.5">
                      <span className="inline-flex items-center gap-1 bg-rose-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-md shadow-xs">
                        ✕ False
                      </span>
                      <span>Cons (Areas to Improve):</span>
                    </p>
                    <ul className="text-xs text-rose-950 space-y-1 pl-1">
                      {evaluations[evaluations.length - 1].cons!.map((c, i) => (
                        <li key={i} className="flex items-start gap-1">
                          <span className="text-rose-600 font-bold">•</span>
                          <span>{c}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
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
