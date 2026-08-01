import { useMutation } from '@tanstack/react-query';
import axios from 'axios';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000';

interface QuestionVariables {
  jobRole: string;
  experienceLevel: string;
  mode: string;
  category: string;
  resumeContent?: unknown;
  resume?: unknown;
  companyName?: string;
  previousQuestions?: string[];
  lastAnswer?: string;
}

export function useInterviewQuestion() {
  return useMutation({
    mutationFn: async (variables: QuestionVariables) => {
      const response = await axios.post(
        `${API_BASE_URL}/api/v1/interview/question`,
        variables,
        {
          withCredentials: true,
          headers: { 'Content-Type': 'application/json' },
        }
      );
      return response.data;
    },
  });
}
