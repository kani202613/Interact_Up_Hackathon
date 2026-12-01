import { cookies } from "next/headers";
import { readDb, toPublicUser } from "./db";
import { verifySessionToken } from "./security";
import { PublicUser, UserRole } from "./types";

export const SESSION_COOKIE_NAME = "interactup_session";

export async function getSessionUser(): Promise<PublicUser | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  const payload = verifySessionToken(token);
  if (!payload) return null;

  const db = readDb();
  const user = db.users.find((u) => u.id === payload.sub);
  if (!user) return null;
  return toPublicUser(user);
}

export async function requireUser(): Promise<
  { user: PublicUser; error?: never } | { user?: never; error: Response }
> {
  const user = await getSessionUser();
  if (!user) {
    return {
      error: Response.json(
        { error: "Authentication required. Please sign in first." },
        { status: 401 }
      ),
    };
  }
  return { user };
}

export async function requireRole(
  allowed: UserRole[]
): Promise<
  { user: PublicUser; error?: never } | { user?: never; error: Response }
> {
  const res = await requireUser();
  if (res.error) return res;
  if (!allowed.includes(res.user.role)) {
    return {
      error: Response.json(
        { error: "Insufficient permissions for this action." },
        { status: 403 }
      ),
    };
  }
  return { user: res.user };
}
