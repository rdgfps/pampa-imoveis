import { createServerClient, type CookieOptions } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import {
  checkRateLimit,
  createRateLimitResponseBody,
  getClientIp,
} from "@/lib/rate-limit";

const ADMIN_ROUTE_LIMIT = {
  limit: 180,
  windowMs: 60 * 1000,
};

const ADMIN_LOGIN_POST_LIMIT = {
  limit: 20,
  windowMs: 15 * 60 * 1000,
};

export async function middleware(request: NextRequest) {
  const path = request.nextUrl.pathname;
  const clientIp = getClientIp(request.headers);

  const routeLimit = checkRateLimit(`admin-route:${clientIp}`, ADMIN_ROUTE_LIMIT);
  if (!routeLimit.allowed) {
    return new NextResponse(createRateLimitResponseBody(routeLimit.retryAfter), {
      status: 429,
      headers: {
        "Retry-After": String(routeLimit.retryAfter),
      },
    });
  }

  if (path === "/admin/login" && request.method === "POST") {
    const loginLimit = checkRateLimit(`admin-login-post:${clientIp}`, ADMIN_LOGIN_POST_LIMIT);

    if (!loginLimit.allowed) {
      return new NextResponse(createRateLimitResponseBody(loginLimit.retryAfter), {
        status: 429,
        headers: {
          "Retry-After": String(loginLimit.retryAfter),
        },
      });
    }
  }

  let response = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet: { name: string; value: string; options?: CookieOptions }[]) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
          response = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) =>
            response.cookies.set(name, value, options)
          );
        },
      },
    }
  );

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const isAdminRoute = path.startsWith("/admin") && path !== "/admin/login";

  if (isAdminRoute && !user) {
    const redirectUrl = new URL("/admin/login", request.url);
    redirectUrl.searchParams.set("redirectTo", path);
    return NextResponse.redirect(redirectUrl);
  }

  if (path === "/admin/login" && user) {
    return NextResponse.redirect(new URL("/admin", request.url));
  }

  response.headers.set("X-RateLimit-Limit", String(ADMIN_ROUTE_LIMIT.limit));
  response.headers.set("X-RateLimit-Remaining", String(routeLimit.remaining));

  return response;
}

export const config = {
  matcher: ["/admin/:path*"],
};
