import { Logo } from "@/components/Logo";
import { LoginForm } from "./LoginForm";

export const metadata = { title: "تسجيل الدخول", robots: { index: false } };

export default async function Login({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const { next } = await searchParams;
  return (
    <main className="flex min-h-screen items-center justify-center bg-ocean p-5">
      <div className="card flex w-full max-w-md flex-col gap-6 p-8">
        <div className="self-center rounded-2xl bg-ocean p-3"><Logo /></div>
        <h1 className="text-center text-2xl font-extrabold">تسجيل الدخول</h1>
        <LoginForm next={next && next.startsWith("/") ? next : "/admin"} />
      </div>
    </main>
  );
}
