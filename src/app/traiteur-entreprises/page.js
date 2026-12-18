import Link from "next/link";
import Image from "next/image";
import Reveal from "@/components/Reveal";
import ArticleCard from "@/components/ArticleCard";
import { business, siteUrl } from "@/data/site";
import { getPublishedArticles } from "@/data/blog";

// Régénérée toutes les heures : les derniers articles entreprises y apparaissent le jour de leur sortie.
export const revalidate = 3600;

export const metadata = {
  title: "Traiteur fromager pour entreprises en Île-de-France",
  description:
    "Buffets, pièces montées et plateaux XXL de fromages pour vos séminaires, vœux et soirées clients. Livraison dans toute l'Île-de-France sur devis, facture.",
  alternates: {
    canonical: "/traiteur-entreprises",
  },
  openGraph: {
    url: "/traiteur-entreprises",
    images: [{ url: "/images/evenements/piece-montee-03.jpg", alt: "Pièce montée de fromages L'Héritage pour un événement d'entreprise" }],
  },
};

const reasons = [
  {
    title: "Des fromages à point",
    description:
      "Nos fromagers choisissent et coupent chaque pièce le jour J, à partir de fromages sortis de cave au bon stade d'affinage.",
  },
  {
    title: "Toute l'Île-de-France",
    description:
      "Nous livrons vos événements d'entreprise dans toute l'Île-de-France, sur devis, en semaine comme le samedi. Caisses isothermes et packs réfrigérants.",
  },
  {
    title: "Une facture à chaque commande",
    description:
      "Devis gratuit envoyé sous 48 h, facture établie pour chaque commande : simple à faire valider par vos achats, votre CSE ou votre comptabilité.",
  },
  {
    title: "Une sélection adaptée",
    description:
      "Allergies, lait cru, invités qui évitent certains fromages : signalez-les lors de la demande, nous construisons la sélection en conséquence.",
  },
];

const formats = [
  {
    name: "Le buffet de fromages",
    persons: "30 à 300 convives",
    description:
      "Pièces entières pour le visuel, fromages pré-coupés pour un service fluide. Pains, beurre de baratte, accompagnements, couteaux et étiquettes fournis.",
    use: "Cocktails, vœux, soirées clients, conventions",
  },
  {
    name: "La pièce montée",
    persons: "20 à 100 convives",
    description:
      "Une tour de 3 à 5 étages et 12 à 20 fromages, habillée de fruits et d'eucalyptus. Installée sur place, présentoir en bois prêté et repris après l'événement.",
    use: "Inaugurations, anniversaires d'entreprise, lancements",
  },
  {
    name: "Les plateaux XXL",
    persons: "10, 20 ou 40 personnes",
    description:
      "De grands plateaux livrés prêts à servir, avec accompagnements sucrés et salés. Retrait en boutique à Pontault-Combault ou livraison.",
    use: "Afterworks, pots de départ, réunions, comités",
  },
];

const occasions = [
  "Séminaires et conventions",
  "Cérémonie des vœux",
  "Afterworks et team building",
  "Pots de départ et de bienvenue",
  "Inaugurations et portes ouvertes",
  "Soirées clients et partenaires",
  "Événements de CSE",
  "Fêtes de fin d'année",
];

const zones = [
  "Paris",
  "Seine-et-Marne (77)",
  "Val-de-Marne (94)",
  "Seine-Saint-Denis (93)",
  "Hauts-de-Seine (92)",
  "Essonne (91)",
  "Yvelines (78)",
  "Val-d'Oise (95)",
];

const steps = [
  {
    number: "01",
    title: "Votre demande",
    description: "Date, adresse, effectif, format souhaité et budget : par téléphone, en boutique ou via le formulaire.",
  },
  {
    number: "02",
    title: "Le devis sous 48 h",
    description: "Une proposition de fromages et un devis gratuit. Le devis doit être signé au moins 15 jours avant l'événement.",
  },
  {
    number: "03",
    title: "Le montage",
    description: "Le jour J, nos fromagers coupent et dressent en boutique, à partir de fromages sortis de cave à point.",
  },
  {
    number: "04",
    title: "La livraison",
    description: "Livraison en caisses isothermes et installation à l'heure convenue, dans vos locaux ou sur le lieu de l'événement.",
  },
];

const faq = [
  {
    q: "Quel délai pour un événement d'entreprise ?",
    a: "Le devis doit être signé au moins 15 jours avant l'événement, le temps de réserver les pièces entières et de les sortir de cave à point. Pour un simple plateau, 48 h suffisent.",
  },
  {
    q: "Livrez-vous partout en Île-de-France ?",
    a: "Oui. Pour les entreprises, nous livrons dans toute l'Île-de-France, sur devis, y compris le samedi. Les conditions de livraison sont précisées dans le devis.",
  },
  {
    q: "Combien coûte un buffet de fromages pour une entreprise ?",
    a: "Comptez un ordre de grandeur de 9 à 15 € par personne selon la sélection et le format. Chaque projet fait l'objet d'un devis gratuit, envoyé sous 48 h.",
  },
  {
    q: "Quelle quantité de fromage prévoir par personne ?",
    a: "50 à 60 g par personne en apéritif ou afterwork, 80 à 100 g si le fromage est un pilier du buffet, 150 à 200 g s'il remplace le repas.",
  },
  {
    q: "Établissez-vous une facture ?",
    a: "Oui, une facture est établie pour chaque commande, au nom de votre entreprise ou de votre CSE.",
  },
  {
    q: "Pouvez-vous fournir du personnel de service ?",
    a: "C'est possible pour les grands événements. Évoquez-le lors de votre demande de devis.",
  },
];

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${siteUrl}/traiteur-entreprises#service`,
  name: "Traiteur fromager pour entreprises",
  serviceType: "Traiteur fromager pour événements d'entreprise",
  description: metadata.description,
  url: `${siteUrl}/traiteur-entreprises`,
  image: `${siteUrl}/images/evenements/piece-montee-03.jpg`,
  provider: { "@id": `${siteUrl}/#fromagerie` },
  audience: { "@type": "BusinessAudience", name: "Entreprises, CSE, collectivités et associations" },
  areaServed: { "@type": "AdministrativeArea", name: "Île-de-France" },
  offers: {
    "@type": "Offer",
    priceCurrency: "EUR",
    price: "9",
    priceSpecification: { "@type": "UnitPriceSpecification", price: "9", priceCurrency: "EUR", unitText: "par personne, à partir de" },
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Accueil", item: siteUrl },
    { "@type": "ListItem", position: 2, name: "Traiteur pour entreprises" },
  ],
};

export default function TraiteurEntreprises() {
  const articles = getPublishedArticles()
    .filter((a) => a.category === "Entreprises & traiteur")
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 3);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />

      {/* Hero */}
      <section className="relative bg-primary text-cream overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary to-primary-light opacity-80" />
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-accent/20 to-transparent" />

        <div className="relative mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
          <div className="flex flex-col gap-12 lg:flex-row lg:items-center lg:gap-16">
            <div className="max-w-2xl lg:flex-1">
              <p className="text-[0.65rem] font-light tracking-[0.4em] uppercase text-accent/70 animate-fade-up">
                Entreprises, CSE & collectivités
              </p>
              <h1 className="mt-4 font-serif text-4xl font-light tracking-[0.03em] text-cream sm:text-5xl lg:text-6xl animate-fade-up delay-100">
                Traiteur fromager pour entreprises en Île-de-France
              </h1>
              <div className="animate-reveal-line delay-200 mt-1 gold-separator" />
              <p className="animate-fade-up delay-300 mt-8 text-base font-light leading-8 text-cream/60 max-w-xl">
                Buffets, pièces montées et plateaux XXL de fromages affinés pour
                vos séminaires, vœux, afterworks et soirées clients. Dressés le
                jour même par nos fromagers à Pontault-Combault, livrés dans
                toute l&apos;Île-de-France sur devis.
              </p>
              <div className="animate-fade-up delay-400 mt-10 flex flex-wrap gap-4 sm:gap-6">
                <Link href="/contact" className="btn-luxury btn-luxury-filled">
                  Demander un devis
                </Link>
                <a href={`tel:${business.telephone}`} className="btn-luxury btn-luxury-outline">
                  {business.telephoneDisplay}
                </a>
              </div>
            </div>

            <div className="animate-fade-up delay-500 lg:flex-1">
              <div className="relative mx-auto max-w-md aspect-[3/4] overflow-hidden">
                <Image
                  src="/images/evenements/piece-montee-03.jpg"
                  alt="Pièce montée de fromages à quatre étages sur un plateau garni d'eucalyptus"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pourquoi nous */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
        <div className="text-center">
          <Reveal>
            <p className="text-[0.65rem] font-light tracking-[0.4em] uppercase text-accent">Pourquoi un fromager</p>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="mt-4 font-serif text-4xl font-light tracking-[0.02em] text-primary lg:text-5xl">
              Le fromage d&apos;une fromagerie, pas d&apos;un catalogue
            </h2>
          </Reveal>
          <Reveal variant="line" delay={200} className="mx-auto mt-6 gold-separator" style={{ margin: "1.5rem auto" }} />
        </div>
        <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((r, i) => (
            <Reveal key={r.title} delay={i * 120}>
              <div className="luxury-card p-8 h-full">
                <h3 className="font-serif text-xl font-light text-primary">{r.title}</h3>
                <div className="mt-4 w-8 h-px bg-accent/30" />
                <p className="mt-4 text-sm font-light leading-7 text-foreground/60">{r.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Formats */}
      <section className="relative bg-cream">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
          <div className="text-center">
            <Reveal>
              <p className="text-[0.65rem] font-light tracking-[0.4em] uppercase text-accent">Nos formats</p>
            </Reveal>
            <Reveal delay={100}>
              <h2 className="mt-4 font-serif text-4xl font-light tracking-[0.02em] text-primary lg:text-5xl">
                De la réunion d&apos;équipe à la convention
              </h2>
            </Reveal>
            <Reveal variant="line" delay={200} className="mx-auto mt-6 gold-separator" style={{ margin: "1.5rem auto" }} />
          </div>
          <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-3">
            {formats.map((f, i) => (
              <Reveal key={f.name} delay={i * 150} className="h-full">
                <div className="luxury-card bg-white p-10 h-full flex flex-col">
                  <p className="text-[0.6rem] font-light tracking-[0.3em] uppercase text-accent/60">{f.persons}</p>
                  <h3 className="mt-3 font-serif text-2xl font-light text-primary">{f.name}</h3>
                  <div className="mt-4 w-8 h-px bg-accent/30" />
                  <p className="mt-4 text-sm font-light leading-7 text-foreground/60 flex-grow">{f.description}</p>
                  <p className="mt-6 text-sm font-light italic text-foreground/50">Idéal pour : {f.use}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={100}>
            <p className="mt-10 text-center text-sm font-light text-foreground/60">
              À titre indicatif : <strong className="font-medium">9 à 15 € par personne</strong> selon la sélection et le format.
              Photos et détails des formats sur la page{" "}
              <Link href="/evenements" className="text-accent underline decoration-accent/40 underline-offset-4">
                événements
              </Link>
              .
            </p>
          </Reveal>
        </div>
      </section>

      {/* Occasions & zones */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-2">
          <div>
            <Reveal>
              <h2 className="font-serif text-3xl font-light tracking-[0.02em] text-primary lg:text-4xl">
                Pour quels événements ?
              </h2>
            </Reveal>
            <Reveal variant="line" delay={100} className="mt-6 gold-separator" />
            <ul className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 text-sm font-light text-foreground/70">
              {occasions.map((o) => (
                <li key={o} className="flex items-start gap-3">
                  <span aria-hidden="true" className="shrink-0 text-accent">-</span>
                  {o}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <Reveal>
              <h2 className="font-serif text-3xl font-light tracking-[0.02em] text-primary lg:text-4xl">
                Où livrons-nous ?
              </h2>
            </Reveal>
            <Reveal variant="line" delay={100} className="mt-6 gold-separator" />
            <p className="mt-8 text-sm font-light leading-7 text-foreground/70">
              Depuis notre boutique de Pontault-Combault, nous livrons les
              entreprises dans toute l&apos;Île-de-France, sur devis, en semaine
              comme le samedi :
            </p>
            <ul className="mt-6 grid grid-cols-2 gap-3 text-sm font-light text-foreground/70">
              {zones.map((z) => (
                <li key={z} className="flex items-start gap-3">
                  <span aria-hidden="true" className="shrink-0 text-accent">-</span>
                  {z}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Comment ça marche */}
      <section className="relative bg-primary text-cream">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
          <div className="text-center">
            <Reveal>
              <h2 className="font-serif text-4xl font-light tracking-[0.02em] text-cream lg:text-5xl">Comment ça marche</h2>
            </Reveal>
            <Reveal variant="line" delay={100} className="mx-auto mt-6 gold-separator" style={{ margin: "1.5rem auto" }} />
          </div>
          <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <Reveal key={s.number} delay={i * 120}>
                <div>
                  <span className="font-serif text-5xl font-light text-accent/30">{s.number}</span>
                  <h3 className="mt-2 font-serif text-lg font-light text-white">{s.title}</h3>
                  <p className="mt-4 text-sm font-light leading-7 text-cream/60">{s.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-3xl px-6 py-20 lg:px-8 lg:py-28">
        <Reveal>
          <h2 className="font-serif text-4xl font-light tracking-[0.02em] text-primary lg:text-5xl">Questions des entreprises</h2>
        </Reveal>
        <Reveal variant="line" delay={100} className="gold-separator" />
        <div className="mt-10 divide-y divide-gold-line border-y border-gold-line">
          {faq.map((item) => (
            <details key={item.q} className="group py-5">
              <summary className="flex cursor-pointer items-center justify-between gap-4 font-serif text-lg font-light text-primary list-none">
                {item.q}
                <span className="text-accent transition-transform duration-300 group-open:rotate-45">+</span>
              </summary>
              <p className="mt-4 text-base font-light leading-8 text-foreground/70">{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Derniers articles */}
      {articles.length > 0 && (
        <section className="relative bg-cream">
          <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
            <Reveal>
              <h2 className="text-center font-serif text-4xl font-light tracking-[0.02em] text-primary lg:text-5xl">
                Nos conseils pour vos événements
              </h2>
            </Reveal>
            <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {articles.map((a) => (
                <ArticleCard key={a.slug} article={a} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="font-serif text-4xl font-light tracking-[0.02em] text-primary lg:text-5xl">Un devis sous 48 h</h2>
          <Reveal variant="line" delay={100} className="mx-auto mt-6 gold-separator" style={{ margin: "1.5rem auto" }} />
          <p className="mt-8 text-base font-light leading-8 text-foreground/60">
            Indiquez-nous la date, l&apos;adresse, l&apos;effectif, le format
            et votre budget. Nous revenons vers vous avec une sélection de
            fromages et un devis gratuit.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4 sm:gap-6">
            <Link href="/contact" className="btn-luxury btn-luxury-filled">Demander un devis</Link>
            <a href={`tel:${business.telephone}`} className="btn-luxury btn-luxury-outline">{business.telephoneDisplay}</a>
          </div>
        </div>
      </section>
    </>
  );
}
