import { useMutation } from '@tanstack/react-query';
import axios from 'axios';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000';

interface CompletionVariables {
  resume: unknown;
  mode: string;
  answers: Array<{ question: string; answer: string }>;
  evaluations?: unknown[];
}

export function useInterviewCompletion() {
  return useMutation({
    mutationFn: async ({ resume, mode, answers, evaluations }: CompletionVariables) => {
      const response = await axios.post(
        `${API_BASE_URL}/api/v1/interview/complete`,
        { resume, mode, answers, evaluations },
        {
          withCredentials: true,
          headers: { 'Content-Type': 'application/json' },
        }
      );
      return response.data;
    },
  });
}
