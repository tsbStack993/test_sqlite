import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import {prisma} from "@/lib/prisma";
import { redirect } from "next/navigation";

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    redirect("/login?callbackUrl=/dashboard");
  }

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: { id: true, email: true, name: true },
  });

  return (
    <main>
      <h1>Dashboard</h1>
      {user ? (
        <div style={{ marginTop: 12 }}>
          <p><strong>ID:</strong> {user.id}</p>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Name:</strong> {user.name ?? "—"}</p>
          <form action="/api/auth/signout" method="POST">
            <button type="submit">Logout</button>
          </form>

        </div>
      ) : (
        <p>User not found</p>
      )}
    </main>
  );
}
