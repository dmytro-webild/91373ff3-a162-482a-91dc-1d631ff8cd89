import { Star } from "lucide-react";
import TextAnimation from "@/components/ui/TextAnimation";
import ImageOrVideo from "@/components/ui/ImageOrVideo";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { cls } from "@/lib/utils";

type Avatar = {
  name: string;
} & ({ imageSrc: string; videoSrc?: never } | { videoSrc: string; imageSrc?: never });

const TestimonialTrustCard = ({
  tag,
  quote,
  rating,
  author,
  subLabel,
  avatars = [],
  textAnimation,
  ariaLabel = "Danışan yorumları",
}: {
  tag?: string;
  quote: string;
  rating: number;
  author: string;
  subLabel?: string;
  avatars?: Avatar[];
  textAnimation: "slide-up" | "fade-blur" | "fade";
  ariaLabel?: string;
}) => {
  const visibleAvatars = avatars.slice(0, 6);
  const remainingCount = avatars.length - visibleAvatars.length;

  return (
    <section aria-label={ariaLabel} className="py-20">
      <div className="flex flex-col items-center gap-5 w-content-width mx-auto">
        {tag && (
          <div className="px-3 py-1 mb-1 text-sm card rounded w-fit">
            <p>{tag}</p>
          </div>
        )}

        <ScrollReveal variant="slide-up" className="flex gap-1.5">
          {Array.from({ length: 5 }).map((_, index) => (
            <Star
              key={index}
              className={cls("size-6 text-accent", index < rating ? "fill-accent" : "fill-transparent")}
              strokeWidth={1.5}
            />
          ))}
        </ScrollReveal>

        <TextAnimation
          text={quote}
          variant={textAnimation}
          gradientText={false}
          tag="p"
          className="md:max-w-8/10 text-2xl md:text-3xl 2xl:text-4xl leading-[1.35] font-semibold text-center text-balance"
        />

        <ScrollReveal variant="slide-up" delay={0.1} className="flex flex-col items-center gap-2 text-center">
          <p className="text-lg md:text-xl font-medium leading-snug">{author}</p>
          {subLabel && (
            <div className="px-4 py-1.5 text-sm card rounded w-fit">
              <p>{subLabel}</p>
            </div>
          )}
        </ScrollReveal>

        {visibleAvatars.length > 0 && (
          <ScrollReveal variant="slide-up" delay={0.2} className="flex items-center justify-center mt-1">
            {visibleAvatars.map((avatar, index) => (
              <div
                key={avatar.name}
                className={cls("relative size-12 md:size-16 overflow-hidden rounded-full border-2 border-background", index > 0 && "-ml-5")}
                style={{ zIndex: visibleAvatars.length - index }}
              >
                <ImageOrVideo imageSrc={avatar.imageSrc} videoSrc={avatar.videoSrc} alt={avatar.name} />
              </div>
            ))}
            {remainingCount > 0 && (
              <div
                className="flex items-center justify-center size-12 md:size-16 -ml-5 rounded-full border-2 border-background card"
                style={{ zIndex: 0 }}
              >
                <span className="text-sm md:text-base font-semibold">+{remainingCount}</span>
              </div>
            )}
          </ScrollReveal>
        )}
      </div>
    </section>
  );
};

export default TestimonialTrustCard;
