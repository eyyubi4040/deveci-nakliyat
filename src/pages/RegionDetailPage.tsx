import { Link, useParams } from "react-router-dom";
import { Check, ChevronRight, Clock, MapPin, Phone, ShieldCheck, ArrowUpRight } from "lucide-react";
import { CONTACT, MEDIA, buildWhatsAppUrl } from "../data/siteData";
import {
  KIRSEHIR_DISTRICTS,
  SURROUNDING_PROVINCES,
  getRegionBySlug,
} from "../data/regionsData";
import { SeoHead } from "../components/SeoHead";
import { WhatsAppIcon } from "../components/WhatsAppIcon";
import { RegionsPage } from "./RegionsPage";

export function RegionDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const region = slug ? getRegionBySlug(slug) : undefined;

  if (!region) {
    return <RegionsPage />;
  }

  const relatedRegions =
    region.group === "kirsehir-ilce"
      ? KIRSEHIR_DISTRICTS.filter((r) => r.slug !== region.slug)
      : SURROUNDING_PROVINCES.filter((r) => r.slug !== region.slug).slice(0, 6);

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "MovingCompany",
      name: CONTACT.brandName,
      telephone: "+905415680040",
      image: MEDIA.heroWide,
      address: {
        "@type": "PostalAddress",
        streetAddress: "Bağbaşı Mah. Muharrem Ertaş Cad. TOKİ C2-5 No:6 G İç Kapı No:12",
        addressLocality: "Merkez",
        addressRegion: "Kırşehir",
        postalCode: "40100",
        addressCountry: "TR",
      },
      areaServed: [region.name, ...region.coveredAreas],
      priceRange: "₺₺",
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Ana Sayfa", item: "https://kirsehirdevecinakliyat.com/" },
        { "@type": "ListItem", position: 2, name: "Hizmet Bölgeleri", item: "https://kirsehirdevecinakliyat.com/bolgeler" },
        { "@type": "ListItem", position: 3, name: region.title },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: region.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    },
  ];

  const waMessage = `Merhaba Kırşehir Deveci Nakliyat, ${region.title} için ücretsiz fiyat teklifi almak istiyorum.`;

  return (
    <div className="bg-[#F6F7F4] pt-28 pb-20 sm:pt-36 sm:pb-28">
      <SeoHead
        title={region.metaTitle}
        description={region.metaDescription}
        keywords={region.keywords}
        path={`/bolgeler/${region.slug}`}
        image={MEDIA.heroWide}
        jsonLd={jsonLd}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav aria-label="Sayfa yolu" className="mb-6 flex flex-wrap items-center gap-1.5 text-xs font-semibold text-[#0E1612]/60">
          <Link to="/" className="hover:text-[#0E1612]">
            Ana Sayfa
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <Link to="/bolgeler" className="hover:text-[#0E1612]">
            Hizmet Bölgeleri
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-[#15803D]">{region.name}</span>
        </nav>

        {/* Hero Card */}
        <div className="overflow-hidden rounded-[2rem] bg-[#0A100D] text-white shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="flex flex-col justify-between gap-6 p-7 sm:p-10 lg:col-span-7">
              <div className="space-y-4">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1 font-mono text-[11px] font-semibold tracking-wider text-[#22C55E]">
                  <span className="h-2 w-2 rounded-full bg-[#22C55E]" />
                  {region.heroBadge}
                </span>

                <h1 className="text-3xl font-extrabold leading-[1.1] tracking-[-0.03em] text-white sm:text-5xl">
                  {region.headline}
                </h1>

                <p className="text-base leading-relaxed text-white/80">{region.intro}</p>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={buildWhatsAppUrl(waMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-13 items-center justify-center gap-2.5 rounded-2xl bg-[#16A34A] px-6 text-sm font-bold text-white shadow-lg shadow-[#16A34A]/25 transition-colors hover:bg-[#15803D]"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                  <span>{region.name} İçin Anında Fiyat Al</span>
                </a>
                <a
                  href={CONTACT.phoneTel}
                  className="inline-flex h-13 items-center justify-center gap-2 rounded-2xl bg-white px-6 text-sm font-extrabold text-[#0A100D] transition-colors hover:bg-white/90"
                >
                  <Phone className="h-4 w-4 text-[#16A34A]" />
                  <span className="font-mono">{CONTACT.phoneDisplay}</span>
                </a>
              </div>
            </div>

            <div className="relative flex flex-col justify-between bg-[#0E1612] lg:col-span-5">
              <img
                src={MEDIA.heroWide}
                alt={`${region.title} — Kırşehir Deveci Nakliyat aracı`}
                className="aspect-[16/9] w-full object-cover lg:h-full"
              />
              <div className="grid grid-cols-2 divide-x divide-white/10 border-t border-white/10 bg-[#0A100D] p-4 text-xs">
                <div className="pr-3">
                  <p className="text-white/50">Kırşehir Mesafe</p>
                  <p className="mt-0.5 font-mono text-sm font-bold text-white">
                    {region.distanceFromKirsehir}
                  </p>
                </div>
                <div className="pl-3">
                  <p className="text-white/50">Teslimat Planı</p>
                  <p className="mt-0.5 flex items-center gap-1 font-semibold text-[#22C55E]">
                    <Clock className="h-3.5 w-3.5" />
                    {region.deliveryTime}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Details & Covered Neighborhoods */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-6 rounded-3xl border border-black/10 bg-white p-6 sm:p-8 lg:col-span-7">
            <h2 className="text-2xl font-extrabold tracking-tight text-[#0E1612]">
              {region.title} Sürecimiz
            </h2>
            <p className="text-sm leading-relaxed text-[#0E1612]/75 sm:text-base">
              {region.localDetails}
            </p>

            <ul className="space-y-3 pt-2">
              {region.popularServices.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm font-semibold text-[#0E1612]"
                >
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#16A34A]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-3 rounded-2xl bg-[#F6F7F4] p-4 text-xs font-semibold text-[#0E1612]/80">
              <ShieldCheck className="h-5 w-5 shrink-0 text-[#16A34A]" />
              <span>
                Kırşehir özmal kapalı çelik kasa aracımız ({CONTACT.plate}), 3 kat patpat ambalaj ve
                marangozlu kurulum her taşımada dahildir.
              </span>
            </div>
          </div>

          <div className="space-y-5 rounded-3xl border border-black/10 bg-white p-6 sm:p-8 lg:col-span-5">
            <div className="flex items-center gap-2 text-lg font-extrabold text-[#0E1612]">
              <MapPin className="h-5 w-5 text-[#16A34A]" />
              <h2>Hizmet Verdiğimiz Noktalar</h2>
            </div>
            <p className="text-xs leading-relaxed text-[#0E1612]/65">
              {region.name} ve çevresindeki aşağıdaki tüm mahalle, belde ve ilçelere doğrudan araç
              ve mobil asansör yönlendiriyoruz:
            </p>
            <div className="flex flex-wrap gap-2">
              {region.coveredAreas.map((area) => (
                <span
                  key={area}
                  className="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-[#F6F7F4] px-3.5 py-1.5 text-xs font-semibold text-[#0E1612]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#16A34A]" />
                  {area}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Regional FAQs */}
        {region.faqs.length > 0 && (
          <section className="mt-12 rounded-3xl border border-black/10 bg-white p-6 sm:p-8">
            <h2 className="text-2xl font-extrabold tracking-tight text-[#0E1612]">
              {region.name} Nakliyat — Sık Sorulan Sorular
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
              {region.faqs.map((faq) => (
                <div key={faq.question} className="rounded-2xl bg-[#F6F7F4] p-5">
                  <h3 className="text-base font-bold text-[#0E1612]">{faq.question}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#0E1612]/75">{faq.answer}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Internal Cross-Links to Other Regions */}
        <section className="mt-12">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-xl font-extrabold text-[#0E1612]">Diğer Hizmet Bölgelerimiz</h2>
            <Link
              to="/bolgeler"
              className="text-sm font-bold text-[#15803D] hover:underline"
            >
              Tüm Bölgeler →
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {relatedRegions.map((item) => (
              <Link
                key={item.slug}
                to={`/bolgeler/${item.slug}`}
                className="group flex items-center justify-between rounded-2xl border border-black/10 bg-white px-4 py-3.5 text-sm font-bold text-[#0E1612] transition-colors hover:border-[#16A34A] hover:bg-[#0A100D] hover:text-white"
              >
                <span>{item.name}</span>
                <ArrowUpRight className="h-4 w-4 text-[#16A34A]" />
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
