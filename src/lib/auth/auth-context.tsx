"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from "react";
import { isSupabaseConfigured, createBrowserClient } from "@/lib/db/client";
import { checkEmail } from "@/lib/email-check";

/* -------------------------------------------------------------------------- */
/*  Types                                                                     */
/* -------------------------------------------------------------------------- */

export type UserRole =
  | "free"
  | "pass" // 2026-06-09 relaunch — $4.99/mo · $49/yr, unlimited downloads
  | "pro" // 2026-06-15 model — $7.99/mo · $79/yr, Pass + all Set Packs included
  | "premium" // legacy 2026-04 — see permissions.ts (aliased to free + grandfather)
  | "creator" // legacy 2026-04 — see permissions.ts (aliased to free + grandfather)
  | "admin"
  | "super_admin";

export interface AuthUser {
  id: string;
  email: string;
  displayName?: string;
  avatarUrl?: string;
  role: UserRole;
  /**
   * Admin/dashboard access, DECOUPLED from subscription tier. Set from the
   * profile's `is_moderator` flag so that subscribing (the Stripe webhook
   * writes `role`) can never clobber admin access. Grants /dashboard/admin.
   */
  isModerator?: boolean;
}

interface AuthContextValue {
  user: AuthUser | null;
  loading: boolean;
  /** true when running without Supabase (localStorage-only demo user) */
  isDemoMode: boolean;
  signIn: (email: string, password: string) => Promise<{ error?: string }>;
  signUp: (email: string, password: string) => Promise<{ error?: string }>;
  signInWithGoogle: () => Promise<{ error?: string }>;
  signOut: () => Promise<void>;
  /** Force a re-fetch of the current user's profile row (role, display name, avatar) */
  refreshProfile: () => Promise<void>;
  /** Demo mode helper: create a fake local user so favorites work */
  signInDemo: (email: string) => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

/* -------------------------------------------------------------------------- */
/*  Constants                                                                 */
/* -------------------------------------------------------------------------- */

const DEMO_USER_KEY = "tone-recipes-demo-user";

/* -------------------------------------------------------------------------- */
/*  Provider                                                                  */
/* -------------------------------------------------------------------------- */

// Build a user object from raw Supabase user — synchronous, no DB call.
function buildBaseUser(supabaseUser: {
  id: string;
  email?: string | null;
  user_metadata?: Record<string, unknown>;
}): AuthUser {
  return {
    id: supabaseUser.id,
    email: supabaseUser.email ?? "",
    displayName: supabaseUser.user_metadata?.display_name as string | undefined,
    avatarUrl: supabaseUser.user_metadata?.avatar_url as string | undefined,
    role: "free",
  };
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);

  const demoMode = !isSupabaseConfigured();

  /* ---- Profile enrichment (callable externally via refreshProfile) ------- */

  // Enrich the user with profile data from the DB. Merges with existing user
  // state — does not block or replace the initial session hydration.
  const enrichProfile = useCallback(async (supabaseUserId: string) => {
    if (demoMode) return;
    // The profile couldn't be read: treat "unknown" as "not a moderator" so
    // AdminGuard can decide instead of waiting forever.
    const settleAccess = (id: string) =>
      setUser((prev) =>
        prev && prev.id === id && prev.isModerator === undefined
          ? { ...prev, isModerator: false }
          : prev,
      );
    const supabase = createBrowserClient();
    try {
      const { data } = await supabase
        .from("profiles")
        .select("role, display_name, avatar_url, is_moderator")
        .eq("id", supabaseUserId)
        .single();
      if (!data) {
        settleAccess(supabaseUserId);
      } else {
        const row = data as Record<string, unknown>;
        setUser((prev) => {
          if (!prev || prev.id !== supabaseUserId) return prev;
          return {
            ...prev,
            role: (row.role as UserRole) || prev.role,
            displayName: (row.display_name as string) || prev.displayName,
            avatarUrl: (row.avatar_url as string) || prev.avatarUrl,
            isModerator: row.is_moderator === true,
          };
        });
      }
    } catch {
      // Profile fetch failed: keep existing user state, but stop waiting on it
      settleAccess(supabaseUserId);
    }
  }, [demoMode]);

  // Public refresh helper: re-fetches the current user's profile row
  const refreshProfile = useCallback(async () => {
    if (!user?.id) return;
    await enrichProfile(user.id);
  }, [user?.id, enrichProfile]);

  /* ---- Bootstrap --------------------------------------------------------- */

  useEffect(() => {
    if (demoMode) {
      // Restore demo user from localStorage
      try {
        const stored = localStorage.getItem(DEMO_USER_KEY);
        if (stored) setUser(JSON.parse(stored));
      } catch {
        /* empty */
      }
      setLoading(false);
      return;
    }

    // Real Supabase session
    const supabase = createBrowserClient();

    // Timeout: if getSession takes too long, show login buttons anyway
    const timeout = setTimeout(() => setLoading(false), 5000);

    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        const current = session.user;
        setUser((prev) =>
          prev && prev.id === current.id ? prev : buildBaseUser(current),
        );
        // Enrich profile async — do not block initial hydration
        void enrichProfile(session.user.id);
      }
      setLoading(false);
      clearTimeout(timeout);
    }).catch(() => {
      setLoading(false);
      clearTimeout(timeout);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        // A token refresh fires this for the person already signed in. Keep
        // their loaded role, or admin pages bounce them until it reloads.
        const next = session.user;
        setUser((prev) =>
          prev && prev.id === next.id
            ? { ...prev, email: next.email ?? prev.email }
            : buildBaseUser(next),
        );
        void enrichProfile(next.id);
      } else {
        setUser(null);
      }
    });

    return () => subscription.unsubscribe();
  }, [demoMode, enrichProfile]);

  /* ---- Auth actions ------------------------------------------------------ */

  const signIn = useCallback(
    async (email: string, password: string): Promise<{ error?: string }> => {
      if (demoMode) {
        const demoUser: AuthUser = {
          id: "demo-" + email,
          email,
          displayName: email.split("@")[0],
          role: "free",
        };
        setUser(demoUser);
        localStorage.setItem(DEMO_USER_KEY, JSON.stringify(demoUser));
        return {};
      }

      const supabase = createBrowserClient();
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      if (error) return { error: error.message };
      return {};
    },
    [demoMode],
  );

  const signUp = useCallback(
    async (rawEmail: string, password: string): Promise<{ error?: string }> => {
      // Every sign-up path (page + prompt modal) comes through here, so a
      // mistyped address like "name@gmail.com.com" is stopped before it
      // becomes an account. The caller shows the message inline.
      const check = checkEmail(rawEmail);
      if (!check.ok) return { error: check.error };
      const email = check.email;

      if (demoMode) {
        const demoUser: AuthUser = {
          id: "demo-" + email,
          email,
          displayName: email.split("@")[0],
          role: "free",
        };
        setUser(demoUser);
        localStorage.setItem(DEMO_USER_KEY, JSON.stringify(demoUser));
        return {};
      }

      const supabase = createBrowserClient();
      const { error } = await supabase.auth.signUp({ email, password });
      if (error) return { error: error.message };
      return {};
    },
    [demoMode],
  );

  const signOut = useCallback(async () => {
    if (demoMode) {
      setUser(null);
      localStorage.removeItem(DEMO_USER_KEY);
      return;
    }

    const supabase = createBrowserClient();
    await supabase.auth.signOut();
    setUser(null);
  }, [demoMode]);

  const signInWithGoogle = useCallback(async (): Promise<{ error?: string }> => {
    if (demoMode) {
      return { error: "Google sign-in is not available in demo mode." };
    }

    const supabase = createBrowserClient();
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/auth/callback`,
      },
    });
    if (error) return { error: error.message };
    return {};
  }, [demoMode]);

  const signInDemo = useCallback((email: string) => {
    const demoUser: AuthUser = {
      id: "demo-" + email,
      email,
      displayName: email.split("@")[0],
      role: "free",
    };
    setUser(demoUser);
    localStorage.setItem(DEMO_USER_KEY, JSON.stringify(demoUser));
  }, []);

  /* ---- Render ------------------------------------------------------------ */

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isDemoMode: demoMode,
        signIn,
        signUp,
        signInWithGoogle,
        signOut,
        refreshProfile,
        signInDemo,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

/* -------------------------------------------------------------------------- */
/*  Hook                                                                      */
/* -------------------------------------------------------------------------- */

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return ctx;
}
