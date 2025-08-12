import { Sidebar } from "@/components/sidebar";
import { ConnectedAccounts } from "@/components/dashboard/connected-accounts";

export default function Accounts() {
  return (
    <div className="flex h-screen bg-background">
      <Sidebar />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-card shadow-sm border-b border-border px-6 py-4">
          <div>
            <h1 className="text-2xl font-display font-bold text-foreground">
              Social Accounts
            </h1>
            <p className="text-muted-foreground text-sm">
              Manage your connected social media accounts
            </p>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-6">
          <ConnectedAccounts />
        </main>
      </div>
    </div>
  );
}
