import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch, Router as WouterRouter } from "wouter";
import { useHashLocation } from "wouter/use-hash-location";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import { LanguageProvider } from "./contexts/LanguageContext";
import { VersionProvider } from "./contexts/VersionContext";
import Version2AuthDialog from "./components/Version2AuthDialog";
import Home from "./pages/Home";
import Blog from "./pages/Blog";
import Bartender from "./pages/Bartender";
import Bartenders from "./pages/Bartenders";
import Shelf from "./pages/Shelf";


function Router() {
  return (
    <WouterRouter hook={useHashLocation}>
      <Switch>
        <Route path={"/"} component={Home} />
        <Route path={"/blog"} component={Blog} />
        <Route path={"/bartender"} component={Bartender} />
        <Route path={"/bartenders"} component={Bartenders} />
        <Route path={"/shelf"} component={Shelf} />
        <Route path={"/404"} component={NotFound} />
        {/* Final fallback route */}
        <Route component={NotFound} />
      </Switch>
    </WouterRouter>
  );
}

// NOTE: About Theme
// - First choose a default theme according to your design style (dark or light bg), than change color palette in index.css
//   to keep consistent foreground/background color across components
// - If you want to make theme switchable, pass `switchable` ThemeProvider and use `useTheme` hook

function App() {
  return (
    <ErrorBoundary>
      <VersionProvider>
        <LanguageProvider>
          <ThemeProvider
            defaultTheme="light"
          >
            <TooltipProvider>
              <Toaster />
              <Router />
              <Version2AuthDialog />
            </TooltipProvider>
          </ThemeProvider>
        </LanguageProvider>
      </VersionProvider>
    </ErrorBoundary>
  );
}

export default App;
