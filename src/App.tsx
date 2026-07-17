import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import NotFound from '@/pages/not-found';
import { Route, Switch, Router as WouterRouter } from 'wouter';
import { ReactLenis } from '@studio-freight/react-lenis';

import Home from '@/pages/Home';
import { Navbar } from '@/components/Navbar';
import { CustomCursor } from '@/components/CustomCursor';
import { ParticlesBackground } from '@/components/ParticlesBackground';
import { ScrollProgress } from '@/components/ScrollProgress';
import { LoadingScreen } from '@/components/LoadingScreen';

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ReactLenis root options={{ lerp: 0.05, duration: 1.5, smoothWheel: true }}>
        <LoadingScreen />
        <div className="relative w-full min-h-screen bg-background text-foreground font-sans selection:bg-primary/30 selection:text-primary-foreground overflow-x-hidden">
          {/* Global UI Elements */}
          <CustomCursor />
          <ScrollProgress />
          <ParticlesBackground />
          <Navbar />
          
          {/* Router */}
          <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
            <Router />
          </WouterRouter>
        </div>
      </ReactLenis>
    </QueryClientProvider>
  );
}

export default App;
