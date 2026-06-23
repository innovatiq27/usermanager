import { SignupForm } from "./signup-form";

export default function SignupPage() {
  return (
    <main className="relative flex min-h-screen w-full flex-col items-center justify-center bg-zinc-50 dark:bg-black font-sans overflow-hidden py-12">
      {/* Ambient background glow elements for premium aesthetic */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-gradient-to-tr from-indigo-500/10 to-transparent blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-gradient-to-br from-violet-500/10 to-transparent blur-[120px] pointer-events-none" />

      {/* Interactive visual canvas */}
      <div className="relative z-10 w-full flex flex-col items-center justify-center">
        <SignupForm />
      </div>
    </main>
  );
}
