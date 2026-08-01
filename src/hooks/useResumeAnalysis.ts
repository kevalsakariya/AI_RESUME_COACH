import { useMutation } from '@tanstack/react-query';
import axios from 'axios';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000';

interface AnalysisVariables {
  fileUrl: string;
  fileName: string;
  fileType: string;
  jobDescription: string;
}

export function useResumeAnalysis() {
  return useMutation({
    mutationFn: async ({ fileUrl, fileName, fileType, jobDescription }: AnalysisVariables) => {
      const response = await axios.post(
        `${API_BASE_URL}/api/v1/ai/ResumeReviewer`,
        { fileUrl, fileName, fileType, jobDescription },
        {
          withCredentials: true,
          headers: { 'Content-Type': 'application/json' },
        }
      );
      return response.data;
    },
  });
}
