import "server-only";

import { cookies } from "next/headers";

const COOKIE = "session";

export async function saveToken(token: string, maxAgeSeconds: number) {
  const store = await cookies();
  store.set(COOKIE, token, {
    httpOnly: true, // JavaScript in the browser cannot read the token
    secure: true,
    sameSite: "lax",
    path: "/",
    maxAge: maxAgeSeconds, // the same lifetime as the token's exp
  });
}

export async function readToken(): Promise<string | undefined> {
  const store = await cookies();
  return store.get(COOKIE)?.value;
}

export async function deleteSession() {
  const store = await cookies();
  store.delete(COOKIE);
}
