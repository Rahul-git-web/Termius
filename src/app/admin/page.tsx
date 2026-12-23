import { ShieldAlert, Server, Database } from "lucide-react";
import { PageContainer } from "@/components/layout/PageContainer";
import { PageHeader } from "@/components/ui/PageHeader";
import { GlassCard } from "@/components/ui/GlassCard";

export default function AdminPage() {
  return (
    <PageContainer>
      <PageHeader
        badge="LEVEL-5 COMMAND ACCESS"
        title="Admin Portal"
        description="System telemetry overrides, celestial database migrations, and observatory management console."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Admin" },
        ]}
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <GlassCard glow="cyan">
          <div className="flex items-center gap-3 dark:text-cyan-400 text-cyan-700 mb-2">
            <Server className="w-5 h-5" />
            <h3 className="text-sm font-semibold uppercase tracking-wider font-mono">Database Nodes</h3>
          </div>
          <p className="text-2xl font-bold dark:text-slate-100 text-slate-900">MySQL Cluster</p>
          <p className="text-xs dark:text-slate-400 text-slate-600 mt-1">Schema synchronizer standing by</p>
        </GlassCard>

        <GlassCard glow="indigo">
          <div className="flex items-center gap-3 dark:text-indigo-400 text-indigo-700 mb-2">
            <Database className="w-5 h-5" />
            <h3 className="text-sm font-semibold uppercase tracking-wider font-mono">Catalog Records</h3>
          </div>
          <p className="text-2xl font-bold dark:text-slate-100 text-slate-900">Deep Space Archive</p>
          <p className="text-xs dark:text-slate-400 text-slate-600 mt-1">Ready for Phase 4 ingestion</p>
        </GlassCard>

        <GlassCard glow="purple">
          <div className="flex items-center gap-3 dark:text-amber-400 text-amber-700 mb-2">
            <ShieldAlert className="w-5 h-5" />
            <h3 className="text-sm font-semibold uppercase tracking-wider font-mono">Access Security</h3>
          </div>
          <p className="text-2xl font-bold dark:text-amber-400 text-amber-700">Admin Mode</p>
          <p className="text-xs dark:text-slate-400 text-slate-600 mt-1">Session identity confirmed</p>
        </GlassCard>
      </div>

      <GlassCard className="p-8">
        <h3 className="text-lg font-bold dark:text-slate-200 text-slate-900 mb-2">Administration Operations</h3>
        <p className="dark:text-slate-400 text-slate-600 text-sm leading-relaxed max-w-3xl">
          Administrative CRUD operations, user role assignments, and celestial catalogue publishing
          tools are structured within this administrative portal.
        </p>
      </GlassCard>
    </PageContainer>
  );
}
