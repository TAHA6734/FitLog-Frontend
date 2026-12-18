import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { AuthProvider, useAuth } from './context/AuthContext';
import AuthPage from './pages/AuthPage';
import ForgotPasswordPage from './pages/ForgotPasswordPage';
import FeedPage from './pages/FeedPage';
import OnboardingPage from './pages/OnboardingPage';
import ProfilePage from './pages/ProfilePage';
import WorkoutDetailPage from './pages/WorkoutDetailPage';
import NotificationsPage from './pages/NotificationsPage';
import { NotificationProvider } from './context/NotificationContext';
import { ChatProvider } from './context/ChatContext';
import ChatPage from './pages/ChatPage';
import SearchPage from './pages/SearchPage';
import GroupsPage from './pages/GroupsPage';
import GroupDetailPage from './pages/GroupDetailPage';
import LeaderboardPage from './pages/LeaderboardPage';
import SettingsPage from './pages/SettingsPage';
import ActivityPage from './pages/ActivityPage';
import PremiumCheckoutPage from './pages/PremiumCheckoutPage';


function PageWrapper({ children }) {
return (
<motion.div
initial={{ opacity: 0 }}
animate={{ opacity: 1 }}
exit={{ opacity: 0 }}
transition={{ duration: 0.25 }}
className="bg-slate-950 min-h-screen"
>
{children}
</motion.div>
);
}

// Giriş yapılmamışsa korumalı sayfalara erişimi engeller ve /login'e yönlendirir.
function ProtectedRoute({ children }) {
const { user, loading } = useAuth();
if (loading) return null;
if (!user) return <Navigate to="/login" replace />;
return children;
}

// Giriş yapmış kullanıcı /login veya /register sayfasına gelirse akışa yönlendirilir.
function PublicOnlyRoute({ children }) {
const { user, loading } = useAuth();
if (loading) return null;
if (user) return <Navigate to={user.hasCompletedOnboarding === false ? '/onboarding' : '/feed'} replace />;
return children;
}

function HomeRedirect() {
const { user, loading } = useAuth();
if (loading) return null;
return <Navigate to={user ? '/feed' : '/login'} replace />;
}

function AnimatedRoutes() {
const location = useLocation();

return (
<AnimatePresence mode="wait">
<Routes location={location} key={location.pathname}>
<Route path="/login" element={<PageWrapper><PublicOnlyRoute><AuthPage /></PublicOnlyRoute></PageWrapper>} />
<Route path="/register" element={<PageWrapper><PublicOnlyRoute><AuthPage /></PublicOnlyRoute></PageWrapper>} />
<Route path="/onboarding" element={<PageWrapper><ProtectedRoute><OnboardingPage/></ProtectedRoute></PageWrapper>} />
<Route path="/profile/:userId" element={<PageWrapper><ProtectedRoute><ProfilePage/></ProtectedRoute></PageWrapper>} />
<Route path="/workout/:id" element={<PageWrapper><ProtectedRoute><WorkoutDetailPage/></ProtectedRoute></PageWrapper>} />
<Route path="/notifications" element={<PageWrapper><ProtectedRoute><NotificationsPage/></ProtectedRoute></PageWrapper>} />
<Route path="/activity" element={<PageWrapper><ProtectedRoute><ActivityPage/></ProtectedRoute></PageWrapper>} />
<Route path="/search" element={<PageWrapper><ProtectedRoute><SearchPage/></ProtectedRoute></PageWrapper>} />
<Route path="/chat" element={<PageWrapper><ProtectedRoute><ChatPage/></ProtectedRoute></PageWrapper>} />
<Route path="/groups" element={<PageWrapper><ProtectedRoute><GroupsPage/></ProtectedRoute></PageWrapper>} />
<Route path="/groups/:id" element={<PageWrapper><ProtectedRoute><GroupDetailPage/></ProtectedRoute></PageWrapper>} />
<Route path="/premium" element={<PageWrapper><ProtectedRoute><PremiumCheckoutPage/></ProtectedRoute></PageWrapper>} />
<Route path="/settings" element={<PageWrapper><ProtectedRoute><SettingsPage/></ProtectedRoute></PageWrapper>} />
<Route path="/leaderboard" element={<PageWrapper><ProtectedRoute><LeaderboardPage/></ProtectedRoute></PageWrapper>} />
<Route path="/forgot-password" element={<PageWrapper><ForgotPasswordPage /></PageWrapper>} />
<Route path="/feed" element={<PageWrapper><ProtectedRoute><FeedPage /></ProtectedRoute></PageWrapper>} />
<Route path="/" element={<HomeRedirect />} />
<Route path="*" element={<HomeRedirect />} />
</Routes>
</AnimatePresence>
);
}

function App() {
return (
<AuthProvider>
<NotificationProvider>
<ChatProvider> 
<AnimatedRoutes />
</ChatProvider>
</NotificationProvider>
</AuthProvider>
);
}

export default App;

