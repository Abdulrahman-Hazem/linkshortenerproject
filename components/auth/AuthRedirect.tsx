"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { useUser } from "@clerk/nextjs";

/**
 * Client-side component that watches for authentication state changes
 * and automatically redirects authenticated users to the dashboard.
 *
 * This ensures immediate redirect after sign-in/sign-up modal closes,
 * without requiring a page refresh.
 */
export function AuthRedirect() {
  const router = useRouter();
  const { isSignedIn, isLoaded } = useUser();
  const redirectedRef = useRef(false);

  useEffect(() => {
    // Only redirect after Clerk has finished loading auth state
    // and prevent multiple redirects with ref
    if (isLoaded && isSignedIn && !redirectedRef.current) {
      redirectedRef.current = true;
      // Use replace to replace the current history entry
      router.replace("/dashboard");
    }
  }, [isSignedIn, isLoaded, router]);

  // Component doesn't render anything, just handles redirects
  return null;
}
