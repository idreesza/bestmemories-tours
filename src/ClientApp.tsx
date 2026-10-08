import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router';
import { SignIn, SignUp } from '@clerk/react';
import Layout from '@/components/Layout';
import Home from '@/pages/Home';
import { legalPages } from '@/data/legal';
import LocaleRoute from '@/components/LocaleRoute';
import { localePrefixes, type Language } from '@/i18n';

const Tours = lazy(() => import('@/pages/Tours'));
const TourDetail = lazy(() => import('@/pages/TourDetail'));
const Destinations = lazy(() => import('@/pages/Destinations'));
const JordanMap = lazy(() => import('@/pages/JordanMap'));
const DestinationDetail = lazy(() => import('@/pages/DestinationDetail'));
const Guides = lazy(() => import('@/pages/Guides'));
const Gallery = lazy(() => import('@/pages/Gallery'));
const Contact = lazy(() => import('@/pages/Contact'));
const CustomTour = lazy(() => import('@/pages/CustomTour'));
const Booking = lazy(() => import('@/pages/Booking'));
const Pay = lazy(() => import('@/pages/Pay'));
const PayResult = lazy(() => import('@/pages/PayResult'));
const AdminPayments = lazy(() => import('@/pages/AdminPayments'));
const ManageBooking = lazy(() => import('@/pages/ManageBooking'));
const Blog = lazy(() => import('@/pages/Blog'));
const BlogPost = lazy(() => import('@/pages/BlogPost'));
const Login = lazy(() => import('@/pages/Login'));
const LegalPage = lazy(() => import('@/pages/LegalPage'));
const CulinaryExperiences = lazy(() => import('@/pages/CulinaryExperiences'));
const Adventures = lazy(() => import('@/pages/Adventures'));
const AdventureDetail = lazy(() => import('@/pages/AdventureDetail'));
const Faq = lazy(() => import('@/pages/Faq'));
const EntryFees = lazy(() => import('@/pages/EntryFees'));
const NotFound = lazy(() => import('@/pages/NotFound'));

const localizedLangs = (Object.keys(localePrefixes) as Language[]).filter(
  (lang) => localePrefixes[lang] !== '',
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

function PageLoading() {
  return <main className="min-h-screen bg-[#faf7f0] pt-24" aria-label="Loading page" />;
}

export default function ClientApp() {
  return (
    <Suspense fallback={<PageLoading />}>
      <Routes>
        <Route path="/sign-in/*?" element={<ClerkSignInPage />} />
        <Route path="/sign-up/*?" element={<ClerkSignUpPage />} />
        <Route path="/login" element={<Login />} />
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/tours" element={<Tours />} />
          <Route path="/tours/:slug" element={<TourDetail />} />
          <Route path="/destinations" element={<Destinations />} />
          <Route path="/jordan-map" element={<JordanMap />} />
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
    </Suspense>
  );
}