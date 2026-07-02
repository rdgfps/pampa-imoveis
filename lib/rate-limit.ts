type RateLimitConfig = {
  limit: number;
  windowMs: number;
};

type RateLimitEntry = {
  count: number;
  resetAt: number;
};

type RateLimitResult = {
  allowed: boolean;
  remaining: number;
  retryAfter: number;
  resetAt: number;
};

const store =
  (globalThis as typeof globalThis & { __pampaRateLimit?: Map<string, RateLimitEntry> })
    .__pampaRateLimit ?? new Map<string, RateLimitEntry>();

(globalThis as typeof globalThis & { __pampaRateLimit?: Map<string, RateLimitEntry> })
  .__pampaRateLimit = store;

export function checkRateLimit(key: string, config: RateLimitConfig): RateLimitResult {
  const now = Date.now();
  const current = store.get(key);

  if (!current || current.resetAt <= now) {
    const resetAt = now + config.windowMs;
    store.set(key, { count: 1, resetAt });

    return {
      allowed: true,
      remaining: Math.max(config.limit - 1, 0),
      retryAfter: 0,
      resetAt,
    };
  }

  if (current.count >= config.limit) {
    return {
      allowed: false,
      remaining: 0,
      retryAfter: Math.ceil((current.resetAt - now) / 1000),
      resetAt: current.resetAt,
    };
  }

  current.count += 1;
  store.set(key, current);

  return {
    allowed: true,
    remaining: Math.max(config.limit - current.count, 0),
    retryAfter: 0,
    resetAt: current.resetAt,
  };
}

export function getClientIp(headers: Pick<Headers, "get">): string {
  const forwardedFor = headers.get("x-forwarded-for");
  const realIp = headers.get("x-real-ip");
  const vercelIp = headers.get("x-vercel-forwarded-for");

  return (
    forwardedFor?.split(",")[0]?.trim() ||
    vercelIp?.split(",")[0]?.trim() ||
    realIp?.trim() ||
    "unknown"
  );
}

export function createRateLimitResponseBody(retryAfter: number): string {
  return `Muitas tentativas. Tente novamente em ${retryAfter} segundos.`;
}
