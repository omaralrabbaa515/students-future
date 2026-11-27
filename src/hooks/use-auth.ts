import { useEffect, useState } from "react";
import type { User, Session } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";

export const SUPERVISOR_EMAILS = [
  "mralrba0@gmail.com",
  "jowmahmoud6@gmail.com",
] as const;

export const EXECUTIVE_ADMIN_EMAIL = SUPERVISOR_EMAILS[0];

export const LOCAL_AUTH_STORAGE_KEY = "sf_local_auth_user_v1";

export function getLocalAuthUser(): User | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(LOCAL_AUTH_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as User;
    if (parsed && typeof parsed.email === "string" && parsed.email.includes("@")) {
      return parsed;
    }
  } catch {
    // ignore invalid JSON
  }
  return null;
}

export function saveLocalAuthUser(opts: {
  email: string;
  name?: string;
  avatarUrl?: string;
  provider?: "google" | "email";
}): User {
  const cleanEmail = opts.email.trim().toLowerCase();
  const isSupervisor = SUPERVISOR_EMAILS.some((e) => e.toLowerCase() === cleanEmail);
  const defaultName =
    cleanEmail === "mralrba0@gmail.com"
      ? "عمر معن الرباع"
      : cleanEmail === "jowmahmoud6@gmail.com"
        ? "أ. محمد قاسم الجوارنه"
        : opts.name?.trim() || cleanEmail.split("@")[0] || "طالب";

  const userObj: User = {
    id: `local-${cleanEmail.replace(/[^a-z0-9]/g, "-")}`,
    app_metadata: {
      provider: opts.provider ?? "google",
      role: isSupervisor ? "admin" : "student",
    },
    user_metadata: {
      full_name: defaultName,
      name: defaultName,
      avatar_url: opts.avatarUrl || undefined,
    },
    aud: "authenticated",
    created_at: new Date().toISOString(),
    email: cleanEmail,
  };

  if (typeof window !== "undefined") {
    localStorage.setItem(LOCAL_AUTH_STORAGE_KEY, JSON.stringify(userObj));
    window.dispatchEvent(new Event("sf-local-auth-changed"));
  }
  return userObj;
}

export function clearLocalAuthUser() {
  if (typeof window !== "undefined") {
    localStorage.removeItem(LOCAL_AUTH_STORAGE_KEY);
    window.dispatchEvent(new Event("sf-local-auth-changed"));
  }
}

export function useAuth() {
  const [user, setUser] = useState<User | null>(() => getLocalAuthUser());
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    const syncLocal = () => {
      const localUser = getLocalAuthUser();
      if (localUser && mounted) {
        setUser(localUser);
        setLoading(false);
        return true;
      }
      return false;
    };

    async function loadSession() {
      if (syncLocal()) return;
      try {
        const { data } = await supabase.auth.getSession();
        if (mounted) {
          if (data.session?.user) {
            setSession(data.session);
            setUser(data.session.user);
          } else {
            setUser(getLocalAuthUser());
          }
        }
      } catch {
        if (mounted) {
          setUser(getLocalAuthUser());
        }
      } finally {
        if (mounted) setLoading(false);
      }
    }

    void loadSession();

    const onLocalChange = () => {
      if (!mounted) return;
      setUser(getLocalAuthUser());
      setLoading(false);
    };

    window.addEventListener("sf-local-auth-changed", onLocalChange);

    let subscription: { unsubscribe: () => void } | null = null;
    try {
      const res = supabase.auth.onAuthStateChange((_event, currentSession) => {
        if (mounted) {
          if (currentSession?.user) {
            setSession(currentSession);
            setUser(currentSession.user);
          } else {
            setSession(null);
            setUser(getLocalAuthUser());
          }
          setLoading(false);
        }
      });
      subscription = res.data.subscription;
    } catch {
      // ignore if supabase client fails
    }

    return () => {
      mounted = false;
      window.removeEventListener("sf-local-auth-changed", onLocalChange);
      subscription?.unsubscribe();
    };
  }, []);

  const avatarUrl =
    (user?.user_metadata?.avatar_url as string | undefined) ||
    (user?.user_metadata?.picture as string | undefined) ||
    null;

  const displayName =
    (user?.user_metadata?.full_name as string | undefined) ||
    (user?.user_metadata?.name as string | undefined) ||
    (user?.email ? user.email.split("@")[0] : "طالب");

  const isAdmin =
    Boolean(
      user?.email &&
        SUPERVISOR_EMAILS.some((e) => e.toLowerCase() === user.email?.toLowerCase()),
    ) || Boolean(user?.app_metadata?.role === "admin");

  const signOut = async () => {
    clearLocalAuthUser();
    try {
      await supabase.auth.signOut();
    } catch {
      // ignore offline signOut errors
    }
    if (typeof window !== "undefined") {
      window.location.assign("/");
    }
  };

  return {
    user,
    session,
    loading,
    avatarUrl,
    displayName,
    isAdmin,
    signOut,
  };
}
