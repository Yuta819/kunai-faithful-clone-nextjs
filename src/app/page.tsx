"use client";
/* eslint-disable @next/next/no-img-element */

import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { Yuji_Syuku } from "next/font/google";
import { type PropsWithChildren, useRef, useState } from "react";
import styles from "./page.module.css";

const yujiSyuku = Yuji_Syuku({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-yuji-syuku",
});

const whatCards = [
  {
    title: "Spot the truck",
    description:
      "NINJA POTATO appears where travelers already wander: crossings, temple streets, river walks, and evening events.",
  },
  {
    title: "Eat the star",
    description:
      "Every fry is cut like a shuriken, crisp outside, fluffy inside, and built to feel playful in one glance and one bite.",
  },
  {
    title: "Share the proof",
    description:
      "The brand is designed for that moment when someone asks, “Where did you find that?” and you get to point them toward the truck.",
  },
];

const menuItems = [
  {
    id: "shadow-star-classic",
    japanese: "定番",
    title: "SHADOW STAR CLASSIC",
    meta: "Sea Salt / Ketchup Red",
    description:
      "The signature shuriken fries with smoky sea salt, bright ketchup, and the clean crunch first-time visitors remember.",
    price: "¥850",
    primaryImage:
      "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=1400&q=80",
    secondaryImage:
      "https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "tokyo-fire-dust",
    japanese: "辛口",
    title: "TOKYO FIRE DUST",
    meta: "Chili Soy / Wasabi Mint",
    description:
      "A bold tourist favorite with chili soy seasoning and a cool wasabi-mint dip that lands spicy, then bright.",
    price: "¥930",
    primaryImage:
      "https://images.unsplash.com/photo-1518013431117-eb1465fa5752?auto=format&fit=crop&w=1400&q=80",
    secondaryImage:
      "https://images.unsplash.com/photo-1519864600265-abb23847ef2c?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "fuji-cheese-snow",
    japanese: "人気",
    title: "FUJI CHEESE SNOW",
    meta: "Cheese / Nori Dust",
    description:
      "Golden fries covered with soft cheese powder and nori sparkle, built for photos and easy sharing on the move.",
    price: "¥980",
    primaryImage:
      "https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=1400&q=80",
    secondaryImage:
      "https://images.unsplash.com/photo-1482049016688-2d3e1b311543?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "midnight-truffle-drop",
    japanese: "夜限定",
    title: "MIDNIGHT TRUFFLE DROP",
    meta: "Truffle / Garlic Butter",
    description:
      "Our evening special for night markets and riverside walks, rich with truffle aroma and a buttery finish.",
    price: "¥1,180",
    primaryImage:
      "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=1400&q=80",
    secondaryImage:
      "https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=600&q=80",
  },
];

const routeStops = [
  {
    time: "11:30",
    area: "Shibuya Scramble Edge",
    note: "2 minutes from Hachiko Square",
    description:
      "The lunch drop for first-day visitors who want something fast, fun, and unmistakably Tokyo before the crossing crowds peak.",
  },
  {
    time: "15:30",
    area: "Asakusa Temple Walk",
    note: "Near the river-side approach",
    description:
      "An afternoon stop made for travelers who leave Senso-ji and want a playful snack without losing sightseeing momentum.",
  },
  {
    time: "19:00",
    area: "Tokyo Skytree Night Pop-Up",
    note: "Look for the gold lantern sign",
    description:
      "Our evening truck turns into a photo beacon, pulling in couples, families, and groups looking for a memorable night bite.",
  },
];

const reasons = [
  {
    number: "01",
    title: "Easy to spot",
    description:
      "A black-and-gold truck, lantern glow, and shuriken silhouette make the brand visible even in crowded tourist zones.",
    detail:
      "Visitors do not need to decode the brand. One glance tells them it is playful, Japanese, and photo-worthy.",
    image:
      "https://images.unsplash.com/photo-1536098561742-ca998e48cbcc?auto=format&fit=crop&w=1400&q=80",
  },
  {
    number: "02",
    title: "Easy to order",
    description:
      "English-first copy, simple flavor names, and visual menu logic remove hesitation for short-stay travelers.",
    detail:
      "The website and the truck both speak the same language: clear picks, clear spice level, clear price.",
    image:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1400&q=80",
  },
  {
    number: "03",
    title: "Easy to share",
    description:
      "Shuriken fries look unusual in the hand, on camera, and in motion, which turns every order into discoverable content.",
    detail:
      "The product is the souvenir moment: quick to post, easy to remember, and easy to recommend to other travelers.",
    image:
      "https://images.unsplash.com/photo-1517999144091-3d9dca6d1e43?auto=format&fit=crop&w=1400&q=80",
  },
  {
    number: "04",
    title: "Easy to revisit",
    description:
      "A moving route, live-style updates, and event drops give tourists a reason to check again before they leave Japan.",
    detail:
      "NINJA POTATO is designed as a collectible street-food encounter, not just a one-off snack stand.",
    image:
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1400&q=80",
  },
];

const galleryItems = [
  {
    title: "Golden crunch at blue hour",
    caption: "Best eaten while the city turns neon.",
    image:
      "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Truck drop in a busy street",
    caption: "Follow the lantern, follow the line.",
    image:
      "https://images.unsplash.com/photo-1492571350019-22de08371fd3?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Shuriken stack close-up",
    caption: "The shape is the souvenir.",
    image:
      "https://images.unsplash.com/photo-1541599540903-216a46ca1dc0?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Night market energy",
    caption: "Small queue, big reaction.",
    image:
      "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1200&q=80",
  },
];

const faqs = [
  {
    question: "Is the website aimed at foreign visitors?",
    answer:
      "Yes. The site is written for travelers who want a quick read on what NINJA POTATO is, what to order, and where the truck appears next.",
  },
  {
    question: "How spicy is Tokyo Fire Dust?",
    answer:
      "It is medium-spicy for most visitors. If you want something safer, start with Shadow Star Classic or Fuji Cheese Snow.",
  },
  {
    question: "Do you have vegetarian options?",
    answer:
      "Yes. Several menu items are vegetarian-friendly, and each truck menu clearly marks what is vegetarian and what contains fish-based seasoning.",
  },
  {
    question: "Can I pay by card or mobile wallet?",
    answer:
      "Yes. NINJA POTATO is designed for travelers on the move, so the truck accepts major card and cashless payment methods.",
  },
  {
    question: "How do I find the truck on the day?",
    answer:
      "Check the route section on the site or Instagram before you head out. Tourist-heavy stops and event appearances are updated there first.",
  },
  {
    question: "Can hotels, festivals, or events book the truck?",
    answer:
      "Yes. We book pop-ups for tourism campaigns, hotel activations, brand launches, and public events that want something easy to find and easy to remember.",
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
  const [activeReason, setActiveReason] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);
  const heroRef = useRef<HTMLElement | null>(null);
  const routeRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll();
  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end end"],
  });
  const { scrollYProgress: routeProgress } = useScroll({
    target: routeRef,
    offset: ["start 85%", "end 35%"],
  });

  const shurikenRotate = useTransform(heroProgress, [0, 1], ["0deg", "120deg"]);
  const shurikenY = useTransform(heroProgress, [0, 1], ["0%", "12%"]);
  const shurikenScale = useTransform(heroProgress, [0, 1], [1, 0.88]);
  const ringY = useTransform(heroProgress, [0, 1], ["0%", "8%"]);
  const tagY = useTransform(heroProgress, [0, 1], ["0%", "24%"]);
  const tagOpacity = useTransform(heroProgress, [0, 0.68, 1], [1, 0.92, 0.2]);
  const routeHeadingBlur = useTransform(routeProgress, [0, 0.5, 1], ["18px", "6px", "0px"]);
  const routeHeadingOpacity = useTransform(routeProgress, [0, 0.3, 1], [0.18, 0.44, 1]);
  const dotScale = useSpring(useTransform(scrollYProgress, [0, 1], [1, 1.7]), {
    stiffness: 180,
    damping: 20,
  });

  const activeReasonData = reasons[activeReason];

  return (
    <main className={`${styles.page} ${yujiSyuku.variable}`}>
      <div className={styles.floatingActions}>
        <a className={styles.floatingButton} href="#find-us">
          <span className={styles.floatingIcon}>⌖</span>
          <span>Find us today</span>
        </a>
        <a
          className={styles.floatingButton}
          href="https://instagram.com"
          rel="noreferrer"
          target="_blank"
        >
          <span className={styles.floatingIcon}>◎</span>
          <span>Instagram</span>
        </a>
      </div>

      <motion.button
        aria-label="Jump to menu"
        className={styles.progressDot}
        onClick={() => scrollToId("menu")}
        style={{ scale: dotScale, x: "-50%" }}
        type="button"
      />

      <section className={styles.heroSection} id="hero" ref={heroRef}>
        <div className={styles.heroSticky}>
          <div className={styles.heroBackdrop}>
            <div className={styles.heroShade} />
            <motion.div className={styles.heroRing} style={{ x: "-50%", y: ringY }} />
            <motion.div
              className={styles.heroShuriken}
              style={{ rotate: shurikenRotate, scale: shurikenScale, x: "-50%", y: shurikenY }}
            >
              <div className={styles.heroShurikenCore} />
            </motion.div>
            <div className={`${styles.heroFry} ${styles.heroFryOne}`} />
            <div className={`${styles.heroFry} ${styles.heroFryTwo}`} />
            <div className={`${styles.heroFry} ${styles.heroFryThree}`} />
            <div className={`${styles.heroFry} ${styles.heroFryFour}`} />
            <div className={styles.heroRadar}>
              <span>Tokyo drop</span>
              <span>Shuriken cut fries</span>
              <span>Cashless friendly</span>
            </div>
          </div>

          <motion.div className={styles.heroText} style={{ opacity: tagOpacity, x: "-50%", y: tagY }}>
            <p className={styles.heroMark}>忍者のように見つけたくなる / discoverable street snack</p>
            <h1 className={styles.heroTitle}>
              NINJA <span>POTATO</span>
            </h1>
            <p className={styles.heroLead}>
              Shuriken-shaped fries for travelers who want to find something playful, photogenic, and
              unmistakably Japanese between landmarks.
            </p>
            <div className={styles.heroTags}>
              <span>Spot it.</span>
              <span>Share it.</span>
              <span>Crunch it.</span>
            </div>
            <div className={styles.heroActions}>
              <a className={styles.primaryButton} href="#menu">
                View menu
              </a>
              <a className={styles.secondaryButton} href="#find-us">
                Find us today
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <section className={styles.introBand} id="what-is">
        <Reveal className={styles.introBandInner}>
          <p className={styles.sectionKicker}>WHAT IS NINJA POTATO?</p>
          <div className={styles.whatIntro}>
            <h2 className={styles.introHeading}>A street-food brand built around the joy of finding it.</h2>
            <p className={styles.introCopy}>
              NINJA POTATO is not just fries from a truck. It is a Tokyo souvenir moment you can eat: visible,
              playful, and easy to recommend to the next traveler you meet.
            </p>
          </div>
          <div className={styles.whatGrid}>
            {whatCards.map((card) => (
              <div className={styles.whatCard} key={card.title}>
                <h3>{card.title}</h3>
                <p>{card.description}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      <section className={styles.worksSection} id="menu">
        <Reveal className={styles.sectionIntro}>
          <p className={styles.sectionKicker}>MENU</p>
          <div className={styles.headingLine} />
          <div className={styles.headingRow}>
            <div>
              <h2 className={styles.sectionHeading}>CRISPY</h2>
              <h2 className={styles.sectionHeading}>LOADOUT</h2>
            </div>
            <a className={styles.ghostButton} href="#find-us">
              Catch today&apos;s route
            </a>
          </div>
        </Reveal>

        <div className={styles.worksList}>
          {menuItems.map((item, index) => (
            <Reveal amount={0.18} className={styles.workReveal} delay={index * 0.06} key={item.id}>
              <motion.article
                className={`${styles.workCard} ${index % 2 === 1 ? styles.workCardReverse : ""}`}
                transition={{ duration: 0.35, ease: "easeOut" }}
                whileHover={{ y: -8 }}
              >
                <div className={styles.workCopy}>
                  <div className={styles.workMeta}>
                    <span>{item.japanese}</span>
                    <span>{item.meta}</span>
                    <span>{item.price}</span>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
                <div className={styles.workVisual}>
                  <img alt={item.title} className={styles.workPrimaryImage} loading="lazy" src={item.primaryImage} />
                  <img
                    alt={`${item.title} detail`}
                    className={styles.workSecondaryImage}
                    loading="lazy"
                    src={item.secondaryImage}
                  />
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className={styles.processSection} id="find-us" ref={routeRef}>
        <motion.div
          className={styles.processBackdropTitle}
          style={{ filter: routeHeadingBlur, opacity: routeHeadingOpacity }}
        >
          FIND US TODAY
        </motion.div>

        <div className={styles.processInner}>
          {routeStops.map((stop, index) => (
            <Reveal amount={0.2} className={styles.processItem} delay={index * 0.08} key={stop.area}>
              <div className={styles.processIndex}>{stop.time}</div>
              <div className={styles.processContent}>
                <div className={styles.processTitleGroup}>
                  <p className={styles.processJapanese}>本日のルート</p>
                  <h3>{stop.area}</h3>
                  <p className={styles.findMeta}>{stop.note}</p>
                </div>
                <p className={styles.processDescription}>{stop.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className={styles.servicesSection} id="why">
        <Reveal className={styles.sectionIntro}>
          <p className={styles.sectionKicker}>WHY PEOPLE LOVE IT</p>
          <div className={styles.headingRow}>
            <div>
              <h2 className={styles.sectionHeading}>WHY IT</h2>
              <h2 className={styles.sectionHeading}>WORKS</h2>
            </div>
          </div>
        </Reveal>

        <div className={styles.servicesPanel}>
          <div className={styles.servicesList}>
            {reasons.map((reason, index) => (
              <button
                className={`${styles.serviceButton} ${index === activeReason ? styles.serviceButtonActive : ""}`}
                key={reason.title}
                onFocus={() => setActiveReason(index)}
                onMouseEnter={() => setActiveReason(index)}
                type="button"
              >
                <span className={styles.serviceNumber}>{reason.number}</span>
                <span className={styles.serviceBody}>
                  <strong>{reason.title}</strong>
                  <span>{reason.description}</span>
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
                key={activeReasonData.title}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                <img alt={activeReasonData.title} loading="lazy" src={activeReasonData.image} />
                <div className={styles.servicePreviewCopy}>
                  <p className={styles.previewEyebrow}>Why travelers talk about it</p>
                  <h3>{activeReasonData.title}</h3>
                  <p>{activeReasonData.detail}</p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      <section className={styles.reviewsSection} id="gallery">
        <Reveal className={styles.sectionIntro}>
          <p className={styles.sectionKicker}>GALLERY / INSTAGRAM</p>
          <h2 className={styles.sectionHeading}>STREET PROOF</h2>
        </Reveal>

        <div className={styles.reviewGrid}>
          <Reveal className={`${styles.reviewCard} ${styles.reviewStatCard}`} amount={0.22}>
            <p className={styles.reviewScore}>@</p>
            <p className={styles.reviewScale}>ninjapotato.jp</p>
            <p className={styles.reviewStatCopy}>
              Follow the route, save the drop, and tag the fries you found before your train leaves.
            </p>
            <p className={styles.reviewStatNumber}>#FindTheStar</p>
            <p className={styles.reviewStatLabel}>#TokyoSnackQuest</p>
          </Reveal>

          {galleryItems.map((item, index) => (
            <Reveal className={`${styles.reviewCard} ${styles.galleryCard}`} delay={index * 0.04} key={item.title}>
              <img alt={item.title} className={styles.galleryImage} loading="lazy" src={item.image} />
              <div className={styles.galleryCopy}>
                <strong>{item.title}</strong>
                <span>{item.caption}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className={styles.faqSection} id="faq">
        <Reveal className={styles.sectionIntro}>
          <p className={styles.sectionKicker}>FAQ</p>
          <div>
            <h2 className={styles.sectionHeading}>ASK THE</h2>
            <h2 className={styles.sectionHeading}>NINJA</h2>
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
        <div className={styles.ctaPanel}>
          <div className={styles.ctaCopy}>
            <p className={styles.ctaEyebrow}>EVENT BOOKING / FINAL CTA</p>
            <h2>Bring the truck to your next crowd magnet.</h2>
            <p>
              NINJA POTATO can pop up at festivals, hotel activations, tourism campaigns, and launch events that
              need something easy to notice and easy to remember.
            </p>
          </div>
          <div className={styles.ctaActions}>
            <a className={styles.primaryButton} href="mailto:hello@ninjapotato.jp">
              Book the truck
            </a>
            <a className={styles.secondaryButton} href="#find-us">
              Check today&apos;s route
            </a>
            <div className={styles.ctaTags}>
              <span>Night markets</span>
              <span>Hotel activations</span>
              <span>Tourism events</span>
              <span>Brand launches</span>
            </div>
          </div>
        </div>

        <div className={styles.footerInner}>
          <div className={styles.footerBrand}>
            <p>NINJA POTATO</p>
            <span>midnight ninja + golden potato</span>
          </div>

          <div className={styles.footerLinks}>
            <div>
              <a href="#hero">Hero</a>
              <a href="#what-is">What is NINJA POTATO?</a>
              <a href="#menu">Menu</a>
              <a href="#find-us">Find us today</a>
            </div>
            <div>
              <a href="#why">Why people love it</a>
              <a href="#gallery">Gallery / Instagram</a>
              <a href="#faq">FAQ</a>
              <a href="mailto:hello@ninjapotato.jp">Event booking</a>
            </div>
            <div>
              <a href="https://instagram.com" rel="noreferrer" target="_blank">
                Instagram
              </a>
              <a href="https://maps.google.com" rel="noreferrer" target="_blank">
                Maps
              </a>
              <a href="mailto:hello@ninjapotato.jp">hello@ninjapotato.jp</a>
              <a href="#hero">Back to top</a>
            </div>
          </div>
        </div>

        <div className={styles.footerRules}>
          <div />
          <div />
          <div />
        </div>

        <div className={styles.footerMeta}>
          <p>Designed as a discoverable snack brand for visitors exploring Japan.</p>
          <p>© 2026 NINJA POTATO. All rights reserved.</p>
        </div>
      </footer>
    </main>
  );
}
