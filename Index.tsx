import { motion, type Transition } from "framer-motion";
import heroImage from "@/assets/hero-illustration.jpg";

const transition: Transition = { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] };
const stagger = (i: number): Transition => ({ duration: 0.5, ease: [0.25, 0.1, 0.25, 1], delay: i * 0.1 });

const PlaceholderLine = ({
  width = "w-full",
  height = "h-4",
  className = "",
}: {
  width?: string;
  height?: string;
  className?: string;
}) => (
  <div
    className={`${height} ${width} rounded-full bg-foreground/5 ${className}`}
  />
);

const SectionWrapper = ({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <section className={`py-20 md:py-24 px-6 md:px-12 max-w-7xl mx-auto ${className}`}>
    {children}
  </section>
);

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground font-body">
      {/* HERO */}
      <header className="relative pt-28 md:pt-32 pb-16 overflow-hidden">
        <SectionWrapper className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={transition}
            className="max-w-3xl"
          >
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[0.9] mb-6 font-display">
              [Titolo del Sito]
            </h1>
            <p className="text-lg md:text-2xl text-primary font-medium uppercase tracking-widest mb-12 font-body">
              [Sottotitolo della presentazione]
            </p>

            <div className="aspect-[16/7] w-full rounded-3xl overflow-hidden shadow-card ring-1 ring-foreground/5">
              <img
                src={heroImage}
                alt="Illustrazione sostenibilità alimentare"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="mt-12 space-y-4 max-w-xl">
              <PlaceholderLine width="w-3/4" />
              <PlaceholderLine />
              <PlaceholderLine width="w-1/2" />
            </div>
          </motion.div>
        </SectionWrapper>

        {/* Decorative blob */}
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      </header>

      {/* INFORMAZIONI */}
      <SectionWrapper>
        <div className="grid md:grid-cols-12 gap-12">
          <div className="md:col-span-4">
            <h2 className="text-3xl md:text-4xl font-display font-semibold sticky top-12">
              Cos'è l'Entomofagia?
            </h2>
          </div>
          <div className="md:col-span-8 space-y-8">
            {[1, 2].map((i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={stagger(i)}
                className="p-8 bg-card rounded-3xl shadow-card"
              >
                <div className="space-y-4">
                  <PlaceholderLine height="h-6" width="w-1/3" className="bg-primary/10" />
                  <PlaceholderLine />
                  <PlaceholderLine />
                  <PlaceholderLine width="w-4/5" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* DIBATTITO: PRO & CONTRO */}
      <div className="bg-secondary/50 py-20 md:py-24">
        <SectionWrapper className="!py-0">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-display font-semibold text-center mb-12"
          >
            Il Dibattito
          </motion.h2>
          <div className="grid md:grid-cols-2 gap-8">
            {/* Pro */}
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={transition}
              className="bg-card p-8 md:p-10 rounded-3xl shadow-card"
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold text-sm">
                  ✓
                </div>
                <h3 className="text-2xl font-display font-bold">Vantaggi (Pro)</h3>
              </div>
              <div className="space-y-6">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="flex gap-4">
                    <div className="w-2 h-2 rounded-full bg-primary mt-2 shrink-0" />
                    <div className="w-full space-y-2">
                      <PlaceholderLine height="h-4" width="w-1/3" />
                      <PlaceholderLine height="h-3" />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Contro */}
            <motion.div
              initial={{ opacity: 0, x: 16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={transition}
              className="bg-card p-8 md:p-10 rounded-3xl shadow-card"
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center text-accent-foreground font-bold text-sm">
                  !
                </div>
                <h3 className="text-2xl font-display font-bold">Sfide (Contro)</h3>
              </div>
              <div className="space-y-6">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="flex gap-4">
                    <div className="w-2 h-2 rounded-full bg-accent mt-2 shrink-0" />
                    <div className="w-full space-y-2">
                      <PlaceholderLine height="h-4" width="w-1/3" />
                      <PlaceholderLine height="h-3" />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </SectionWrapper>
      </div>

      {/* FONTI */}
      <SectionWrapper>
        <h2 className="text-sm font-bold uppercase tracking-widest text-primary mb-8 font-body">
          Fonti e Riferimenti
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={stagger(i)}
              className="border border-foreground/5 p-6 rounded-2xl hover:bg-card transition-colors duration-300"
            >
              <PlaceholderLine height="h-4" width="w-1/2" className="mb-4" />
              <PlaceholderLine height="h-3" />
              <div className="mt-4 h-2 w-10 bg-primary/20 rounded-full" />
            </motion.div>
          ))}
        </div>
      </SectionWrapper>

      {/* CONCLUSIONE */}
      <SectionWrapper className="text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={transition}
          className="max-w-2xl mx-auto"
        >
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-8">
            Riflessioni Finali
          </h2>
          <div className="space-y-4">
            <PlaceholderLine height="h-5" />
            <PlaceholderLine height="h-5" />
            <PlaceholderLine height="h-5" width="w-2/3" className="mx-auto" />
          </div>
        </motion.div>
      </SectionWrapper>

      {/* FOOTER */}
      <footer className="border-t border-foreground/5 py-12 mt-16">
        <SectionWrapper className="!py-0">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 text-sm text-muted-foreground">
            <div className="font-bold tracking-tighter text-foreground/80 text-lg font-display">
              ENTO_SUSTAIN
            </div>
            <div className="flex gap-8 md:gap-12 italic">
              <span>[Nome Autore 1]</span>
              <span>[Nome Autore 2]</span>
              <span>[Classe / Anno]</span>
            </div>
          </div>
        </SectionWrapper>
      </footer>
    </div>
  );
};

export default Index;
