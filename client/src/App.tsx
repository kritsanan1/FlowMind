import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useAuth } from "@/hooks/useAuth";
import { mobileTracker } from "@/lib/mobileTracker";
import { useEffect } from "react";
import Landing from "@/pages/landing";
import Dashboard from "@/pages/dashboard";
import Compose from "./pages/compose";
import Schedule from "./pages/schedule";
import Analytics from "./pages/analytics";
import Accounts from "./pages/accounts";
import AIAssistant from "./pages/ai-assistant";
import Onboarding from "./pages/onboarding";
import NotFound from "@/pages/not-found";

function Router() {
  const { isAuthenticated, isLoading, user } = useAuth();

  // Initialize mobile tracking with user ID when authenticated
  useEffect(() => {
    if (isAuthenticated && user?.id) {
      mobileTracker.setUserId(user.id);
    }
  }, [isAuthenticated, user?.id]);

  return (
    <Switch>
      {isLoading || !isAuthenticated ? (
        <Route path="/" component={Landing} />
      ) : user && !user.onboardingCompleted ? (
        <Route path="/" component={Onboarding} />
      ) : (
        <>
          <Route path="/" component={Dashboard} />
          <Route path="/compose" component={Compose} />
          <Route path="/schedule" component={Schedule} />
          <Route path="/analytics" component={Analytics} />
          <Route path="/accounts" component={Accounts} />
          <Route path="/ai-assistant" component={AIAssistant} />
        </>
      )}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
