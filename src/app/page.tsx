"use client";

import { SignIn } from "@clerk/nextjs";
import { useConvexAuth } from "convex/react";
import { Loader2 } from "lucide-react";
import { redirect } from "next/navigation";

export default function Home() {
  const { isAuthenticated, isLoading } = useConvexAuth();

  if (isLoading) {
    return <div className="flex h-full w-full items-center justify-center">
      <Loader2 className="size-8 animate-spin" />
    </div>
  }

  if (isAuthenticated) {
    redirect("/projects");
  }

  return (
    <div className="flex h-full w-full items-center justify-center">
      <SignIn routing="hash" afterSignOutUrl="/"></SignIn>
    </div>
  );
}
