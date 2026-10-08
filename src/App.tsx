import { Routes, Route } from 'react-router';
import { SignIn, SignUp } from '@clerk/react';
import Layout from '@/components/Layout';
import Home from '@/pages/Home';
import Tours from '@/pages/Tours';
import TourDetail from '@/pages/TourDetail';
import Destinations from '@/pages/Destinations';
import DestinationDetail from '@/pages/DestinationDetail';
import Guides from '@/pages/Guides';
import Gallery from '@/pages/Gallery';
import Contact from '@/pages/Contact';
import CustomTour from '@/pages/CustomTour';
import Booking from '@/pages/Booking';
import Blog from '@/pages/Blog';
import BlogPost from '@/pages/BlogPost';
import Login from '@/pages/Login';
import LegalPage from '@/pages/LegalPage';
import CulinaryExperiences from '@/pages/CulinaryExperiences';
import Adventures from '@/pages/Adventures';
import AdventureDetail from '@/pages/AdventureDetail';
import Faq from '@/pages/Faq';
import EntryFees from '@/pages/EntryFees';
import { legalPages } from '@/data/legal';
import NotFound from '@/pages/NotFound';
import ManageBooking from '@/pages/ManageBooking';
import Pay from '@/pages/Pay';
import PayResult from '@/pages/PayResult';
import AdminPayments from '@/pages/AdminPayments';
import LocaleRoute from '@/components/LocaleRoute';
import { localePrefixes, type Language } from '@/i18n';

const localizedLangs = (Object.keys(localePrefixes) as Language[]).filter(
  (lang) => localePrefixes[lang] !== ''
);

const basePath = import.meta.env.BASE_URL.replace(/\/$/, '');

function ClerkSignInPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <SignIn
        routing="path"
        path={`${basePath}/sign-in`}
        signUpUrl={`${basePath}/sign-up`}
      />
    </div>
  );
}

function ClerkSignUpPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <SignUp
        routing="path"
        path={`${basePath}/sign-up`}
        signInUrl={`${basePath}/sign-in`}
      />
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/sign-in/*?" element={<ClerkSignInPage />} />
      <Route path="/sign-up/*?" element={<ClerkSignUpPage />} />
      <Route path="/login" element={<Login />} />
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/tours" element={<Tours />} />
        <Route path="/tours/:slug" element={<TourDetail />} />
        <Route path="/destinations" element={<Destinations />} />
        <Route path="/destinations/:slug" element={<DestinationDetail />} />
        <Route path="/guides" element={<Guides />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/custom-tour" element={<CustomTour />} />
        <Route path="/booking" element={<Booking />} />
        <Route path="/pay" element={<Pay />} />
        <Route path="/pay/result" element={<PayResult />} />
        <Route path="/admin/payments" element={<AdminPayments />} />
        <Route path="/manage-booking" element={<ManageBooking />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:slug" element={<BlogPost />} />
        <Route path="/culinary-experiences" element={<CulinaryExperiences />} />
        <Route path="/adventures" element={<Adventures />} />
        <Route path="/adventures/:slug" element={<AdventureDetail />} />
        <Route path="/faq" element={<Faq />} />
        <Route path="/entry-fees" element={<EntryFees />} />
        {legalPages.map((page) => (
          <Route key={page.slug} path={`/${page.slug}`} element={<LegalPage page={page} />} />
        ))}
        {localizedLangs.map((lang) => {
          const prefix = localePrefixes[lang];
          return (
            <Route key={lang} element={<LocaleRoute />}>
              <Route path={prefix} element={<Home />} />
              <Route path={`${prefix}/tours`} element={<Tours />} />
              <Route path={`${prefix}/destinations`} element={<Destinations />} />
              <Route path={`${prefix}/destinations/:slug`} element={<DestinationDetail />} />
              <Route path={`${prefix}/guides`} element={<Guides />} />
              <Route path={`${prefix}/gallery`} element={<Gallery />} />
              <Route path={`${prefix}/contact`} element={<Contact />} />
              <Route path={`${prefix}/custom-tour`} element={<CustomTour />} />
              <Route path={`${prefix}/booking`} element={<Booking />} />
              <Route path={`${prefix}/pay`} element={<Pay />} />
              <Route path={`${prefix}/pay/result`} element={<PayResult />} />
              <Route path={`${prefix}/manage-booking`} element={<ManageBooking />} />
              <Route path={`${prefix}/blog`} element={<Blog />} />
              <Route path={`${prefix}/blog/:slug`} element={<BlogPost />} />
              <Route path={`${prefix}/faq`} element={<Faq />} />
              <Route path={`${prefix}/entry-fees`} element={<EntryFees />} />
              <Route path={`${prefix}/adventures`} element={<Adventures />} />
              <Route path={`${prefix}/adventures/:slug`} element={<AdventureDetail />} />
            </Route>
          );
        })}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

export default App;
