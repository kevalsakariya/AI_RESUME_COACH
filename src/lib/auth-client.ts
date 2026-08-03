import { useState, useEffect } from "react";
import axios from 'axios';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000';

type AuthErrorShape = {
  message?: string;
};

type SessionShape = {
  user?: {
    id?: string;
    name?: string;
    email?: string;
  };
};


export const authClient = {
  useSession() {
    const [session, setSession] = useState<SessionShape | null>(null);
    const [isPending, setIsPending] = useState(true);

    useEffect(() => {
      const verifySession = async () => {
        try {
          console.log('[AUTH CLIENT] Verifying session via backend');
          console.log('[AUTH CLIENT] Cookies:', document.cookie);
          const response = await axios.get(`${API_BASE_URL}/api/v1/auth/me`, {
            withCredentials: true,
          });
          
          console.log('[AUTH CLIENT] /me response:', response.data);
          
          if (response.data.success && response.data.data) {
            const userData = response.data.data;
            const sessionData: SessionShape = {
              user: {
                id: userData.id,
                name: userData.full_name || userData.email?.split('@')[0] || 'User',
                email: userData.email,
              },
            };
            setSession(sessionData);
            console.log('[AUTH CLIENT] Session verified:', sessionData);
          } else {
            console.log('[AUTH CLIENT] Response success false or no data');
            setSession(null);
          }
        } catch (error) {
          console.log('[AUTH CLIENT] Session verification failed:', error);
          if (axios.isAxiosError(error)) {
            console.log('[AUTH CLIENT] Error response:', error.response?.data);
            console.log('[AUTH CLIENT] Error status:', error.response?.status);
          }
          setSession(null);
        } finally {
          setIsPending(false);
        }
      };

      verifySession();
    }, []);

    return {
      data: session,
      isPending,
    };
  },

  signIn: {
    email: async (args: { email?: string; password?: string; rememberMe?: boolean; callbackURL?: string }) => {
      const email = args?.email;
      const password = args?.password;

      console.log('[AUTH CLIENT] Login attempt started', { email, hasPassword: !!password });

      if (!email || !password) {
        console.log('[AUTH CLIENT] Missing email or password');
        return { error: { message: "Email and password are required" } as AuthErrorShape };
      }

      try {
        console.log('[AUTH CLIENT] Sending login request to backend');
        const response = await axios.post(`${API_BASE_URL}/api/v1/auth/login`, {
          email,
          password,
        }, {
          withCredentials: true,
        });

        console.log('[AUTH CLIENT] Response received', response.data);
        const data = response.data;

        if (!data.success) {
          console.log('[AUTH CLIENT] Login failed', data);
          return { error: { message: data.message || 'Login failed' } as AuthErrorShape };
        }

        console.log('[AUTH CLIENT] Login successful, cookies set by backend');
        return { error: null as AuthErrorShape | null };
      } catch (error) {
        console.log('[AUTH CLIENT] Network error during login', error);
        const errorMessage = axios.isAxiosError(error) && error.response?.data?.detail 
          ? error.response.data.detail 
          : 'Network error during login';
        return { error: { message: errorMessage } as AuthErrorShape };
      }
    },
  },

  signUp: {
    email: async (args: { email?: string; password?: string; name?: string; callbackURL?: string }) => {
      const email = args?.email;
      const password = args?.password;
      const name = args?.name;

      if (!email || !password || !name) {
        return { error: { message: "Email, password, and name are required" } as AuthErrorShape };
      }

      try {
        const response = await axios.post(`${API_BASE_URL}/api/v1/auth/register`, {
          email,
          password,
          full_name: name,
        });

        const data = response.data;

        if (!data.success) {
          return { error: { message: data.message || 'Registration failed' } as AuthErrorShape };
        }

        console.log('[AUTH CLIENT] Registration successful, cookies set by backend');
        return { error: null as AuthErrorShape | null };
      } catch (error) {
        const errorMessage = axios.isAxiosError(error) && error.response?.data?.detail 
          ? error.response.data.detail 
          : 'Network error during registration';
        return { error: { message: errorMessage } as AuthErrorShape };
      }
    },
  },

  signOut: async (options?: { fetchOptions?: { onSuccess?: () => void } }) => {
    try {
      await axios.post(`${API_BASE_URL}/api/v1/auth/logout`, {}, {
        withCredentials: true,
      });
      console.log('[AUTH CLIENT] Logout successful, cookies cleared by backend');
    } catch (error) {
      console.error('[AUTH CLIENT] Logout error:', error);
    }
    if (options?.fetchOptions?.onSuccess) {
      options.fetchOptions.onSuccess();
    }
  },

  // Helper to configure axios with credentials
  getAuthHeaders: async (): Promise<Record<string, string>> => {
    // With httpOnly cookies, axios handles auth automatically with withCredentials: true
    // This function is kept for compatibility but returns empty headers
    return {};
  },
};
