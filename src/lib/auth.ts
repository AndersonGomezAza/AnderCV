import crypto from "node:crypto";

export const SESSION_COOKIE = "andercv_session";
const SESSION_TTL_MS = 30 * 24 * 60 * 60 * 1000; // 30 dias

function getSecret() {
  const secret = process.env.AUTH_SECRET || process.env.APP_PASSWORD;
  if (!secret) {
    throw new Error(
      "Falta AUTH_SECRET (o APP_PASSWORD) en las variables de entorno."
    );
  }
  return secret;
}

function sign(value: string) {
  return crypto.createHmac("sha256", getSecret()).update(value).digest("base64url");
}

export function createSessionToken(): string {
  const expires = Date.now() + SESSION_TTL_MS;
  const payload = `${expires}`;
  const signature = sign(payload);
  return `${payload}.${signature}`;
}

export function verifySessionToken(token: string | undefined | null): boolean {
  if (!token) return false;
  const [payload, signature] = token.split(".");
  if (!payload || !signature) return false;

  let expectedSignature: string;
  try {
    expectedSignature = sign(payload);
  } catch {
    return false;
  }

  const a = Buffer.from(signature);
  const b = Buffer.from(expectedSignature);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return false;

  const expires = Number(payload);
  if (!Number.isFinite(expires) || Date.now() > expires) return false;

  return true;
}

export function checkPassword(candidate: string): boolean {
  const appPassword = process.env.APP_PASSWORD;
  if (!appPassword) return false;
  const a = Buffer.from(candidate);
  const b = Buffer.from(appPassword);
  if (a.length !== b.length) {
    // igual comparamos contra algo del mismo tamano para evitar timing attacks obvios
    crypto.timingSafeEqual(Buffer.from(candidate.padEnd(b.length, "0")), b);
    return false;
  }
  return crypto.timingSafeEqual(a, b);
}
