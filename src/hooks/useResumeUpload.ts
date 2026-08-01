import { useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000';

interface UploadResponse {
  resume: {
    id: string;
    fileUrl: string;
    name: string;
  };
}

interface UploadVariables {
  fileUrl: string;
  fileName: string;
  fileSize?: number;
}

export function useResumeUpload() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ fileUrl, fileName, fileSize }: UploadVariables): Promise<UploadResponse> => {
      const response = await axios.post(
        `${API_BASE_URL}/api/v1/resume/upload`,
        { fileUrl, fileName, fileSize },
        {
          withCredentials: true,
          headers: { 'Content-Type': 'application/json' },
        }
      );
      return response.data;
    },
    onSuccess: () => {
      // Invalidate resumes query to refetch list everywhere
      queryClient.invalidateQueries({ queryKey: ['resumes'] });
    },
  });
}
