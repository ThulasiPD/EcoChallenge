import { AppShell } from "@/components/app-shell";
import { LeaderboardTable } from "@/components/leaderboard/leaderboard-table";
import { Trophy } from "lucide-react";

export default function LeaderboardPage() {
  return (
    <AppShell>
      <div className="flex flex-col gap-8">
        <div className="flex items-center gap-3">
          <Trophy className="h-8 w-8 text-primary"/>
          <h1 className="text-3xl font-bold font-headline text-primary">Leaderboard</h1>
        </div>
        <main>
          <LeaderboardTable />
        </main>
      </div>
    </AppShell>
  );
}
