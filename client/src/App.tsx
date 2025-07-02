import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Home from "@/pages/home";
import TermsOfService from "@/pages/terms-of-service";
import NorthCoast from "@/pages/north-coast";
import SiwaOasis from "@/pages/siwa-oasis";
import SiwaSanctuary from "@/pages/siwa-sanctuary";
import SiwaSanctuarySimple from "@/pages/siwa-sanctuary-simple";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/terms-of-service" component={TermsOfService} />
      <Route path="/north-coast" component={NorthCoast} />
      <Route path="/siwa-oasis" component={SiwaOasis} />
      <Route path="/siwa-sanctuary" component={SiwaSanctuarySimple} />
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
