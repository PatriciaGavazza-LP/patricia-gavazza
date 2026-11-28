import { ChevronDown } from 'lucide-react';
import { FAQS } from '../data/seo';

export const FAQ = () => {
  return (
    <section id="faq" className="py-20 md:py-28 bg-brand-beige relative z-10 border-t border-brand-lavender/30">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 md:px-12">
        <div className="text-center mb-12 sm:mb-16">
          <span className="text-xs uppercase tracking-widest text-brand-pink-accessible font-semibold mb-2 block">
            Tire suas dúvidas
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-4xl text-brand-brown">
            Perguntas Frequentes
          </h2>
        </div>

        <div className="flex flex-col gap-2 sm:gap-3">
          {FAQS.map((faq, index) => (
            <details
              key={index}
              open={index === 0}
              className="group bg-white border border-brand-lavender/40 rounded-xl overflow-hidden shadow-sm transition-colors duration-300 hover:border-brand-pink-light/60"
            >
              <summary className="w-full px-5 py-4 flex items-center justify-between gap-3 text-left list-none select-none touch-manipulation cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-pink-accessible">
                <h3 className="font-sans font-medium text-brand-brown text-sm sm:text-base m-0">
                  {faq.question}
                </h3>
                <span
                  aria-hidden="true"
                  className="flex-shrink-0 flex items-center justify-center w-7 h-7 rounded-full bg-brand-offwhite text-brand-pink-accessible border border-brand-lavender/30 transition-transform duration-300 group-open:rotate-180"
                >
                  <ChevronDown size={16} aria-hidden="true" />
                </span>
              </summary>

              <div className="px-5 pb-5 text-brand-olive-dark/85 text-sm leading-relaxed">
                <div className="w-full h-px bg-brand-lavender/30 mb-4" aria-hidden="true"></div>
                <p>{faq.answer}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
};
