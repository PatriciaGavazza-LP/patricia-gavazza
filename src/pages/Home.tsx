import { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { Hero } from '../components/Hero';
import { BackToTop } from '../components/Shared';
import { Situations, Manifesto, TherapyJourney, Methodology } from '../components/CoreSections';
import { About } from '../components/ProfileSections';
import { FAQ } from '../components/FAQ';
import { Contact } from '../components/Layout';
import { HOME_SEO, HOME_JSON_LD } from '../data/seo';

export const Home = () => {
  useEffect(() => {
    if (window.location.hash) {
      const element = document.querySelector(window.location.hash);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    }
  }, []);

  return (
    <>
      <Helmet>
        <title>{HOME_SEO.title}</title>
        <meta name="description" content={HOME_SEO.description} />
        <link rel="canonical" href={HOME_SEO.canonical} />
        <meta property="og:type" content="website" />
        <meta property="og:locale" content="pt_BR" />
        <meta property="og:title" content={HOME_SEO.ogTitle} />
        <meta property="og:description" content={HOME_SEO.ogDescription} />
        <meta property="og:url" content={HOME_SEO.canonical} />
        <meta property="og:image" content={HOME_SEO.ogImage} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content={HOME_SEO.ogImageAlt} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={HOME_SEO.ogTitle} />
        <meta name="twitter:description" content={HOME_SEO.ogDescription} />
        <meta name="twitter:image" content={HOME_SEO.ogImage} />
        <script type="application/ld+json">
          {JSON.stringify(HOME_JSON_LD)}
        </script>
      </Helmet>
      <main id="conteudo-principal">
        <Hero />
        <Situations />
        <Manifesto />
        <TherapyJourney />
        <Methodology />
        <About />
        <Contact />
        <FAQ />
      </main>
      <BackToTop />
    </>
  );
};
