"use client";

import { useEffect, useState, useCallback } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Home,
  Waves,
  Landmark,
  TreePine,
  Palette,
  Compass,
  Music,
  MapPin,
  Calendar,
  ArrowRight,
  Sun,
  Umbrella,
  Camera,
  Fish,
  Church,
  Mountain,
  Bird,
  UtensilsCrossed,
  PartyPopper,
  ShoppingBag,
  Mic2,
} from "lucide-react";
import ScrollExpandMedia from "@/components/ui/scroll-expansion-hero";
import { AnimeNavBar } from "@/components/ui/anime-navbar";

/* ═══════════════════════════════════════════════════
   NAV ITEMS
   ═══════════════════════════════════════════════════ */

const navItems = [
  { name: "Home", url: "#home", icon: Home },
  { name: "Beaches", url: "#beaches", icon: Waves },
  { name: "Heritage", url: "#heritage", icon: Landmark },
  { name: "Nature", url: "#nature", icon: TreePine },
  { name: "Culture", url: "#culture", icon: Palette },
  { name: "Nightlife", url: "#nightlife", icon: Music },
];

/* ═══════════════════════════════════════════════════
   SECTION DATA (sourced from goa.md)
   ═══════════════════════════════════════════════════ */

const beaches = [
  {
    name: "Calangute Beach",
    description:
      "One of Goa's most famous beaches, Calangute offers a lively scene filled with shacks, water sports, and vibrant nightlife. Perfect for both thrill-seekers and relaxation enthusiasts.",
    icon: Sun,
    image:
      "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=600&h=400&fit=crop",
  },
  {
    name: "Baga Beach",
    description:
      "Known for its golden sands and safe swimming areas, Baga Beach is one of Goa's most popular tourist spots with epic nightlife and vibrant atmosphere.",
    icon: Umbrella,
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&h=400&fit=crop",
  },
  {
    name: "Anjuna Beach",
    description:
      "Stunning sunset views overlooking crystal-clear waters. Known for wild nightlife with parties and famous Wednesday flea markets.",
    icon: Camera,
    image:
      "https://images.unsplash.com/photo-1468413253725-0d5181091126?w=600&h=400&fit=crop",
  },
  {
    name: "Palolem Beach",
    description:
      "A favourite among visitors to southern Goa. Popular with kayakers, its greatest draw is the dolphin-spotting opportunities along the crescent-shaped shore.",
    icon: Fish,
    image:
      "https://images.unsplash.com/photo-1519046904884-53103b34b206?w=600&h=400&fit=crop",
  },
];

const heritage = [
  {
    name: "Basilica of Bom Jesus",
    description:
      "A UNESCO World Heritage Site from the 17th century — a masterpiece of Catholic architecture in Old Goa.",
    icon: Church,
    image:
      "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=600&h=400&fit=crop",
  },
  {
    name: "Fort Aguada",
    description:
      "Over 400 years old with panoramic views of Sinquerim Beach and the Arabian Sea. Features Asia's oldest lighthouse.",
    icon: Landmark,
    image:
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&h=400&fit=crop",
  },
  {
    name: "Se Cathedral",
    description:
      "Part of the UNESCO World Heritage cluster in Old Goa. Its Tuscan and Corinthian architecture gives it a distinct, unforgettable look.",
    icon: Church,
    image:
      "https://images.unsplash.com/photo-1548013146-72479768bada?w=600&h=400&fit=crop",
  },
  {
    name: "Chapora Fort",
    description:
      "Overlooking the Chapora River, this 17th-century fort offers panoramic views of coastline and surrounding landscape. Visit at sunset for golden light.",
    icon: MapPin,
    image:
      "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=600&h=400&fit=crop",
  },
];

const nature = [
  {
    name: "Dudhsagar Waterfalls",
    description:
      'Known as the "Sea of Milk," Dudhsagar is a four-tiered waterfall standing over 1,000 feet tall. July to October is peak season.',
    icon: Mountain,
    image:
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop",
  },
  {
    name: "Bondla Wildlife Sanctuary",
    description:
      "Home to bears, leopards, crocodiles, tigers, and more. Goa's only zoo and a key player in eco-tourism.",
    icon: TreePine,
    image:
      "https://images.unsplash.com/photo-1444464666168-49d633b86797?w=600&h=400&fit=crop",
  },
  {
    name: "Salim Ali Bird Sanctuary",
    description:
      "440-acre sanctuary on the Island of Chorao with some of the best birdwatching in Goa overlooking the Mandovi River.",
    icon: Bird,
    image:
      "https://images.unsplash.com/photo-1452570053594-1b985d6ea890?w=600&h=400&fit=crop",
  },
];

const culture = [
  {
    name: "Goa State Museum",
    description:
      "Over 8,000 artefacts covering ancient history to geology. From stunning sculptures to deep cultural insights at Adil Shah Palace.",
    icon: Palette,
    image:
      "https://images.unsplash.com/photo-1566127444979-b3d2b654e3d7?w=600&h=400&fit=crop",
  },
  {
    name: "Spice Plantations",
    description:
      "Walking tours, sights of rare species, delicious foods, and cultural teachings. Several locations throughout Goa.",
    icon: UtensilsCrossed,
    image:
      "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=600&h=400&fit=crop",
  },
  {
    name: "Local Festivals",
    description:
      "Grape Escapade, Ganesh Chaturthi, Sao Joao Festival, Bonderam, and more. The festival calendar stays full year-round.",
    icon: PartyPopper,
    image:
      "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=600&h=400&fit=crop",
  },
];

const nightlife = [
  {
    name: "Clubs & Beach Shacks",
    description:
      "Curlies Beach Shack in Anjuna, Thalassa in Vagator, and Britto's in Baga. Goa's beaches come alive after dark.",
    icon: Music,
    image:
      "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=600&h=400&fit=crop",
  },
  {
    name: "Night Markets",
    description:
      "Arpora Saturday Night Bazaar, Baga Night Market, and Mackie's Night Bazaar. Ideal for late shopping and food experiences.",
    icon: ShoppingBag,
    image:
      "https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=600&h=400&fit=crop",
  },
  {
    name: "Live Music Venues",
    description:
      "Guru Bar, Grubsoul, Cohiba Bar & Kitchen, Harmonic, and House of Chapora. Live performances by local artists nightly.",
    icon: Mic2,
    image:
      "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600&h=400&fit=crop",
  },
];

/* ═══════════════════════════════════════════════════
   ANIMATION VARIANTS
   ═══════════════════════════════════════════════════ */

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
};

/* ═══════════════════════════════════════════════════
   REUSABLE COMPONENTS
   ═══════════════════════════════════════════════════ */

function SectionHeader({
  title,
  subtitle,
  accent,
}: {
  title: string;
  subtitle: string;
  accent?: string;
}) {
  return (
    <motion.div
      className="text-center mb-16"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      {accent && (
        <span className="inline-block text-sm font-mono font-bold tracking-[0.2em] uppercase text-secondary mb-4">
          {accent}
        </span>
      )}
      <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4 tracking-tight">
        {title}
      </h2>
      <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
        {subtitle}
      </p>
    </motion.div>
  );
}

function PlaceCard({
  name,
  description,
  icon: Icon,
  image,
  index,
}: {
  name: string;
  description: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
  image: string;
  index: number;
}) {
  return (
    <motion.div
      className="group relative overflow-hidden rounded-2xl bg-card border border-border/50 hover:border-primary/30 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/5"
      custom={index}
      variants={fadeInUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
    >
      {/* Image */}
      <div className="relative h-56 overflow-hidden">
        <Image
          src={image}
          alt={name}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
        <div className="absolute top-4 left-4 p-2 rounded-xl bg-background/80 backdrop-blur-sm border border-border/50">
          <Icon size={20} className="text-primary" />
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors duration-300">
          {name}
        </h3>
        <p className="text-muted-foreground text-sm leading-relaxed line-clamp-3">
          {description}
        </p>
      </div>

      {/* Hover accent line */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-secondary to-accent scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
    </motion.div>
  );
}

/* ═══════════════════════════════════════════════════
   MAIN PAGE
   ═══════════════════════════════════════════════════ */

export default function HomePage() {
  const [heroExpanded, setHeroExpanded] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Release hero scroll-lock then scroll to target section
  const handleNavNavigate = useCallback(
    (item: { name: string; url: string }) => {
      if (item.name === "Home") {
        setHeroExpanded(false);
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      setHeroExpanded(true);
      // Wait one frame for forceExpanded to propagate, then scroll
      requestAnimationFrame(() => {
        setTimeout(() => {
          const target = document.querySelector(item.url);
          if (target) target.scrollIntoView({ behavior: "smooth" });
          // Reset flag so normal scroll behaviour resumes when user
          // scrolls back to the hero — without this, forceExpanded
          // stays true and fights the wheel handler.
          setTimeout(() => setHeroExpanded(false), 300);
        }, 80);
      });
    },
    [],
  );

  return (
    <main className="min-h-screen bg-background" id="home">
      {/* ── Floating Navbar ── */}
      <AnimeNavBar
        items={navItems}
        defaultActive="Home"
        onNavigate={handleNavNavigate}
      />

      {/* ── Hero: Scroll Expansion ── */}
      <ScrollExpandMedia
        mediaType="image"
        mediaSrc="https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?q=80&w=1280&auto=format&fit=crop"
        bgImageSrc="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1920&auto=format&fit=crop"
        title="Discover Goa"
        date="India's Tropical Paradise"
        forceExpanded={heroExpanded}
        scrollToExpand="Scroll to Explore"
        textBlend
      >
        {/* Hero intro content revealed after expansion */}
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-xl md:text-2xl text-foreground/80 leading-relaxed mb-8">
            With its vibrant blend of golden beaches, rich history and lively
            culture, Goa has long captivated the hearts of travellers worldwide.
            Whether you&apos;re seeking adventure, relaxation, or cultural
            immersion, Goa offers an unforgettable escape.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#beaches"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-primary text-primary-foreground font-semibold hover:opacity-90 transition-opacity"
            >
              Explore Beaches <ArrowRight size={18} />
            </a>
            <a
              href="#heritage"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full border-2 border-foreground/20 text-foreground font-semibold hover:bg-foreground/5 transition-colors"
            >
              View Heritage <Landmark size={18} />
            </a>
          </div>
        </div>
      </ScrollExpandMedia>

      {/* ── Beaches Section ── */}
      <section id="beaches" className="py-24 md:py-32 px-6 md:px-12 lg:px-20">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            accent="Sun & Sand"
            title="Beaches in Goa"
            subtitle="From lively party shores to serene crescent bays, Goa's coastline offers a beach for every mood."
          />
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
          >
            {beaches.map((beach, i) => (
              <PlaceCard key={beach.name} {...beach} index={i} />
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Heritage Section ── */}
      <section
        id="heritage"
        className="py-24 md:py-32 px-6 md:px-12 lg:px-20 bg-muted/30"
      >
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            accent="Centuries of History"
            title="Historical Sites"
            subtitle="UNESCO heritage, 400-year-old forts, and Portuguese cathedrals that tell the story of Goa."
          />
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
          >
            {heritage.map((site, i) => (
              <PlaceCard key={site.name} {...site} index={i} />
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Nature Section ── */}
      <section id="nature" className="py-24 md:py-32 px-6 md:px-12 lg:px-20">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            accent="Wild & Beautiful"
            title="Nature Spots"
            subtitle="Thousand-foot waterfalls, wildlife sanctuaries, and bird-watching havens await."
          />
          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
          >
            {nature.map((spot, i) => (
              <PlaceCard key={spot.name} {...spot} index={i} />
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Culture Section ── */}
      <section
        id="culture"
        className="py-24 md:py-32 px-6 md:px-12 lg:px-20 bg-muted/30"
      >
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            accent="Living Traditions"
            title="Cultural Experiences"
            subtitle="Museums, spice plantations, and vibrant festivals that bring Goan heritage to life."
          />
          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
          >
            {culture.map((exp, i) => (
              <PlaceCard key={exp.name} {...exp} index={i} />
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Adventure Section ── */}
      <section className="py-24 md:py-32 px-6 md:px-12 lg:px-20">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            accent="Thrill Seekers"
            title="Adventure Activities"
            subtitle="Scuba diving, paragliding, and trekking trails for every fitness level."
          />
          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
          >
            <PlaceCard
              name="Scuba Diving & Snorkelling"
              description="Sail Rock, Uma Guma Reef, and Lobster Avenue — crystal-clear waters and magical marine life await."
              icon={Compass}
              image="https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=600&h=400&fit=crop"
              index={0}
            />
            <PlaceCard
              name="Paragliding"
              description="Soar over northern Goa from Querim and Paliem. Operators cater to novices and experienced gliders alike."
              icon={Compass}
              image="https://images.unsplash.com/photo-1503256207526-0d5d80fa2f47?w=600&h=400&fit=crop"
              index={1}
            />
            <PlaceCard
              name="Trekking Trails"
              description="Chapora Fort Trail, Arambol Beach Mountain, Kalacha Beach Trail, and Butterfly Beach Hike."
              icon={Mountain}
              image="https://images.unsplash.com/photo-1551632811-561732d1e306?w=600&h=400&fit=crop"
              index={2}
            />
          </motion.div>
        </div>
      </section>

      {/* ── Nightlife Section ── */}
      <section
        id="nightlife"
        className="py-24 md:py-32 px-6 md:px-12 lg:px-20 bg-muted/30"
      >
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            accent="After Dark"
            title="Nightlife"
            subtitle="Beach shacks, night markets, and live music venues — Goa never sleeps."
          />
          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
          >
            {nightlife.map((spot, i) => (
              <PlaceCard key={spot.name} {...spot} index={i} />
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Plan Your Visit CTA ── */}
      <section className="py-24 md:py-32 px-6 md:px-12 lg:px-20">
        <motion.div
          className="max-w-4xl mx-auto text-center"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full bg-accent/10 text-accent text-sm font-mono font-bold tracking-wider uppercase">
            <Calendar size={16} />
            Plan Your Visit
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 tracking-tight">
            Ready for Paradise?
          </h2>
          <p className="text-muted-foreground text-lg md:text-xl leading-relaxed mb-10 max-w-2xl mx-auto">
            While Goa can be enjoyed throughout the year, many visitors prefer
            the pleasant weather from{" "}
            <strong className="text-foreground">December to March</strong>.
            Whether you&apos;re drawn to the beaches, the history, or the
            nightlife, Goa has something unforgettable waiting for you.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#home"
              className="inline-flex items-center gap-2 px-10 py-5 rounded-full bg-primary text-primary-foreground font-bold text-lg hover:opacity-90 transition-opacity"
            >
              Start Exploring <ArrowRight size={20} />
            </a>
          </div>
        </motion.div>
      </section>

      {/* ── Footer ── */}
      <footer className="border-t border-border/50 py-12 px-6 md:px-12 lg:px-20">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <span className="text-2xl font-bold tracking-widest text-primary">
              GOA
            </span>
            <p className="text-muted-foreground text-sm mt-1">
              India&apos;s Tropical Paradise
            </p>
          </div>
          <nav className="flex gap-8 text-sm text-muted-foreground">
            <a href="#beaches" className="hover:text-foreground transition-colors">
              Beaches
            </a>
            <a href="#heritage" className="hover:text-foreground transition-colors">
              Heritage
            </a>
            <a href="#nature" className="hover:text-foreground transition-colors">
              Nature
            </a>
            <a href="#culture" className="hover:text-foreground transition-colors">
              Culture
            </a>
            <a href="#nightlife" className="hover:text-foreground transition-colors">
              Nightlife
            </a>
          </nav>
          <p className="text-xs text-muted-foreground/60 font-mono">
            &copy; 2026 Discover Goa
          </p>
        </div>
      </footer>
    </main>
  );
}
