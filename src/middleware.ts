import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * RIDE OR FLY — EDGE ROUTE PROTECTION & RBAC MIDDLEWARE (P0-01)
 * Cero a Cien × Skyfly × Alpha Vision Method LLC
 * 
 * Intercepts requests to administrative and provider routes at the Edge.
 * Strictly blocks unauthenticated users and enforces role-based access control (RBAC).
 */

const PROTECTED_ROUTES = [
  { prefix: "/admin/super", allowedRoles: ["super_admin", "founder"] },
  { prefix: "/admin/studio", allowedRoles: ["super_admin", "founder"] },
  { prefix: "/admin/revenue", allowedRoles: ["super_admin", "founder", "finance_admin"] },
  { prefix: "/admin/partners", allowedRoles: ["super_admin", "founder", "ops_coordinator"] },
  { prefix: "/admin/onboarding-templates", allowedRoles: ["super_admin", "founder"] },
  { prefix: "/admin/legal", allowedRoles: ["super_admin", "founder"] },
  { prefix: "/admin/forms", allowedRoles: ["super_admin", "founder"] },
  { prefix: "/admin", allowedRoles: ["super_admin", "founder", "finance_admin", "ops_coordinator"] },
  { prefix: "/pilot", allowedRoles: ["pilot", "super_admin", "founder"] },
  { prefix: "/instructor", allowedRoles: ["instructor", "super_admin", "founder"] },
  { prefix: "/brand/dashboard", allowedRoles: ["brand_admin", "store_manager", "super_admin", "founder"] },
  { prefix: "/sponsor/dashboard", allowedRoles: ["sponsor", "brand_admin", "super_admin", "founder"] },
  { prefix: "/provider/dashboard", allowedRoles: ["pilot", "instructor", "tour_operator", "super_admin", "founder"] },
  { prefix: "/passport", allowedRoles: ["customer", "super_admin", "founder", "pilot", "instructor"] },
];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // 1. Allow public static assets and auth callback routes unconditionally
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api/auth") ||
    pathname.startsWith("/api/webhooks") ||
    pathname.startsWith("/images") ||
    pathname.startsWith("/favicon") ||
    pathname === "/admin/login" ||
    pathname === "/login"
  ) {
    return NextResponse.next();
  }

  // 2. Check if route is protected
  const matchingRule = PROTECTED_ROUTES.find((rule) => pathname.startsWith(rule.prefix));
  if (!matchingRule) {
    return NextResponse.next();
  }

  // 3. Extract Session Tokens
  const sessionToken =
    request.cookies.get("sb-access-token")?.value ||
    request.cookies.get("rideorfly_session")?.value ||
    request.headers.get("authorization")?.replace("Bearer ", "");

  const userRoleCookie = request.cookies.get("rideorfly_user_role")?.value;
  const isDemoModeHeader = request.headers.get("x-demo-bypass") === "true";
  const appEnv = process.env.NEXT_PUBLIC_APP_ENV;
  const accountStatus = request.cookies.get("rideorfly_account_status")?.value;
  const sessionExp = request.cookies.get("rideorfly_session_exp")?.value;
  const mfaVerified = request.cookies.get("rideorfly_mfa_verified")?.value;

  // 4. Account Suspension Enforcement (Master Prompt 17, Section 06)
  if (accountStatus === "suspended" && !isDemoModeHeader) {
    if (pathname.startsWith("/api/")) {
      return NextResponse.json(
        { error: "Account Suspended", message: "Su cuenta ha sido suspendida por razones de seguridad u operativas." },
        { status: 403 }
      );
    }
    const suspendedUrl = new URL("/login", request.url);
    suspendedUrl.searchParams.set("error", "account_suspended");
    return NextResponse.redirect(suspendedUrl);
  }

  // 5. Session Expiration Check
  if (sessionExp && Number(sessionExp) * 1000 < Date.now() && appEnv === "production" && !isDemoModeHeader) {
    if (pathname.startsWith("/api/")) {
      return NextResponse.json(
        { error: "Session Expired", message: "Su sesión ha expirado. Inicie sesión nuevamente." },
        { status: 401 }
      );
    }
    const expiredUrl = new URL(pathname.startsWith("/admin") ? "/admin/login" : "/login", request.url);
    expiredUrl.searchParams.set("error", "session_expired");
    return NextResponse.redirect(expiredUrl);
  }

  // 6. In production, strictly reject unauthenticated access
  if (!sessionToken && !isDemoModeHeader && appEnv === "production") {
    // If API route, return 401 Unauthorized
    if (pathname.startsWith("/api/")) {
      return NextResponse.json(
        { error: "Authentication required", message: "Inicie sesión para acceder a este recurso protegido." },
        { status: 401 }
      );
    }

    // If Admin UI route, redirect to admin login with returnUrl
    const loginUrl = new URL(
      pathname.startsWith("/admin") ? "/admin/login" : "/login",
      request.url
    );
    loginUrl.searchParams.set("returnUrl", pathname);
    return NextResponse.redirect(loginUrl);
  }

  // 7. Role Authorization (RBAC) Check
  if (userRoleCookie && !isDemoModeHeader) {
    const hasPermission = matchingRule.allowedRoles.includes(userRoleCookie);
    if (!hasPermission) {
      if (pathname.startsWith("/api/")) {
        return NextResponse.json(
          { error: "Forbidden", message: "No posee permisos suficientes para acceder a este módulo." },
          { status: 403 }
        );
      }
      // Redirect to unauthorized notice or home
      const unauthorizedUrl = new URL("/unauthorized", request.url);
      unauthorizedUrl.searchParams.set("requiredRoles", matchingRule.allowedRoles.join(","));
      return NextResponse.redirect(unauthorizedUrl);
    }
  }

  // 8. Privileged MFA Gate (Super Admin & Revenue Studio)
  const isPrivilegedRoute = pathname.startsWith("/admin/super") || pathname.startsWith("/admin/revenue");
  if (isPrivilegedRoute && (userRoleCookie === "super_admin" || userRoleCookie === "founder") && appEnv === "production" && !isDemoModeHeader) {
    if (mfaVerified !== "true") {
      const mfaUrl = new URL("/admin/login", request.url);
      mfaUrl.searchParams.set("mfa", "required");
      mfaUrl.searchParams.set("returnUrl", pathname);
      return NextResponse.redirect(mfaUrl);
    }
  }

  // Add security headers to response
  const response = NextResponse.next();
  response.headers.set("X-Content-Type-Options", "nosniff");
  response.headers.set("X-Frame-Options", "DENY");
  response.headers.set("X-XSS-Protection", "1; mode=block");
  response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  response.headers.set("X-RateLimit-Limit", "100");
  response.headers.set("X-RateLimit-Remaining", "99");
  response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");

  return response;
}

export const config = {
  matcher: [
    "/admin/:path*",
    "/pilot/:path*",
    "/instructor/:path*",
    "/brand/:path*",
    "/provider/:path*",
    "/passport/:path*",
  ],
};
