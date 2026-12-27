import { Outlet } from 'react-router-dom';
import NavbarCentered from '@/components/ui/NavbarCentered';

import { StyleProvider } from '@/components/ui/StyleProvider';
import SiteBackgroundSlot from '@/components/ui/SiteBackgroundSlot';
import FooterSimpleCard from "@/components/sections/footer/FooterSimpleCard";

const MAPS_DIRECTIONS_URL =
  "https://www.google.com/maps/search/?api=1&query=%C5%9Een%20Apt%2C%20Bostanc%C4%B1%2C%20Tayyareci%20Resmi%20Sok.%20No%3A24%2C%2034744%20Kad%C4%B1k%C3%B6y%2F%C4%B0stanbul";

export default function Layout() {
  return (
    <StyleProvider buttonVariant="default" siteBackground="none" heroBackground="none">
      <SiteBackgroundSlot />
      <NavbarCentered
                logo="Lily’s Beauty Studio"
                navItems={[
                  { name: "Hizmetler", href: "#services" },
                  { name: "Cilt Tonu Testi", href: "#cilt-tonu-testi" },
                  { name: "Bakım Alanları", href: "#alanlar" },
                  { name: "İletişim", href: "#contact" },
                ]}
                ctaButton={{ text: "Online Randevu", href: "#contact" }}
              />
      <main className="flex-grow">
        <Outlet />
      </main>
      <FooterSimpleCard
                brand="Lily’s Beauty Studio"
                columns={[
                  {
                    title: "Hizmetler",
                    items: [
                      { label: "Lazer Epilasyon", href: "#services" },
                      { label: "Erkek Lazer Epilasyon", href: "#services" },
                      { label: "Bölgesel Zayıflama", href: "#services" },
                      { label: "Cilt Bakımı", href: "#services" },
                      { label: "Cilt Tonu Eşitleme", href: "#cilt-tonu-testi" },
                    ],
                  },
                  {
                    title: "Stüdyo",
                    items: [
                      { label: "Ücretsiz Cilt Tonu Testi", href: "#cilt-tonu-testi" },
                      { label: "Bakım Alanları", href: "#alanlar" },
                      { label: "Danışan Yorumları", href: "#testimonials" },
                      { label: "Sıkça Sorulan Sorular", href: "#faq" },
                    ],
                  },
                  {
                    title: "İletişim",
                    items: [
                      { label: "0530 993 44 13", href: "tel:+905309934413" },
                      { label: "lilysbeautystudio.com", href: "https://lilysbeautystudio.com" },
                      { label: "Şen Apt, Bostancı, Tayyareci Resmi Sok. No:24, 34744 Kadıköy/İstanbul", href: MAPS_DIRECTIONS_URL },
                      { label: "Pzt açılış: 10:00 · Pazar günleri kapalı" },
                      { label: "X34V+6W Kadıköy, İstanbul" },
                    ],
                  },
                ]}
                copyright="© 2026 Lily’s Beauty Studio · Bostancı, Kadıköy"
                links={[
                  { label: "Yol Tarifi", href: MAPS_DIRECTIONS_URL },
                  { label: "Randevu Al", href: "#contact" },
                ]}
              />
    </StyleProvider>
  );
}
