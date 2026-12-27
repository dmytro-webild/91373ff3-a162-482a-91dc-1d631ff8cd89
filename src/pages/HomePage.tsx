import { useState } from "react";
import {
  ShieldCheck,
  Clock,
  Award,
  Sparkles,
  Droplets,
  Star,
  MapPin,
  Phone,
  Globe,
  Navigation,
  Heart,
} from "lucide-react";
import { StyleProvider } from "@/components/ui/StyleProvider";
import SiteBackgroundSlot from "@/components/ui/SiteBackgroundSlot";
import HeroOverlayMarquee from "@/components/sections/hero/HeroOverlayMarquee";
import TeamGlassCards from "@/components/sections/team/TeamGlassCards";
import SkinToneQuiz from "@/components/sections/features/SkinToneQuiz";
import TestimonialTrustCard from "@/components/sections/testimonial/TestimonialTrustCard";
import TeamOverlayCardsGrid from "@/components/sections/team/TeamOverlayCardsGrid";
import FaqSimple from "@/components/sections/faq/FaqSimple";
import ContactSplitForm from "@/components/sections/contact/ContactSplitForm";

const MAPS_DIRECTIONS_URL =
  "https://www.google.com/maps/search/?api=1&query=%C5%9Een%20Apt%2C%20Bostanc%C4%B1%2C%20Tayyareci%20Resmi%20Sok.%20No%3A24%2C%2034744%20Kad%C4%B1k%C3%B6y%2F%C4%B0stanbul";

export default function HomePage() {
  const [quizSummary, setQuizSummary] = useState<string>("");

  return (
    <StyleProvider siteBackground="aurora" heroBackground="none" buttonVariant="arrow">
      <SiteBackgroundSlot />

      <div id="hero" data-section="hero">
        <HeroOverlayMarquee
          textAnimation="fade-blur"
          tag="Bostancı, Kadıköy · Kadın İşletmesi"
          title="Lily’s Beauty Studio"
          description="Bostancı’da lazer epilasyon, bölgesel zayıflama ve profesyonel cilt bakımı. Kişiye özel seans planlaması, temiz stüdyo ortamı ve özenli uzman desteğiyle tanışın."
          primaryButton={{ text: "Online Randevu Al", href: "#contact" }}
          secondaryButton={{ text: "0530 993 44 13", href: "tel:+905309934413" }}
          imageSrc="photo://serene luxury minimalist beauty studio interior soft blush beige lighting"
          imageAlt="Lily’s Beauty Studio Bostancı modern ve ferah bakım stüdyosu iç mekanı"
          avatarsLabel="4,9 / 5 Puan · 834 yorum"
          items={[
            { text: "4,9 Puan · 834 Yorum", icon: Star },
            { text: "Kadın & Erkek Lazer Epilasyon", icon: Sparkles },
            { text: "Bölgesel Zayıflama", icon: Heart },
            { text: "Profesyonel Cilt Bakımı", icon: Droplets },
            { text: "Mahremiyet & Hijyen Odaklı", icon: ShieldCheck },
            { text: "Kadın İşletmesi", icon: Award },
            { text: "Pazar Kapalı · Pzt Açılış 10:00", icon: Clock },
          ]}
        />
      </div>

      <div id="services" data-section="services">
        <TeamGlassCards
          textAnimation="fade-blur"
          ariaLabel="Hizmetlerimiz"
          tag="Hizmetlerimiz"
          title="Kişiye Özel Bakım Uygulamaları"
          description="İlk görüşmede cilt ve kıl yapınız değerlendirilir; size uygun cihaz ve seans programı açıkça planlanır."
          members={[
            {
              name: "Lazer Epilasyon",
              role: "Cilt ve kıl yapısına uygun kişiselleştirilmiş seans planı",
              imageSrc: "photo://modern laser hair removal beauty treatment room woman smooth skin",
              imageAlt: "Lazer epilasyon uygulama odası ve profesyonel bakım",
            },
            {
              name: "Erkek Lazer Epilasyon",
              role: "Deneyimli ekip ve işlem sırasında mahremiyet önceliği",
              imageSrc: "photo://men skincare grooming clean minimalist spa studio",
              imageAlt: "Erkek lazer epilasyon için temiz ve özel bakım alanı",
            },
            {
              name: "Bölgesel Zayıflama",
              role: "Bölgesel incelme ve bakım hedeflerinize özel program",
              imageSrc: "photo://body contouring regional slimming spa aesthetic clinic treatment",
              imageAlt: "Bölgesel zayıflama ve vücut bakımı uygulaması",
            },
            {
              name: "Cilt Bakımı",
              role: "Temizlik, nem dengesi ve canlı görünüm odaklı bakım",
              imageSrc: "photo://facial skincare treatment relaxing aesthetic spa salon",
              imageAlt: "Profesyonel yüz cilt bakımı seansı",
            },
            {
              name: "Bölgesel Beyazlatma",
              role: "Koltuk altı, diz ve dirseklerde kozmetik ton bakımı",
              imageSrc: "photo://brightening skincare cream smooth shoulder minimalist spa",
              imageAlt: "Bölgesel cilt tonu bakım kremi ve uygulama",
            },
            {
              name: "Cilt Tonu Eşitleme",
              role: "Yüz ve bölgesel ton farklılıklarına yönelik seçenekler",
              imageSrc: "photo://radiant glowing facial skin close up soft natural light",
              imageAlt: "Aydınlık ve dengeli cilt görünümü",
            },
          ]}
        />
      </div>

      <div id="cilt-tonu-testi" data-section="cilt-tonu-testi">
        <SkinToneQuiz
          textAnimation="fade-blur"
          tag="Ücretsiz Online Test"
          title="Cilt Tonu Eşitsizliği Testi"
          description="Koltuk altı, diz veya dirsek bölgenizde ton farklılığı mı var? İlgilendiğiniz bölgeleri seçerek kozmetik bakım seçeneklerini keşfedin."
          onConsult={(summary) => setQuizSummary(summary)}
          options={[
            {
              id: "koltuk-alti",
              title: "Koltuk altı kararması",
              subtitle: "Hassas bölgeye uygun kozmetik ton bakımı değerlendirmesi",
              guidance:
                "Koltuk altı bölgesindeki ton farklılıkları için cilt yapınıza uygun, tahrişten kaçınan bölgesel bakım ve ton eşitleme uygulamaları uzman görüşmesiyle planlanır.",
            },
            {
              id: "diz-dirsek",
              title: "Diz ve dirseklerde ton farklılığı",
              subtitle: "Kuruluk ve sürtünme kaynaklı koyulaşmaya yönelik bakım",
              guidance:
                "Diz ve dirsek gibi yoğun sürtünmeye maruz kalan bölgelerde düzenli nem desteğiyle birlikte bölgesel beyazlatma ve ton eşitleme seçenekleri değerlendirilir.",
            },
            {
              id: "yuz-tonu",
              title: "Yüzde cilt tonu eşitsizliği",
              subtitle: "Daha dengeli ve aydınlık cilt görünümü için cilt bakımı",
              guidance:
                "Yüz bölgesindeki ton farklılıklarına yönelik profesyonel cilt bakımı ve kozmetik ton dengeleme adımları cilt tipiniz incelendikten sonra belirlenir.",
            },
            {
              id: "bolgesel-bakim",
              title: "Bölgesel bakım ihtiyaçları",
              subtitle: "Diğer bölgeler için kişiselleştirilmiş bakım ve ön görüşme",
              guidance:
                "İhtiyaç duyduğunuz bölgeye göre değerlendirme yapılarak kozmetik bakım seçenekleri, süreç ve seans planlaması açıkça paylaşılır.",
            },
          ]}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialTrustCard
          textAnimation="fade-blur"
          tag="Danışan Yorumu"
          quote="“Kadıköy’de erkek lazer epilasyon için uzun süre güvenilir bir yer aradıktan sonra Lily’s Beauty Studio’yu tercih ettim. İlk görüşmede cilt ve kıl yapım incelendi, bana uygun cihaz ve seans programı açıkça anlatıldı. Özellikle erkek lazer epilasyon konusunda deneyimli olmaları ve işlem sırasında mahremiyete dikkat etmeleri benim için önemliydi. Bostancı’daki salon temiz ve düzenli, çalışanlar da ilgili. Seanslarım ilerledikçe kıl yoğunluğunda belirgin azalma gördüm.”"
          rating={5}
          author="Yusuf Aşınmaz · Erkek Lazer Epilasyon Danışanı"
          subLabel="Genel değerlendirme: 4,9 / 5 · 834 yorum"
        />
      </div>

      <div id="alanlar" data-section="alanlar">
        <TeamOverlayCardsGrid
          textAnimation="fade-blur"
          ariaLabel="Öne çıkan bakım alanları"
          tag="Bakım Odaklarımız"
          title="İhtiyacınıza Göre Bölgesel Yaklaşım"
          description="Bostancı, Kadıköy’deki stüdyomuzda temizlik, düzen, ilgili hizmet ve kişisel konfor her zaman ön plandadır."
          members={[
            {
              name: "Koltuk Altı Bakımı",
              role: "Ton Eşitleme",
              imageSrc: "photo://smooth clean shoulder underarm skincare natural soft pink light",
              imageAlt: "Koltuk altı bölgesel cilt bakımı",
            },
            {
              name: "Diz & Dirsek Bakımı",
              role: "Bölgesel Bakım",
              imageSrc: "photo://moisturizing skincare lotion applying arm soft aesthetic",
              imageAlt: "Diz ve dirsek bölgesel nemlendirici cilt bakımı",
            },
            {
              name: "Yüz Tonu Eşitleme",
              role: "Cilt Bakımı",
              imageSrc: "photo://woman glowing clear skin minimalist beauty portrait",
              imageAlt: "Yüzde cilt tonu eşitleme ve parlaklık bakımı",
            },
            {
              name: "Erkek Lazer Epilasyon",
              role: "Mahremiyet Odaklı",
              imageSrc: "photo://clean modern minimalist spa cabin towels soft light",
              imageAlt: "Mahremiyet odaklı modern bakım kabini",
            },
            {
              name: "Bölgesel Zayıflama",
              role: "Kişisel Program",
              imageSrc: "photo://wellness spa body care aesthetic treatment bed",
              imageAlt: "Bölgesel zayıflama bakım alanı",
            },
            {
              name: "Temiz & Düzenli Salon",
              role: "Bostancı, Kadıköy",
              imageSrc: "photo://clean luxury aesthetic salon interior soft white blush decor",
              imageAlt: "Lily’s Beauty Studio Bostancı hijyenik iç mekan",
            },
          ]}
        />
      </div>

      <div id="faq" data-section="faq">
        <FaqSimple
          textAnimation="fade-blur"
          tag="Sıkça Sorulan Sorular"
          title="Merak Edilenler"
          description="Bostancı’daki ilk ziyaretiniz ve hizmetlerimiz hakkında bilmeniz gerekenler."
          items={[
            {
              question: "İlk görüşmede nasıl bir değerlendirme yapılıyor?",
              answer:
                "İlk görüşmede cilt ve kıl yapınız incelenir; size uygun cihaz, kozmetik bakım seçenekleri ve seans programı açıkça anlatılır.",
            },
            {
              question: "Erkek lazer epilasyon hizmetiniz var mı?",
              answer:
                "Evet. Erkek lazer epilasyon konusunda deneyimli ekibimizle işlem sırasında mahremiyete ve konfora özen göstererek hizmet veriyoruz.",
            },
            {
              question: "Ücretsiz cilt tonu eşitsizliği testi nasıl çalışır?",
              answer:
                "Sayfadaki test bölümünden koltuk altı, diz ve dirsek, yüz veya bölgesel bakım ihtiyaçlarınızı seçerek kozmetik bakım seçenekleri hakkında ön bilgi alabilir ve ardından uzmanlarımızla iletişime geçebilirsiniz.",
            },
            {
              question: "Çalışma saatleriniz nedir?",
              answer:
                "Pazar günleri kapalıyız; pazartesi günleri açılış saatimiz 10:00’dur. Uygun seans ve randevu saatleri için 0530 993 44 13 numaralı telefondan bize ulaşabilirsiniz.",
            },
            {
              question: "Stüdyonuz Bostancı’da tam olarak nerede?",
              answer:
                "Şen Apt, Bostancı, Tayyareci Resmi Sok. No:24, 34744 Kadıköy/İstanbul adresindeyiz. Konum kodu: X34V+6W Kadıköy, İstanbul.",
            },
          ]}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactSplitForm
          textAnimation="fade-blur"
          tag="İletişim & Randevu"
          title="Online Randevu ve Ön Görüşme"
          description="Lazer epilasyon, bölgesel zayıflama, cilt bakımı veya cilt tonu eşitleme uygulamaları hakkında bilgi almak için bize ulaşın."
          inputs={[
            { name: "name", type: "text", placeholder: "Adınız Soyadınız", required: true },
            { name: "phone", type: "tel", placeholder: "Telefon Numaranız", required: true },
            { name: "email", type: "email", placeholder: "E-posta Adresiniz" },
          ]}
          textarea={{
            name: "message",
            placeholder: "İlgilendiğiniz hizmet veya bakım bölgesini kısaca yazın...",
            rows: 4,
            required: true,
          }}
          prefilledMessage={quizSummary}
          buttonText="Randevu Talebi Gönder"
          sendingText="Gönderiliyor..."
          successText="Talebiniz alındı. Uzmanlarımız en kısa sürede sizinle iletişime geçecektir."
          errorText="Gönderim sırasında bir sorun oluştu. Dilerseniz 0530 993 44 13 numarasından doğrudan arayabilirsiniz."
          imageSrc="photo://minimalist beauty clinic reception desk soft blush flowers"
          imageAlt="Lily’s Beauty Studio Bostancı karşılama ve randevu alanı"
          details={[
            {
              icon: Phone,
              label: "Telefon",
              value: "0530 993 44 13",
              href: "tel:+905309934413",
            },
            {
              icon: MapPin,
              label: "Adres",
              value: "Şen Apt, Bostancı, Tayyareci Resmi Sok. No:24, 34744 Kadıköy/İstanbul",
              href: MAPS_DIRECTIONS_URL,
            },
            {
              icon: Navigation,
              label: "Konum Kodu",
              value: "X34V+6W Kadıköy, İstanbul",
              href: MAPS_DIRECTIONS_URL,
            },
            {
              icon: Clock,
              label: "Çalışma Durumu",
              value: "Pzt açılış: 10:00 · Pazar günleri kapalı",
            },
            {
              icon: Globe,
              label: "Web Sitesi",
              value: "lilysbeautystudio.com",
              href: "https://lilysbeautystudio.com",
            },
            {
              icon: Award,
              label: "İşletme Bilgisi",
              value: "Kadın İşletmesi · 4,9 / 5 (834 yorum)",
            },
          ]}
        />
      </div>
    </StyleProvider>
  );
}
