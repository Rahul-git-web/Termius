import Link from "next/link";
import { UserPlus, Lock, Mail, User } from "lucide-react";
import { PageContainer } from "@/components/layout/PageContainer";
import { GlassCard } from "@/components/ui/GlassCard";
import { Button } from "@/components/ui/Button";
import { TermiusLogo } from "@/components/ui/TermiusLogo";

export default function RegisterPage() {
  return (
    <PageContainer size="narrow" className="py-12 sm:py-20 flex items-center justify-center">
      <GlassCard glow="indigo" className="w-full max-w-md p-8 sm:p-10 space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="flex justify-center">
            <TermiusLogo showText={false} size="lg" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold dark:text-slate-100 text-slate-900">Enlist in Termius</h1>
          <p className="text-xs sm:text-sm dark:text-slate-400 text-slate-600">
            Register as a researcher, astronaut, or astronomical observatory analyst.
          </p>
        </div>

        {/* Placeholder Form Shell */}
        <div className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold dark:text-slate-300 text-slate-700 uppercase tracking-wider font-mono">
              Researcher Name
            </label>
            <div className="relative">
              <User className="w-4 h-4 dark:text-slate-500 text-slate-400 absolute left-3.5 top-3.5 pointer-events-none" />
              <input
                type="text"
                placeholder="Dr. Eleanor Arroway"
                disabled
                className="w-full pl-10 pr-4 py-2.5 rounded-xl dark:bg-white/[0.04] bg-slate-100 border dark:border-white/10 border-slate-200 dark:text-slate-300 text-slate-700 text-sm dark:placeholder:text-slate-600 placeholder:text-slate-400 focus:outline-none cursor-not-allowed opacity-80"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold dark:text-slate-300 text-slate-700 uppercase tracking-wider font-mono">
              Official Email Address
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 dark:text-slate-500 text-slate-400 absolute left-3.5 top-3.5 pointer-events-none" />
              <input
                type="email"
                placeholder="arroway@deepspace.org"
                disabled
                className="w-full pl-10 pr-4 py-2.5 rounded-xl dark:bg-white/[0.04] bg-slate-100 border dark:border-white/10 border-slate-200 dark:text-slate-300 text-slate-700 text-sm dark:placeholder:text-slate-600 placeholder:text-slate-400 focus:outline-none cursor-not-allowed opacity-80"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold dark:text-slate-300 text-slate-700 uppercase tracking-wider font-mono">
              Access Code / Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 dark:text-slate-500 text-slate-400 absolute left-3.5 top-3.5 pointer-events-none" />
              <input
                type="password"
                placeholder="••••••••••••"
                disabled
                className="w-full pl-10 pr-4 py-2.5 rounded-xl dark:bg-white/[0.04] bg-slate-100 border dark:border-white/10 border-slate-200 dark:text-slate-300 text-slate-700 text-sm dark:placeholder:text-slate-600 placeholder:text-slate-400 focus:outline-none cursor-not-allowed opacity-80"
              />
            </div>
          </div>

          <Button variant="primary" size="lg" className="w-full mt-2" icon={<UserPlus className="w-4 h-4" />}>
            Create Station Clearance
          </Button>
        </div>

        {/* Footer */}
        <div className="text-center text-xs dark:text-slate-500 text-slate-600 pt-2 border-t dark:border-white/[0.06] border-slate-200">
          <span>Already registered? </span>
          <Link href="/login" className="dark:text-indigo-400 text-indigo-600 hover:dark:text-indigo-300 hover:text-indigo-800 font-semibold underline underline-offset-2">
            Sign In Here
          </Link>
        </div>
      </GlassCard>
    </PageContainer>
  );
}
