import { motion } from 'framer-motion';
import { ABOUT_DETAILS, PROFILE } from '../data/portfolioData';
import SafeImage from './SafeImage';
import { ACADEMIC_EASE, VIEWPORT_CONFIG } from './ScrollReveal';

export default function AboutSection() {
  return (
    <section id="about" className="py-14 sm:py-16 lg:py-20 bg-navy-850/40 border-t border-gold-500/12">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.5, ease: ACADEMIC_EASE }}
            className="lg:col-span-4 flex justify-center lg:justify-start"
          >
            <div className="w-full max-w-[380px] lg:max-w-none aspect-[4/5] rounded-xl overflow-hidden border border-gold-500/25 bg-navy-950 shadow-xl">
              <SafeImage
                src="/images/about-p2.webp"
                slotKey="about-p2"
                alt="Dr. Suhas Babasaheb Pakhare — Academic Profile Portrait"
                width={1190}
                height={1240}
                variant="portrait"
                allowUpload
                uploadMeta={{
                  title: 'Institutional Ceremony Portrait',
                  category: 'Campus & Leadership',
                }}
                fallbackLabel="Dr. Suhas Babasaheb Pakhare"
                fallbackSublabel="About portrait — attach original ceremony or profile photograph"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.5, delay: 0.06, ease: ACADEMIC_EASE }}
            className="lg:col-span-8 flex flex-col justify-between space-y-6"
          >
            <div className="space-y-3">
              <span className="block text-xs font-medium uppercase tracking-[0.18em] text-gold-500">
                01 · Academic Profile
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold text-white tracking-tight text-balance">
                About <span className="gold-text-gradient">Me</span>
              </h2>
              <p className="text-sm sm:text-base text-ink-100 leading-relaxed max-w-3xl">
                Serving at <strong className="font-medium text-white">{PROFILE.institution}</strong>,
                Dr. Suhas Babasaheb Pakhare brings together engineering foundations, postgraduate
                management scholarship, and institutional leadership—including prior industry
                experience at Prism IT, Pune (2008).
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {ABOUT_DETAILS.map((item, idx) => (
                <motion.div
                  key={item.num}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT_CONFIG}
                  transition={{ duration: 0.45, delay: idx * 0.05, ease: ACADEMIC_EASE }}
                  className="glass-navy rounded-xl p-5 space-y-2 h-full"
                >
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-serif text-sm font-semibold text-gold-500 tabular-nums">
                      {item.num}.
                    </span>
                    <h3 className="font-serif text-base font-semibold text-white">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-sm text-ink-100 leading-relaxed">{item.text}</p>
                </motion.div>
              ))}
            </div>

            <blockquote className="pt-4 border-t border-gold-500/20">
              <p className="font-serif italic text-base sm:text-lg text-white leading-relaxed">
                “{PROFILE.quote}”
              </p>
              <footer className="text-xs sm:text-sm text-gold-300 mt-1.5 font-medium">
                — {PROFILE.name}
              </footer>
            </blockquote>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
