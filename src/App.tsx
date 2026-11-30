import { Suspense } from 'react';
import { Routes, Route } from 'react-router';
import Layout from '@/components/Layout';
import Home from '@/pages/Home';
import Tours from '@/pages/Tours';
import TourDetail from '@/pages/TourDetail';
import Destinations from '@/pages/Destinations';
import JordanMap from '@/pages/JordanMap';
import DestinationDetail from '@/pages/DestinationDetail';
import Guides from '@/pages/Guides';
import Gallery from '@/pages/Gallery';
import Contact from '@/pages/Contact';
import CustomTour from '@/pages/CustomTour';
import Booking from '@/pages/Booking';
import Blog from '@/pages/Blog';
import BlogPost from '@/pages/BlogPost';
import LegalPage from '@/pages/LegalPage';
import CulinaryExperiences from '@/pages/CulinaryExperiences';
import Adventures from '@/pages/Adventures';
import AdventureDetail from '@/pages/AdventureDetail';
import Faq from '@/pages/Faq';
import EntryFees from '@/pages/EntryFees';
import { legalPages } from '@/data/legal';
import NotFound from '@/pages/NotFound';
import Pay from '@/pages/Pay';
import PayResult from '@/pages/PayResult';
import LocaleRoute from '@/components/LocaleRoute';
import { localePrefixes, type Language } from '@/i18n';

const localizedLangs = (Object.keys(localePrefixes) as Language[]).filter(
  (lang) => localePrefixes[lang] !== ''
);

function App() {
  return (
    <Suspense fallback={<main className="min-h-screen bg-[#faf7f0] pt-24" aria-label="Loading page" />}>
      <Routes>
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
              <Route path={`${prefix}/tours/:slug`} element={<TourDetail />} />
              <Route path={`${prefix}/jordan-map`} element={<JordanMap />} />
              <Route path={`${prefix}/culinary-experiences`} element={<CulinaryExperiences />} />
              <Route path={`${prefix}/destinations`} element={<Destinations />} />
              <Route path={`${prefix}/destinations/:slug`} element={<DestinationDetail />} />
              <Route path={`${prefix}/guides`} element={<Guides />} />
              <Route path={`${prefix}/gallery`} element={<Gallery />} />
              <Route path={`${prefix}/contact`} element={<Contact />} />
              <Route path={`${prefix}/custom-tour`} element={<CustomTour />} />
              <Route path={`${prefix}/booking`} element={<Booking />} />
              <Route path={`${prefix}/pay`} element={<Pay />} />
              <Route path={`${prefix}/pay/result`} element={<PayResult />} />
              <Route path={`${prefix}/blog`} element={<Blog />} />
              <Route path={`${prefix}/blog/:slug`} element={<BlogPost />} />
              <Route path={`${prefix}/faq`} element={<Faq />} />
              <Route path={`${prefix}/entry-fees`} element={<EntryFees />} />
              <Route path={`${prefix}/adventures`} element={<Adventures />} />
              <Route path={`${prefix}/adventures/:slug`} element={<AdventureDetail />} />
              {legalPages.map((page) => (
                <Route key={`${lang}-${page.slug}`} path={`${prefix}/${page.slug}`} element={<LegalPage page={page} />} />
              ))}
            </Route>
          );
        })}
        <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Suspense>
  );
}

export default App;
