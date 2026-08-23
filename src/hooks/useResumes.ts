import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { authClient } from '@/lib/auth-client';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000';

type ResumeItem = {
  id: string;
  name: string;
  url: string;
  uploadedAt: string;
  parsedContent?: string;
};

export function useResumes() {
  const { data: session } = authClient.useSession();

  return useQuery({
    queryKey: ['resumes'],
    queryFn: async (): Promise<ResumeItem[]> => {
      try {
        const response = await axios.get(`${API_BASE_URL}/api/v1/resume/list`, {
          withCredentials: true,
        });

        const resumes = (response.data.resumes || []).map((resume: any) => ({
          id: String(resume.id),
          name: String(resume.name),
          url: String(resume.url),
          uploadedAt: String(resume.uploadedAt),
          parsedContent: resume.parsedContent || resume.raw_text || '',
        }));

        return resumes;
      } catch (error) {
        console.error('Failed to fetch resumes:', error);
        throw error;
      }
    },
    enabled: !!session?.user,
    staleTime: 60 * 1000,
  });
}
