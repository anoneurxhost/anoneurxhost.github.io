import React, { Suspense, useEffect } from 'react';
import { Routes, Route, Navigate, useLocation, useParams } from 'react-router-dom';
import PageLoader from './components/PageLoader';
import SiteRouter from './lib/SiteRouter';
import { DASHBOARDS_URL, canonicalUrl } from './lib/site';
import { UserProvider } from './contexts/UserContext';
import { NotificationProvider } from './contexts/NotificationContext';
import ExternalRedirect from './components/ExternalRedirect';
import { AUTH_URL, signInUrl } from './lib/authHandoff';
import { NavigationProvider } from './contexts/NavigationContext';
import { AuthProvider } from './contexts/AuthContext';
import CookieConsent from './components/cookies/CookieConsent';

const DASHBOARD_URL = (import.meta.env.VITE_BLACKLINK_DASHBOARD_URL as string | undefined) ?? 'https://blacklink.anoneurx.com/';
/** /auth, /login and /signup -> auth.anoneurx.com */
const ToAuth = ({ mode }: { mode?: string }) => {
  const { search } = useLocation();
  useEffect(() => {
    const params = new URLSearchParams(search);
    const wanted = mode ?? params.get('mode');
    if (wanted === 'blacklink') {
      // The Black Link dashboard adds ?return= and ?server=; pass them on.
      params.delete('mode');
      const rest = params.toString();
      window.location.replace(`${AUTH_URL}/blacklink${rest ? `?${rest}` : ''}`);
    } else {
      window.location.replace(signInUrl(wanted, params.get('redirect')));
    }
  }, [mode, search]);
  return <PageLoader />;
};
/** /dashboard/ceo/users -> dashboards.anoneurx.com/ceo/users, /portal/projects -> dashboards.anoneurx.com/portal/projects */
const ToDashboards = ({ keep = '' }: { keep?: string }) => {
  const rest = useParams()['*'] ?? '';
  const { search, hash } = useLocation();
  const target = `${DASHBOARDS_URL}${keep}/${rest}${search}${hash}`;
  useEffect(() => {
    window.location.replace(target);
  }, [target]);
  return (
    <p className="flex min-h-screen items-center justify-center bg-black px-6 text-center text-white/80">
      <span>Opening the dashboards. <a href={target} className="text-white underline">Continue</a></span>
    </p>
  );
};

/**
 * Most sections have their own site (see lib/site.ts). Sends an old address to the
 * same page there: /blackwall/features -> blackwall.anoneurx.com/features. `under` and `from`
 * rewrite the start of the path first: /events/past -> /opensource/events/past.
 */
const ToSite = ({ under = '', from = '' }: { under?: string; from?: string }) => {
  const { pathname, search, hash } = useLocation();
  const target = `${canonicalUrl(under + pathname.slice(from.length))}${search}${hash}`;
  useEffect(() => {
    window.location.replace(target);
  }, [target]);
  return (
    <p className="flex min-h-screen items-center justify-center bg-black px-6 text-center text-white/80">
      <span>This page has moved. <a href={target} className="text-white underline">Continue</a></span>
    </p>
  );
};

/** Legacy /team/... profile URLs → canonical /people/... */
const LegacyTeamMemberRedirect = () => {
  const { dept, name } = useParams();
  if (dept && name) return <Navigate to={`/people/${dept}/${name}`} replace />;
  if (name) return <Navigate to={`/people/${name}`} replace />;
  return <Navigate to="/people" replace />;
};

// Layouts (keep static - they wrap everything)
import PublicLayout from './layouts/PublicLayout';

// Lazy-loaded Public Pages
import Index from './pages/marketing/Index';
const About = React.lazy(() => import('./pages/marketing/About'));
const Contact = React.lazy(() => import('./pages/marketing/Contact'));
const Team = React.lazy(() => import('./pages/community/Team'));
const TeamPortfolio = React.lazy(() => import('./pages/community/TeamPortfolio'));
const Arcadeum = React.lazy(() => import('./pages/community/Arcadeum'));
const ArtificialIntelligence = React.lazy(() => import('./pages/marketing/ArtificialIntelligence'));
const RoboticsSystems = React.lazy(() => import('./pages/marketing/RoboticsSystems'));
const SpaceProjects = React.lazy(() => import('./pages/projects/SpaceProjects'));
const WebDevelopment = React.lazy(() => import('./pages/marketing/WebDevelopment'));
const Verify = React.lazy(() => import('./pages/verify/Verify'));
const BlockchainSystems = React.lazy(() => import('./pages/marketing/BlockchainSystems'));
const OperatingSystems = React.lazy(() => import('./pages/marketing/OperatingSystems'));
const PrivacyPolicy = React.lazy(() => import('./pages/legal/PrivacyPolicy'));
const TermsOfService = React.lazy(() => import('./pages/legal/TermsOfService'));
const Cookies = React.lazy(() => import('./pages/legal/Cookies'));
const ProductPolicy = React.lazy(() => import('./pages/legal/ProductPolicy'));

const CEOProfile = React.lazy(() => import('./pages/marketing/CEO'));
const CommunityLeaderboard = React.lazy(() => import('./pages/community/Leaderboard'));
const CommunityForums = React.lazy(() => import('./pages/community/Forums'));
const DiscussionCategory = React.lazy(() => import('./pages/community/DiscussionCategory'));
const MentorshipApply = React.lazy(() => import('./pages/community/MentorshipApply'));

const Notes = React.lazy(() => import('./pages/notes/Notes'));

// Anoneurx Connect — public site
const ConnectSiteLayout = React.lazy(() => import('./pages/connect/ConnectSiteLayout'));
const ConnectLanding = React.lazy(() => import('./pages/connect/ConnectLanding'));
const ConnectFeatures = React.lazy(() => import('./pages/connect/ConnectFeatures'));
const ConnectHowItWorks = React.lazy(() => import('./pages/connect/ConnectHowItWorks'));
const ConnectSecurity = React.lazy(() => import('./pages/connect/ConnectSecurity'));
const ConnectAgent = React.lazy(() => import('./pages/connect/ConnectAgent'));
const ConnectDocs = React.lazy(() => import('./pages/connect/ConnectDocs'));
const ConnectPricing = React.lazy(() => import('./pages/connect/ConnectPricing'));
const ConnectStatus = React.lazy(() => import('./pages/connect/ConnectStatus'));
const ConnectChangelog = React.lazy(() => import('./pages/connect/ConnectChangelog'));
const ChallengeDetail = React.lazy(() => import('./pages/community/ChallengeDetail'));

// Dashboard Pages
// Unified Participant Portal
const NotFound = React.lazy(() => import('./pages/other/NotFound'));

function App() {
  return (
    <SiteRouter>
      <AuthProvider>
        <NavigationProvider>
          <UserProvider>
            <NotificationProvider>
            <Suspense fallback={<PageLoader />}>
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<PublicLayout />}>
                <Route index element={<Index />} />
                
                {/* Moved to their own sites (one anoneurx-<site> repo each, see lib/site.ts) */}
                <Route path="opensource/*" element={<ToSite />} />
                <Route path="university/*" element={<ToSite />} />
                <Route path="courses/*" element={<ToSite />} />
                <Route path="faculty/*" element={<ToSite />} />
                <Route path="intern/*" element={<ToSite />} />
                <Route path="blackwall/*" element={<ToSite />} />
                <Route path="docs/*" element={<ToSite />} />
                <Route path="support" element={<ToSite />} />
                <Route path="reportbug/*" element={<ToSite />} />
                <Route path="benchmark/*" element={<ToSite />} />
                <Route path="careers/*" element={<ToSite />} />
                <Route path="internships/*" element={<ToSite />} />
                <Route path="internship-apply" element={<ToSite />} />
                <Route path="hackathon/*" element={<ToSite />} />
                <Route path="collaboration/*" element={<ToSite />} />
                <Route path="opportunities/*" element={<ToSite />} />
                <Route path="other-opportunities" element={<ToSite />} />
                <Route path="partnership-inquiry" element={<ToSite />} />
                <Route path="investment-opportunities" element={<ToSite />} />
                <Route path="lab/*" element={<ToSite />} />
                <Route path="research/*" element={<ToSite />} />
                <Route path="read/*" element={<ToSite />} />
                <Route path="read-paper/*" element={<ToSite />} />
                <Route path="share/*" element={<ToSite />} />
                <Route path="view-in-journal" element={<ToSite />} />
                <Route path="strategic-kpis" element={<ToSite />} />
                <Route path="blogs/*" element={<ToSite />} />
                <Route path="blog/*" element={<ToSite />} />
                <Route path="aegis/*" element={<ToSite />} />
                <Route path="astra/*" element={<ToSite />} />
                {/* Until magic.anoneurx.com has its DNS record. Then: checkout/* -> <ToSite />, payment -> /checkout */}
                <Route path="checkout/*" element={<Navigate to="/contact" replace />} />
                <Route path="payment" element={<Navigate to="/contact" replace />} />
                <Route path="about" element={<About />} />
                <Route path="sponsors" element={<Navigate to="/opensource/sponsors" replace />} />
                <Route path="sponcers" element={<Navigate to="/opensource/sponsors" replace />} />
                <Route path="events" element={<Navigate to="/opensource/events" replace />} />
                <Route path="events/*" element={<ToSite under="/opensource" />} />
                <Route path="contributors" element={<Navigate to="/opensource/contributors" replace />} />
                <Route path="contributers" element={<Navigate to="/opensource/contributors" replace />} />
                <Route path="portfolio" element={<Navigate to="/" replace />} />
                <Route path="community" element={<Navigate to="/opensource/community" replace />} />
                <Route path="community/events" element={<Navigate to="/opensource/events" replace />} />
                <Route path="community/events/*" element={<ToSite under="/opensource" from="/community" />} />
                <Route path="community/leaderboard" element={<CommunityLeaderboard />} />
                <Route path="community/mentorship" element={<MentorshipApply />} />
                <Route path="community/forums" element={<CommunityForums />} />
                <Route path="community/forums/:categoryId" element={<DiscussionCategory />} />
                <Route path="contributions/*" element={<ToSite under="/opensource" />} />

                <Route path="dev-team" element={<Navigate to="/people" replace />} />
                <Route path="careers/hackathon/verify" element={<Navigate to="/verify?mode=hackathon" replace />} />
                <Route path="careers/join-dev-team/verify" element={<Navigate to="/verify?mode=dev-team" replace />} />
                <Route path="careers/other-opportunities/verify" element={<Navigate to="/verify?mode=other" replace />} />
                <Route path="contact" element={<Contact />} />
                {/* Team → People rename (keep team routes as backwards-compatible aliases) */}
                <Route path="people" element={<Team />} />
                <Route path="people/muhammadqasim" element={<Navigate to="/ceo" replace />} />
                <Route path="people/:dept/muhammadqasim" element={<Navigate to="/ceo" replace />} />
                <Route path="people/:name" element={<TeamPortfolio />} />
                <Route path="people/:dept/:name" element={<TeamPortfolio />} />
                <Route path="team" element={<Navigate to="/people" replace />} />
                <Route path="team/:dept/:name" element={<LegacyTeamMemberRedirect />} />
                <Route path="team/:name" element={<LegacyTeamMemberRedirect />} />
                <Route path="ceo" element={<CEOProfile />} />
                {/* Unified Verification Route */}
                <Route path="verify" element={<Verify />} />
                <Route path="intern/verify" element={<Navigate to="/verify?mode=internship" replace />} />

                <Route path="our-dev-team" element={<Navigate to="/people" replace />} />
                <Route path="internship-verify" element={<Navigate to="/verify?mode=internship" replace />} />
                <Route path="auth" element={<ToAuth />} />
                <Route path="login" element={<ToAuth mode="login" />} />
                <Route path="signup" element={<ToAuth mode="signup" />} />

                <Route path="notes" element={<Notes />} />
                <Route path="blackwall/login" element={<ToAuth />} />
                

                <Route path="arcadeum" element={<Arcadeum />} />
                <Route path="artificial-intelligence" element={<ArtificialIntelligence />} />
                <Route path="robotics-systems" element={<RoboticsSystems />} />
                <Route path="space-projects" element={<SpaceProjects />} />
                <Route path="web-development" element={<WebDevelopment />} />
                <Route path="hackathon/verify" element={<Navigate to="/verify?mode=hackathon" replace />} />

                <Route path="professors" element={<Navigate to="/faculty" replace />} />
                <Route path="blockchain-systems" element={<BlockchainSystems />} />
                <Route path="operating-systems" element={<OperatingSystems />} />
                <Route path="privacy" element={<PrivacyPolicy />} />
                <Route path="terms" element={<TermsOfService />} />
                <Route path="cookies" element={<Cookies />} />
                {/* Per-product policies, e.g. /privacy/aegis (see pages/legal/products) */}
                <Route path="privacy/:product" element={<ProductPolicy kind="privacy" />} />
                <Route path="terms/:product" element={<ProductPolicy kind="terms" />} />
                <Route path="cookies/:product" element={<ProductPolicy kind="cookies" />} />
                <Route path="challenge/:challengeId" element={<ChallengeDetail />} />
              </Route>

              {/* Dashboards and the participant portal live at dashboards.anoneurx.com (repo: anoneurx-dashboard) */}
              <Route path="/dashboard/*" element={<ToDashboards />} />
              <Route path="/portal/*" element={<ToDashboards keep="/portal" />} />

              {/* Anoneurx Connect — public site + Black Wall console */}
              <Route path="/blacklink/auth" element={<Navigate to="/auth?mode=blacklink" replace />} />
              <Route path="/blacklink" element={<ConnectSiteLayout />}>
                <Route index element={<ConnectLanding />} />
                <Route path="features" element={<ConnectFeatures />} />
                <Route path="how-it-works" element={<ConnectHowItWorks />} />
                <Route path="security" element={<ConnectSecurity />} />
                <Route path="agent" element={<ConnectAgent />} />
                <Route path="docs" element={<ConnectDocs />} />
                <Route path="pricing" element={<ConnectPricing />} />
                <Route path="status" element={<ConnectStatus />} />
                <Route path="changelog" element={<ConnectChangelog />} />
                {/* The dashboard now lives at blacklink.anoneurx.com (repo: blacklinksetups.github.io). */}
                <Route path="dashboard/*" element={<ExternalRedirect to={DASHBOARD_URL} />} />
              </Route>

              <Route path="*" element={<NotFound />} />
            </Routes>
            </Suspense>
            <CookieConsent />
            </NotificationProvider>
          </UserProvider>
        </NavigationProvider>
      </AuthProvider>
    </SiteRouter>
  );
}

export default App;
