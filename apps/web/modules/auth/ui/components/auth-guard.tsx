"use client";

import { Authenticated, Unauthenticated, AuthLoading } from "convex/react";
import { AuthLayout } from "../layout/auth-layout";
import { SignInView } from "../views/sign-in-view";
import { usePathname } from "next/navigation";
import React from "react";

export const AuthGuard = ({ children }: { children: React.ReactNode }) => {
  const pathname = usePathname();
  const isAuthPage =
    pathname.startsWith("/sign-in") || pathname.startsWith("/sign-up");

  return (
    <>
      <AuthLoading>
        <AuthLayout>
          <p>Loading...</p>
        </AuthLayout>
      </AuthLoading>

      <Authenticated>{children}</Authenticated>

      <Unauthenticated>
        {isAuthPage ? (
          children // allow the actual sign-in/up page to render
        ) : (
          <AuthLayout>
            <SignInView />
          </AuthLayout>
        )}
      </Unauthenticated>
    </>
  );
};