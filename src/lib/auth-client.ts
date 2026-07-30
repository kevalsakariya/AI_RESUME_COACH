import { useState, useEffect } from "react";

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

const STORAGE_KEY = "ai_interview_coach_session";

function getStoredSession(): SessionShape | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function setStoredSession(session: SessionShape | null) {
  if (typeof window === "undefined") return;
  if (session) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
  } else {
    localStorage.removeItem(STORAGE_KEY);
  }
  window.dispatchEvent(new Event("auth-session-change"));
}

export const authClient = {
  useSession() {
    const [session, setSession] = useState<SessionShape | null>(null);
    const [isPending, setIsPending] = useState(true);

    useEffect(() => {
      setSession(getStoredSession());
      setIsPending(false);

      const handleStorage = () => {
        setSession(getStoredSession());
      };

      window.addEventListener("auth-session-change", handleStorage);
      window.addEventListener("storage", handleStorage);
      return () => {
        window.removeEventListener("auth-session-change", handleStorage);
        window.removeEventListener("storage", handleStorage);
      };
    }, []);

    return {
      data: session,
      isPending,
    };
  },

  signIn: {
    email: async (args: { email?: string; password?: string; rememberMe?: boolean; callbackURL?: string }) => {
      const email = args?.email || "user@example.com";
      const name = email.split("@")[0] || "User";
      const session: SessionShape = {
        user: {
          id: `user-${Date.now()}`,
          name: name.charAt(0).toUpperCase() + name.slice(1),
          email: email,
        },
      };
      setStoredSession(session);
      return { error: null as AuthErrorShape | null };
    },
  },

  signUp: {
    email: async (args: { email?: string; password?: string; name?: string; callbackURL?: string }) => {
      const email = args?.email || "user@example.com";
      const name = args?.name || email.split("@")[0] || "User";
      const session: SessionShape = {
        user: {
          id: `user-${Date.now()}`,
          name: name,
          email: email,
        },
      };
      setStoredSession(session);
      return { error: null as AuthErrorShape | null };
    },
  },

  signOut: async (options?: { fetchOptions?: { onSuccess?: () => void } }) => {
    setStoredSession(null);
    if (options?.fetchOptions?.onSuccess) {
      options.fetchOptions.onSuccess();
    }
  },
};
