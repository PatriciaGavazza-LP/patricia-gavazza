export const SITE_URL = 'https://www.patriciagavazzapsicologa.com.br';
export const OG_IMAGE_URL = `${SITE_URL}/og-image.jpg`;
export const PROFILE_IMAGE_URL = `${SITE_URL}/patricia-perfil.webp`;
export const INSTAGRAM_URL = 'https://www.instagram.com/patricia_gavazza_psicologa';
export const WHATSAPP_NUMBER = '+5521997089664';

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    question: "Como funciona a terapia na prática?",
    answer: "O processo se inicia já na primeira sessão agendada, onde entendemos a demanda inicial e levantamos históricos relevantes. Neste momento também estabelecemos a frequência ideal das sessões a depender da necessidade específica de cada paciente. A constância acordada é fundamental para construirmos vínculo e darmos o ritmo necessário ao processo terapêutico. As sessões duram em média 50 minutos."
  },
  {
    question: "Os atendimentos são online ou presenciais?",
    answer: "Os atendimentos são realizados na modalidade on-line para qualquer lugar que tenha acesso à internet, e presencial no Rio de Janeiro. Vale mencionar que o Conselho Federal de Psicologia reconhece a eficácia das duas modalidades de psicoterapia: online e presencial."
  },
  {
    question: "Quanto tempo dura o processo terapêutico?",
    answer: "Isso depende de cada paciente. A alta é sempre decidida em conjunto, partindo principalmente da iniciativa do paciente quando sente que alcançou seus objetivos."
  },
  {
    question: "A terapia é só para quem tem problemas graves?",
    answer: "Claro que não. O processo terapêutico geralmente se inicia a partir de uma queixa principal, que pode ser um dilema, um conflito emocional ou simplesmente um 'nó' que você precisa de ajuda para desatar. A terapia é uma caminhada de autoconhecimento, e o ritmo é sempre ditado por você. O único princípio realmente necessário é querer fazer a terapia."
  },
  {
    question: "Como faço para agendar minha primeira conversa?",
    answer: "É muito simples! Basta clicar em qualquer botão aqui na página. Você será direcionada para o meu WhatsApp, onde poderemos encontrar o melhor horário na agenda para a nossa primeira sessão."
  }
];

export const HOME_SEO = {
  title: 'Patrícia Gavazza | Psicóloga Clínica — Terapia Online e Presencial no RJ',
  description: 'Psicóloga Clínica (CRP 05/40905, UFRJ) em Logoterapia. Psicoterapia online e presencial no Rio de Janeiro para ansiedade, lutos, conflitos e autonomia.',
  canonical: `${SITE_URL}/`,
  ogTitle: 'Patrícia Gavazza | Psicóloga Clínica — Terapia e Autonomia',
  ogDescription: 'Psicoterapia online para todo o Brasil e presencial no Rio de Janeiro. Abordagem em Logoterapia e Análise Existencial (CRP 05/40905).',
  ogImage: OG_IMAGE_URL,
  ogImageAlt: 'Patrícia Gavazza - Psicóloga Clínica - Psicoterapia Online e Presencial no Rio de Janeiro',
};

export const PRIVACY_SEO = {
  title: 'Política de Privacidade e Sigilo Profissional | Patrícia Gavazza',
  description: 'Entenda como a psicóloga clínica Patrícia Gavazza (CRP 05/40905) protege seus dados, o sigilo ético (CFP), prontuários e direitos LGPD.',
  canonical: `${SITE_URL}/privacidade`,
  ogTitle: 'Política de Privacidade e Sigilo Profissional | Patrícia Gavazza',
  ogDescription: 'Diretrizes de sigilo ético (CFP), privacidade no atendimento online e conformidade LGPD da psicóloga Patrícia Gavazza.',
  ogImage: OG_IMAGE_URL,
  ogImageAlt: 'Política de Privacidade e Sigilo Profissional - Patrícia Gavazza Psicóloga Clínica',
};

export const HOME_JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: 'Patrícia Gavazza | Psicóloga Clínica',
      inLanguage: 'pt-BR',
      description: HOME_SEO.description,
    },
    {
      '@type': 'Person',
      '@id': `${SITE_URL}/#person`,
      name: 'Patrícia Gavazza',
      jobTitle: 'Psicóloga Clínica',
      description: 'Psicóloga Clínica graduada pela UFRJ, pós-graduada em Logoterapia e Análise Existencial (CRP 05/40905).',
      identifier: 'CRP 05/40905',
      url: `${SITE_URL}/`,
      image: PROFILE_IMAGE_URL,
      telephone: WHATSAPP_NUMBER,
      alumniOf: {
        '@type': 'CollegeOrUniversity',
        name: 'Universidade Federal do Rio de Janeiro (UFRJ)',
      },
      knowsAbout: [
        'Psicologia Clínica',
        'Logoterapia e Análise Existencial',
        'Psicoterapia Online',
        'Ansiedade',
        'Conflitos Relacionais',
        'Lutos e Perdas',
        'Autoconhecimento e Autonomia',
        'Questões Existenciais',
      ],
      sameAs: [INSTAGRAM_URL],
    },
    {
      '@type': ['MedicalBusiness', 'ProfessionalService'],
      '@id': `${SITE_URL}/#business`,
      name: 'Patrícia Gavazza | Psicóloga Clínica',
      description: 'Psicóloga Clínica (CRP 05/40905) oferecendo psicoterapia online para qualquer lugar com acesso à internet e atendimento presencial no Rio de Janeiro, com abordagem em Logoterapia e Análise Existencial.',
      url: `${SITE_URL}/`,
      image: OG_IMAGE_URL,
      telephone: WHATSAPP_NUMBER,
      founder: {
        '@id': `${SITE_URL}/#person`,
      },
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Rio de Janeiro',
        addressRegion: 'RJ',
        addressCountry: 'BR',
      },
      areaServed: [
        {
          '@type': 'City',
          name: 'Rio de Janeiro',
        },
        {
          '@type': 'Country',
          name: 'Brasil',
        },
      ],
      availableLanguage: 'pt-BR',
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: WHATSAPP_NUMBER,
        contactType: 'customer service',
        availableLanguage: 'Portuguese',
      },
      sameAs: [INSTAGRAM_URL],
    },
    {
      '@type': 'FAQPage',
      '@id': `${SITE_URL}/#faq`,
      mainEntity: FAQS.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      })),
    },
  ],
};
