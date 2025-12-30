import React, { Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';
import PrivateRoute from './components/PrivateRoute';
import LoadingSpinner from './components/LoadingSpinner';
import AppLayout from './layouts/AppLayout';

const HomePage = lazy(() => import('./pages/Home'));
const LandingPage = lazy(() => import('./pages/LandingPage'));
const LoginPage = lazy(() => import('./pages/LoginPage'));
const RegisterPage = lazy(() => import('./pages/RegisterPage'));
const DashboardPageLayout = lazy(() => import('./pages/DashboardPageLayout'));
const TypingTestPage = lazy(() => import('./pages/TypingTestPageEnhanced'));
const MultiplayerPage = lazy(() => import('./pages/MultiplayerPageEnhanced'));
const PracticePage = lazy(() => import('./pages/PracticePage'));
const LeaderboardPage = lazy(() => import('./pages/LeaderboardPageEnhanced'));
const ProfilePage = lazy(() => import('./pages/ProfilePage'));
const SettingsPage = lazy(() => import('./pages/SettingsPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

const App: React.FC = () => {
  return (
    <Suspense fallback={<LoadingSpinner />}>
      <Routes>
        {/* PUBLIC ROUTES - NO LAYOUT */}
        <Route path="/" element={<HomePage />} />
        <Route path="/landing" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* PROTECTED ROUTES WITH APP LAYOUT */}
        <Route element={<PrivateRoute />}>
          <Route
            path="/dashboard"
            element={
              <AppLayout>
                <DashboardPageLayout />
              </AppLayout>
            }
          />
          <Route
            path="/typing-test"
            element={
              <AppLayout>
                <TypingTestPage />
              </AppLayout>
            }
          />
          <Route
            path="/test"
            element={
              <AppLayout>
                <TypingTestPage />
              </AppLayout>
            }
          />
          <Route
            path="/multiplayer"
            element={
              <AppLayout>
                <MultiplayerPage />
              </AppLayout>
            }
          />
          <Route
            path="/practice"
            element={
              <AppLayout>
                <PracticePage />
              </AppLayout>
            }
          />
          <Route
            path="/leaderboard"
            element={
              <AppLayout>
                <LeaderboardPage />
              </AppLayout>
            }
          />
          <Route
            path="/analytics"
            element={
              <AppLayout>
                <DashboardPageLayout />
              </AppLayout>
            }
          />
          <Route
            path="/profile"
            element={
              <AppLayout>
                <ProfilePage />
              </AppLayout>
            }
          />
          <Route
            path="/settings"
            element={
              <AppLayout>
                <SettingsPage />
              </AppLayout>
            }
          />
        </Route>

        {/* 404 */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  );
};

export default App;
