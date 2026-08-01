import { useMutation } from '@tanstack/react-query';
import axios from 'axios';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000';

interface EvaluationVariables {
  question: string;
  answer: string;
  resume: unknown;
}

export function useInterviewEvaluation() {
  return useMutation({
    mutationFn: async ({ question, answer, resume }: EvaluationVariables) => {
      const response = await axios.post(
        `${API_BASE_URL}/api/v1/interview/evaluate`,
        { question, answer, resume },
        {
          withCredentials: true,
          headers: { 'Content-Type': 'application/json' },
        }
      );
      return response.data;
    },
  });
}
