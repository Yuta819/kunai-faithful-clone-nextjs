"use client";
/* eslint-disable @next/next/no-img-element */

import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { Yuji_Syuku } from "next/font/google";
import { type PropsWithChildren, useRef, useState } from "react";
import styles from "./page.module.css";

const yujiSyuku = Yuji_Syuku({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-yuji-syuku",
});

const works = [
  {
    id: "hanami",
    japanese: "花見",
    title: "HANAMI",
    meta: "Web Design, Visual Identity",
    description:
      "A light-soaked editorial presence balancing blossom softness with rigid composition and sharp product framing.",
    primaryImage:
      "https://framerusercontent.com/images/SQ5BudNYn5FglaWDwM181AeVQl8.png?width=640&height=857",
    secondaryImage:
      "https://framerusercontent.com/images/aLkJACrBu25Jyoi6xzNNeYSWxk.png?width=1456&height=816",
  },
  {
    id: "ronin",
    japanese: "浪人",
    title: "RONIN",
    meta: "Portfolio Design, Branding",
    description:
      "An austere portfolio system with controlled contrast, textured device frames, and ceremonial spacing.",
    primaryImage:
      "https://framerusercontent.com/images/C1eejCrklNhaxj1CHT89UtMJBw.png?width=904&height=1200",
    secondaryImage:
      "https://framerusercontent.com/images/N9pHJ01rqLHlReCWVJBFXFSp0A.png?width=904&height=1200",
  },
  {
    id: "yami",
    japanese: "闇",
    title: "YAMI",
    meta: "Web Design, Sound Branding",
    description:
      "A darker art direction with stark imagery, spacious rhythm, and graphic panels that feel like cut steel.",
    primaryImage:
      "https://framerusercontent.com/images/kuHNBwLrh7crb9VYL46Ndp1TtBI.png?width=1500&height=1000",
    secondaryImage:
      "https://framerusercontent.com/images/kZsQ7RU5BGWjnCYdo95ejL63yw.png?width=640&height=800",
  },
  {
    id: "enso",
    japanese: "円相",
    title: "ENSO",
    meta: "Website Redesign, Identity System",
    description:
      "A restrained redesign using sacred geometry, sculptural photography, and monolithic red accents.",
    primaryImage:
      "https://framerusercontent.com/images/BUndDhjNivAV4FZxADynFwdz1Q.png?width=1200&height=1097",
    secondaryImage:
      "https://framerusercontent.com/images/XiTByEqEBV8HUoc6seqzhdw9qDs.png?width=1500&height=1991",
  },
];

const processSteps = [
  {
    japanese: "見極め",
    english: "Discovery",
    description:
      "Every blade begins with understanding its purpose. We start by learning your brand, audience, and the message you want to sharpen into form.",
  },
  {
    japanese: "構想",
    english: "Strategy",
    description:
      "We define the structure, pacing, and emotion of the experience so every interaction feels deliberate and impossible to misread.",
  },
  {
    japanese: "設計",
    english: "Design",
    description:
      "Layouts, typography, and imagery are composed like artifacts. Each component is tuned for both tension and clarity.",
  },
  {
    japanese: "研磨",
    english: "Refinement",
    description:
      "Feedback becomes a whetstone. We tighten transitions, spacing, and states until the product feels inevitable.",
  },
  {
    japanese: "解放",
    english: "Launch",
    description:
      "The release is measured, balanced, and prepared to endure. What goes live feels crafted rather than merely published.",
  },
];

const services = [
  {
    number: "一",
    title: "Interface Design",
    description:
      "Visually clean, highly functional interfaces built to make each action feel intentional and composed.",
    image:
      "https://framerusercontent.com/images/fwQ40gdHq90aWhGGqHGylN32M.png?width=1312&height=928",
  },
  {
    number: "二",
    title: "Web Development",
    description:
      "Production-ready builds with dense detail, responsive behavior, and fast transitions that stay elegant under pressure.",
    image:
      "https://framerusercontent.com/images/By5VessfqqpaxUE1whzXu1f3TU.png?width=1643&height=1284",
  },
  {
    number: "三",
    title: "Framer Prototyping",
    description:
      "Rapid motion studies, immersive prototype flows, and interaction systems designed to feel tactile from the first pass.",
    image:
      "https://framerusercontent.com/images/Ip9Wd8xsCF8MwRP2UB0CRXI.png?width=1643&height=1284",
  },
  {
    number: "四",
    title: "Design Systems",
    description:
      "Flexible components, type scales, and surface rules that keep bold art direction from collapsing at scale.",
    image:
      "https://framerusercontent.com/images/e6ojUMZrT1ymAF2uL7CUuTlsHT4.png?width=1024&height=1056",
  },
  {
    number: "五",
    title: "Brand Touch UI",
    description:
      "Identity cues are woven into motion, spacing, and component rhythm so the interface speaks in one consistent voice.",
    image:
      "https://framerusercontent.com/images/IaO13eteDl9kVaNrtMcstEurEw.png?width=640&height=320",
  },
  {
    number: "六",
    title: "Interaction & Motion",
    description:
      "Scroll choreography, hover states, and reveal patterns that add gravity without slowing the page down.",
    image:
      "https://framerusercontent.com/images/BO08vtcIBj2aB5xjY3O2ChxvE4.png?width=640&height=800",
  },
];

const reviews = [
  {
    quote:
      "The build is sharp, seamless, and full of presence. Visitors stay longer and engage deeper. This is forged storytelling, not just design.",
    name: "Darius Fen",
    role: "Web Consultant",
  },
  {
    quote:
      "The identity we now carry feels carved, not styled. The presence is magnetic, bold, deliberate, and impossible to ignore.",
    name: "Arden Mira",
    role: "Creative Director",
  },
  {
    quote:
      "This work has weight. It does not just look good, it resonates. The design feels inevitable, like it was always meant to exist.",
    name: "Jonas Keller",
    role: "Brand Strategist",
  },
  {
    quote:
      "The result does not sit on a screen. It glows. It has depth, dimension, and soul, like a crafted relic designed to endure.",
    name: "Sofia Arendt",
    role: "Entrepreneur",
  },
  {
    quote:
      "This is more than presence online. It is identity forged in light. The work feels elemental, precise, and unforgettable.",
    name: "Leon Richter",
    role: "CEO",
  },
];

const faqs = [
  {
    question: "What types of properties do you offer?",
    answer:
      "We specialize in luxury rentals, residential properties, and investment-grade real estate in top-tier European cities, including Spain, Portugal, and Switzerland.",
  },
  {
    question: "How do I start the property buying process?",
    answer:
      "You can begin by scheduling a consultation with our team, where we assess your needs and guide you through the properties that best fit your goals.",
  },
  {
    question: "Do you offer relocation services?",
    answer:
      "Yes. We provide full relocation support, from accommodation guidance to practical setup details, so the transition feels smooth from day one.",
  },
  {
    question: "What are all the areas you guys cover?",
    answer:
      "We focus on prime locations in Spain, Portugal, Switzerland, and Germany, with an emphasis on high-demand neighborhoods and enduring value.",
  },
  {
    question: "Do you manage properties on behalf of owners?",
    answer:
      "Yes. Management includes tenant handling, maintenance coordination, reporting, and the day-to-day oversight needed for passive ownership.",
  },
  {
    question: "How do I schedule a viewing?",
    answer:
      "Reach out through the site or contact form and we can arrange either an in-person visit or a high-quality virtual viewing at your convenience.",
  },
  {
    question: "Are the properties listed for sale or for rent?",
    answer:
      "We offer a mix of both. The portfolio is curated for buyers seeking long-term value as well as clients searching for premium rental homes.",
  },
  {
    question: "How can I sell my property with you?",
    answer:
      "Our team evaluates the property, prepares a market assessment, and guides the entire process from positioning and listing through to closing.",
  },
  {
    question: "What’s the best way to contact you?",
    answer:
      "Use the website form, email, or phone. We handle quick questions and in-depth consultations through the same studio channel.",
  },
  {
    question: "Can I request a virtual tour?",
    answer:
      "Absolutely. We create high-quality virtual tours for select properties so you can evaluate spaces remotely without losing context.",
  },
];

function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function Reveal({
  children,
  className,
  delay = 0,
  amount = 0.25,
}: PropsWithChildren<{ className?: string; delay?: number; amount?: number }>) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 48, filter: "blur(12px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export default function Home() {
  const [activeService, setActiveService] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);
  const [darkMode, setDarkMode] = useState(false);
  const heroRef = useRef<HTMLElement | null>(null);
  const processRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll();
  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end end"],
  });
  const { scrollYProgress: processProgress } = useScroll({
    target: processRef,
    offset: ["start 85%", "end 35%"],
  });

  const leftBranchY = useTransform(heroProgress, [0, 1], ["-2%", "16%"]);
  const leftBranchX = useTransform(heroProgress, [0, 1], ["-2%", "-8%"]);
  const rightBranchY = useTransform(heroProgress, [0, 1], ["-1%", "14%"]);
  const rightBranchX = useTransform(heroProgress, [0, 1], ["2%", "8%"]);
  const swordY = useTransform(heroProgress, [0, 1], ["0%", "12%"]);
  const swordRotate = useTransform(heroProgress, [0, 1], ["0deg", "4deg"]);
  const heroTextY = useTransform(heroProgress, [0, 1], ["0%", "32%"]);
  const heroTextOpacity = useTransform(heroProgress, [0, 0.62, 1], [1, 0.95, 0.2]);
  const processHeadingBlur = useTransform(processProgress, [0, 0.5, 1], ["22px", "8px", "0px"]);
  const processHeadingOpacity = useTransform(processProgress, [0, 0.3, 1], [0.18, 0.4, 1]);
  const processHeadingScale = useTransform(processProgress, [0, 1], [0.94, 1]);
  const dotScale = useSpring(useTransform(scrollYProgress, [0, 1], [1, 1.8]), {
    stiffness: 180,
    damping: 20,
  });

  const activeServiceData = services[activeService];

  return (
    <main className={`${styles.page} ${yujiSyuku.variable}`} data-theme={darkMode ? "dark" : "light"}>
      <div className={styles.floatingActions}>
        <button
          className={styles.floatingButton}
          type="button"
          onClick={() => setDarkMode((current) => !current)}
        >
          <span className={styles.floatingIcon}>◔</span>
          <span>{darkMode ? "Light Mode" : "Dark Mode"}</span>
        </button>
        <a className={styles.floatingButton} href="#footer">
          <span className={styles.floatingIcon}>◌</span>
          <span>Use for Free</span>
        </a>
      </div>

      <motion.button
        aria-label="Jump to works"
        className={styles.progressDot}
        onClick={() => scrollToId("works")}
        style={{ scale: dotScale, x: "-50%" }}
        type="button"
      />

      <section className={styles.heroSection} id="hero" ref={heroRef}>
        <div className={styles.heroSticky}>
          <div className={styles.heroBackdrop}>
            <div className={styles.heroShade} />
            <motion.img
              alt="Cherry blossom branch"
              className={`${styles.branch} ${styles.branchLeft}`}
              src="https://framerusercontent.com/images/uMyzB2vazLLSrLxJ9rSIKlIoOE.png?width=1350&height=1824"
              style={{ x: leftBranchX, y: leftBranchY }}
            />
            <motion.img
              alt="Cherry blossom branch"
              className={`${styles.branch} ${styles.branchRight}`}
              src="https://framerusercontent.com/images/dPyScyfbJz1qfrXAN9tzKL0Zw.jpg?width=1350&height=1824"
              style={{ x: rightBranchX, y: rightBranchY }}
            />
            <motion.img
              alt="Kunai blade"
              className={styles.kunaiBlade}
              src="https://framerusercontent.com/images/XGAKtx7wLruLCS7j8Gx4CqvuVeI.png?width=230&height=1158"
              style={{ rotate: swordRotate, x: "-50%", y: swordY }}
            />
          </div>

          <motion.div className={styles.heroText} style={{ opacity: heroTextOpacity, x: "-50%", y: heroTextY }}>
            <p className={styles.heroMark}>KUNAI</p>
            <h1 className={styles.heroTitle}>KUNAI</h1>
            <div className={styles.heroTags}>
              <span>Precision.</span>
              <span>Focus.</span>
              <span>Design.</span>
            </div>
          </motion.div>
        </div>
      </section>

      <section className={styles.introBand}>
        <Reveal className={styles.introBandInner}>
          <p>
            Design with shokunin spirit, mastery in every detail, precision in every motion. We refine, we
            respect, we endure.
          </p>
        </Reveal>
      </section>

      <section className={styles.worksSection} id="works">
        <Reveal className={styles.sectionIntro}>
          <p className={styles.sectionKicker}>私たちの作品</p>
          <div className={styles.headingLine} />
          <div className={styles.headingRow}>
            <div>
              <h2 className={styles.sectionHeading}>FORGED</h2>
              <h2 className={styles.sectionHeading}>WORKS</h2>
            </div>
            <a className={styles.ghostButton} href="#footer">
              View All Works
            </a>
          </div>
        </Reveal>

        <div className={styles.worksList}>
          {works.map((work, index) => (
            <Reveal amount={0.18} className={styles.workReveal} delay={index * 0.06} key={work.id}>
              <motion.article
                className={`${styles.workCard} ${index % 2 === 1 ? styles.workCardReverse : ""}`}
                whileHover={{ y: -8 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
              >
                <div className={styles.workCopy}>
                  <div className={styles.workMeta}>
                    <span>{work.japanese}</span>
                    <span>{work.meta}</span>
                  </div>
                  <h3>{work.title}</h3>
                  <p>{work.description}</p>
                </div>
                <div className={styles.workVisual}>
                  <img alt={work.title} className={styles.workPrimaryImage} loading="lazy" src={work.primaryImage} />
                  <img
                    alt={`${work.title} detail`}
                    className={styles.workSecondaryImage}
                    loading="lazy"
                    src={work.secondaryImage}
                  />
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className={styles.processSection} id="process" ref={processRef}>
        <motion.div
          className={styles.processBackdropTitle}
          style={{
            filter: processHeadingBlur,
            opacity: processHeadingOpacity,
            scale: processHeadingScale,
          }}
        >
          THE PROCESS
        </motion.div>

        <div className={styles.processInner}>
          {processSteps.map((step, index) => (
            <Reveal amount={0.2} className={styles.processItem} delay={index * 0.08} key={step.english}>
              <div className={styles.processIndex}>{String(index + 1).padStart(2, "0")}</div>
              <div className={styles.processContent}>
                <div className={styles.processTitleGroup}>
                  <p className={styles.processJapanese}>{step.japanese}</p>
                  <h3>{step.english}</h3>
                </div>
                <p className={styles.processDescription}>{step.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className={styles.servicesSection} id="services">
        <Reveal className={styles.sectionIntro}>
          <p className={styles.sectionKicker}>当社のサービス</p>
          <div className={styles.headingRow}>
            <div>
              <h2 className={styles.sectionHeading}>SILENT</h2>
              <h2 className={styles.sectionHeading}>SKILL</h2>
            </div>
          </div>
        </Reveal>

        <div className={styles.servicesPanel}>
          <div className={styles.servicesList}>
            {services.map((service, index) => (
              <button
                className={`${styles.serviceButton} ${index === activeService ? styles.serviceButtonActive : ""}`}
                key={service.title}
                onFocus={() => setActiveService(index)}
                onMouseEnter={() => setActiveService(index)}
                type="button"
              >
                <span className={styles.serviceNumber}>{service.number}</span>
                <span className={styles.serviceBody}>
                  <strong>{service.title}</strong>
                  <span>{service.description}</span>
                </span>
              </button>
            ))}
          </div>

          <div className={styles.servicePreview}>
            <AnimatePresence mode="wait">
              <motion.div
                animate={{ opacity: 1, y: 0 }}
                className={styles.servicePreviewInner}
                exit={{ opacity: 0, y: 24 }}
                initial={{ opacity: 0, y: 24 }}
                key={activeServiceData.title}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                <img alt={activeServiceData.title} loading="lazy" src={activeServiceData.image} />
                <div className={styles.servicePreviewCopy}>
                  <h3>{activeServiceData.title}</h3>
                  <p>{activeServiceData.description}</p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      <section className={styles.reviewsSection} id="reviews">
        <Reveal className={styles.sectionIntro}>
          <h2 className={styles.sectionHeading}>REVIEWS</h2>
        </Reveal>

        <div className={styles.reviewGrid}>
          <Reveal className={`${styles.reviewCard} ${styles.reviewStatCard}`} amount={0.22}>
            <p className={styles.reviewScore}>4.8</p>
            <p className={styles.reviewScale}>/5</p>
            <p className={styles.reviewStatCopy}>
              Over 122 projects crafted to drive measurable impact and real growth for businesses.
            </p>
            <p className={styles.reviewStatNumber}>82+</p>
            <p className={styles.reviewStatLabel}>Trusted Worldwide</p>
          </Reveal>

          {reviews.map((review, index) => (
            <Reveal className={styles.reviewCard} delay={index * 0.04} key={review.name}>
              <p className={styles.reviewQuote}>{review.quote}</p>
              <div className={styles.reviewAuthor}>
                <strong>{review.name}</strong>
                <span>{review.role}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className={styles.faqSection} id="clarity">
        <Reveal className={styles.sectionIntro}>
          <p className={styles.sectionKicker}>よくある明快さ</p>
          <div>
            <h2 className={styles.sectionHeading}>COMMON</h2>
            <h2 className={styles.sectionHeading}>CLARITY</h2>
          </div>
        </Reveal>

        <div className={styles.faqGrid}>
          {faqs.map((item, index) => (
            <Reveal amount={0.12} className={styles.faqItem} delay={index * 0.02} key={item.question}>
              <button
                aria-expanded={openFaq === index}
                className={styles.faqQuestion}
                onClick={() => setOpenFaq(openFaq === index ? -1 : index)}
                type="button"
              >
                <span>{item.question}</span>
                <span className={`${styles.faqSymbol} ${openFaq === index ? styles.faqSymbolOpen : ""}`}>+</span>
              </button>
              <AnimatePresence initial={false}>
                {openFaq === index ? (
                  <motion.div
                    animate={{ height: "auto", opacity: 1 }}
                    className={styles.faqAnswerWrap}
                    exit={{ height: 0, opacity: 0 }}
                    initial={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <p className={styles.faqAnswer}>{item.answer}</p>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </Reveal>
          ))}
        </div>
      </section>

      <footer className={styles.footer} id="footer">
        <div className={styles.footerInner}>
          <div className={styles.footerBrand}>
            <p>ク ナ イ</p>
            <span>KUNAI</span>
          </div>

          <div className={styles.footerLinks}>
            <div>
              <a href="#hero">Home</a>
              <a href="#works">Works</a>
              <a href="#process">Process</a>
              <a href="#services">Services</a>
            </div>
            <div>
              <a href="https://instagram.com" target="_blank" rel="noreferrer">
                Instagram
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer">
                LinkedIn
              </a>
              <a href="https://x.com" target="_blank" rel="noreferrer">
                X (Twitter)
              </a>
              <a href="https://framer.com" target="_blank" rel="noreferrer">
                Framer
              </a>
            </div>
            <div>
              <a href="#clarity">Terms &amp; Condition</a>
              <a href="#clarity">Privacy Policy</a>
              <a href="#footer">Contact</a>
              <a href="#hero">404</a>
            </div>
          </div>
        </div>

        <div className={styles.footerRules}>
          <div />
          <div />
          <div />
        </div>

        <div className={styles.footerMeta}>
          <p>
            Template built by <strong>Hamzah</strong> in <strong>Framer</strong>
          </p>
          <p>© 2026 Kunai. All rights reserved.</p>
        </div>
      </footer>
    </main>
  );
}
