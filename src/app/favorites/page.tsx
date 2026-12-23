import { Bookmark, Compass } from "lucide-react";
import { PageContainer } from "@/components/layout/PageContainer";
import { PageHeader } from "@/components/ui/PageHeader";
import { GlassCard } from "@/components/ui/GlassCard";
import { Button } from "@/components/ui/Button";

export default function FavoritesPage() {
  return (
    <PageContainer>
      <PageHeader
        badge="CURATED CATALOGUE"
        title="Favorites"
        description="Bookmarked celestial bodies, favorite space missions, and saved galactic coordinates."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Favorites" },
        ]}
      />

      <GlassCard className="p-12 text-center flex flex-col items-center justify-center max-w-xl mx-auto space-y-4">
        <div className="w-14 h-14 rounded-2xl dark:bg-purple-500/10 bg-purple-50 border dark:border-purple-500/20 border-purple-200 flex items-center justify-center dark:text-purple-400 text-purple-700 mb-2 shadow-lg dark:shadow-purple-500/10 shadow-purple-100">
          <Bookmark className="w-7 h-7" />
        </div>
        <h2 className="text-2xl font-bold dark:text-slate-100 text-slate-900">Your Archive is Empty</h2>
        <p className="text-sm dark:text-slate-400 text-slate-600 leading-relaxed max-w-md">
          As you explore our celestial catalog, save planets, galaxies, and missions to
          quickly access their telemetry and dossiers here.
        </p>
        <div className="pt-2">
          <Button href="/planets" variant="primary" size="md" icon={<Compass className="w-4 h-4" />}>
            Explore Celestial Catalog
          </Button>
        </div>
      </GlassCard>
    </PageContainer>
  );
}
