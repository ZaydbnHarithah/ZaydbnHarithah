import { Switch, Route, Router as WouterRouter, useLocation } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { AnimatePresence } from "framer-motion";
import { useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import Home from "@/pages/Home";
import About from "@/pages/About";
import Admissions from "@/pages/Admissions";
import Parents from "@/pages/Parents";
import Donate from "@/pages/Donate";
import News from "@/pages/News";
import Contact from "@/pages/Contact";
import Curriculum from "@/pages/Curriculum";
import Tasgel from "@/pages/Tasgel";
import Admin from "@/pages/Admin";
import NotFound from "@/pages/not-found";

const queryClient = new QueryClient();

function ScrollToTop() {
  const [location] = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [location]);
  return null;
}

function Router() {
  return (
    <AnimatePresence mode="wait">
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/about" component={About} />
        <Route path="/admissions" component={Admissions} />
        <Route path="/parents" component={Parents} />
        <Route path="/donate" component={Donate} />
        <Route path="/news" component={News} />
        <Route path="/contact" component={Contact} />
        <Route path="/curriculum" component={Curriculum} />
        <Route path="/tasgel" component={Tasgel} />
        <Route path="/admin" component={Admin} />
        <Route component={NotFound} />
      </Switch>
    </AnimatePresence>
  );
}

function AppLayout() {
  const [location] = useLocation();
  const hideLayout = location === "/tasgel" || location === "/admin";

  return (
    <div className="min-h-screen flex flex-col" dir="rtl">
      <ScrollToTop />
      {!hideLayout && <Navbar />}
      <main className="flex-1">
        <Router />
      </main>
      {!hideLayout && <Footer />}
      {!hideLayout && <WhatsAppButton />}
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
        <AppLayout />
      </WouterRouter>
    </QueryClientProvider>
  );
}

export default App;
