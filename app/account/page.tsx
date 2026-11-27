import { verifySession } from "@/lib/dal";

import { logout } from "./actions";

export default async function AccountPage() {
  // the real check comes first: proxy.ts only looks at the cookie's presence
  const user = await verifySession();

  return (
    <main className="mx-auto max-w-sm p-6">
      <h1 className="mb-4 text-2xl font-semibold">Account</h1>
      <p className="mb-4">
        {user.email} · role: {user.role}
      </p>
      <form action={logout}>
        <button type="submit" className="rounded border px-3 py-2">
          Log out
        </button>
      </form>
    </main>
  );
}
