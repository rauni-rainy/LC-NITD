import { useEffect } from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { AuthProvider } from './context';
import { HomePage, NitmunxivPage, AuditionsPage, MembersDashboardPage, DejaVuPage, AlumniPage, TeamPage, VervePage, CheckpointCompletedPage, BlogPage } from './pages';
import { migrateTeamMembersToFirestore } from './firebase/migrateTeam';
import { PageTransition, Header } from './components/layout';

function AnimatedRoutes() {
  const location = useLocation();
  const hideHeaderRoutes = ['/verve', '/nitmunxiv', '/auditions'];
  const shouldHideHeader = hideHeaderRoutes.includes(location.pathname);

  return (
    <>
      {!shouldHideHeader && <Header />}
      <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageTransition><HomePage /></PageTransition>} />
        <Route path="/auditions" element={<PageTransition><AuditionsPage /></PageTransition>} />
        <Route path="/dejavu" element={<PageTransition><DejaVuPage /></PageTransition>} />
        <Route path="/members" element={<PageTransition><MembersDashboardPage /></PageTransition>} />
        <Route path="/alumni" element={<PageTransition><AlumniPage /></PageTransition>} />
        <Route path="/team" element={<PageTransition><TeamPage /></PageTransition>} />
        <Route path="/nitmunxiv" element={<PageTransition><NitmunxivPage /></PageTransition>} />
        <Route path="/verve" element={<PageTransition><VervePage /></PageTransition>} />
        <Route path="/checkpoint-completed/:id" element={<PageTransition><CheckpointCompletedPage /></PageTransition>} />
        <Route path="/blog" element={<PageTransition><BlogPage /></PageTransition>} />
      </Routes>
    </AnimatePresence>
    </>
  );
}

function App() {
  useEffect(() => {
    migrateTeamMembersToFirestore();
  }, []);

  return (
    <AuthProvider>
      <HashRouter>
        <AnimatedRoutes />
      </HashRouter>
    </AuthProvider>
  );
}

export default App;

