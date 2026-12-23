import { LayoutDashboard, Radio, Activity, BookmarkCheck } from "lucide-react";
import { PageContainer } from "@/components/layout/PageContainer";
import { PageHeader } from "@/components/ui/PageHeader";
import { GlassCard } from "@/components/ui/GlassCard";

export default function DashboardPage() {
  return (
    <PageContainer>
      <PageHeader
        badge="MISSION CONTROL PORTAL"
        title="Dashboard"
        description="Real-time telemetry feeds, active astronomical observations, and personal system metrics."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Dashboard" },
        ]}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <GlassCard glow="cyan">
          <div className="flex items-center gap-3 dark:text-cyan-400 text-cyan-700 mb-2">
            <Activity className="w-5 h-5" />
            <span className="text-xs font-mono uppercase tracking-wider">Active Observatories</span>
          </div>
          <p className="text-3xl font-extrabold dark:text-white text-slate-900 font-mono">14 / 14</p>
          <p className="text-xs dark:text-slate-400 text-slate-600 mt-1">Ground & space arrays synchronized</p>
        </GlassCard>

        <GlassCard glow="indigo">
          <div className="flex items-center gap-3 dark:text-indigo-400 text-indigo-700 mb-2">
            <Radio className="w-5 h-5" />
            <span className="text-xs font-mono uppercase tracking-wider">Deep Space Transmissions</span>
          </div>
          <p className="text-3xl font-extrabold dark:text-white text-slate-900 font-mono">99.8%</p>
          <p className="text-xs dark:text-slate-400 text-slate-600 mt-1">Carrier signal integrity nominal</p>
        </GlassCard>

        <GlassCard glow="purple">
          <div className="flex items-center gap-3 dark:text-purple-400 text-purple-700 mb-2">
            <BookmarkCheck className="w-5 h-5" />
            <span className="text-xs font-mono uppercase tracking-wider">Saved Coordinates</span>
          </div>
          <p className="text-3xl font-extrabold dark:text-white text-slate-900 font-mono">12 Targets</p>
          <p className="text-xs dark:text-slate-400 text-slate-600 mt-1">In personal discovery bookmark</p>
        </GlassCard>

        <GlassCard glow="cyan">
          <div className="flex items-center gap-3 dark:text-emerald-400 text-emerald-700 mb-2">
            <LayoutDashboard className="w-5 h-5" />
            <span className="text-xs font-mono uppercase tracking-wider">System Security</span>
          </div>
          <p className="text-3xl font-extrabold dark:text-emerald-400 text-emerald-700 font-mono">NOMINAL</p>
          <p className="text-xs dark:text-slate-400 text-slate-600 mt-1">Encryption keys up to date</p>
        </GlassCard>
      </div>

      <GlassCard className="p-8">
        <h3 className="text-lg font-bold dark:text-slate-100 text-slate-900 mb-2">Observation Activity Stream</h3>
        <p className="text-sm dark:text-slate-400 text-slate-600 max-w-2xl leading-relaxed">
          The mission control dashboard aggregates live tracking telemetry from planetary probes,
          stellar survey satellites, and astronaut expedition logs across the deep space network.
        </p>
      </GlassCard>
    </PageContainer>
  );
}
