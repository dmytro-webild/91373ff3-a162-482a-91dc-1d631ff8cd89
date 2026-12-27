import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Check, Sparkles, RotateCcw } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import TextAnimation from "@/components/ui/TextAnimation";
import Button from "@/components/ui/Button";
import { cls } from "@/lib/utils";

type QuizOption = {
  id: string;
  title: string;
  subtitle: string;
  guidance: string;
};

interface SkinToneQuizProps {
  tag: string;
  title: string;
  description: string;
  options: QuizOption[];
  textAnimation: "slide-up" | "fade-blur" | "fade";
  onConsult?: (summary: string) => void;
}

const SkinToneQuiz = ({
  tag,
  title,
  description,
  options,
  textAnimation,
  onConsult,
}: SkinToneQuizProps) => {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [showResult, setShowResult] = useState(false);

  const toggleOption = (id: string) => {
    setShowResult(false);
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const selectedOptions = options.filter((opt) => selectedIds.includes(opt.id));

  const handleReset = () => {
    setSelectedIds([]);
    setShowResult(false);
  };

  const handleConsultClick = () => {
    if (onConsult && selectedOptions.length > 0) {
      const names = selectedOptions.map((o) => o.title).join(", ");
      onConsult(
        `Merhaba, online cilt tonu eşitsizliği testini tamamladım. İlgilendiğim bölgeler: ${names}. Bölgesel beyazlatma ve cilt tonu eşitleme bakım seçenekleri hakkında bilgi ve ön görüşme randevusu almak istiyorum.`
      );
    }
  };

  return (
    <section aria-label="Ücretsiz online cilt tonu eşitsizliği testi" className="py-20">
      <div className="w-content-width mx-auto flex flex-col gap-8 md:gap-10">
        <div className="flex flex-col items-center gap-2 text-center">
          <div className="px-3 py-1 mb-1 text-sm card rounded w-fit">
            <p>{tag}</p>
          </div>

          <TextAnimation
            text={title}
            variant={textAnimation}
            gradientText={true}
            tag="h2"
            className="md:max-w-8/10 text-4xl md:text-6xl 2xl:text-7xl leading-[1.15] font-semibold text-balance"
          />

          <TextAnimation
            text={description}
            variant={textAnimation}
            gradientText={false}
            tag="p"
            className="md:max-w-7/10 text-lg md:text-xl leading-snug text-balance"
          />
        </div>

        <ScrollReveal variant="slide-up">
          <div className="p-6 md:p-10 card rounded flex flex-col gap-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <p className="text-lg font-medium leading-snug">
                İlgilendiğiniz bölgeleri seçin:
              </p>
              <span className="text-sm opacity-70">
                {selectedIds.length === 0
                  ? "Birden fazla bölge seçebilirsiniz"
                  : `${selectedIds.length} bölge seçildi`}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {options.map((option) => {
                const isSelected = selectedIds.includes(option.id);
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => toggleOption(option.id)}
                    aria-pressed={isSelected}
                    className={cls(
                      "w-full text-left p-5 rounded cursor-pointer transition-all duration-200 flex items-start justify-between gap-4 border",
                      isSelected
                        ? "border-accent bg-accent/15 shadow-sm"
                        : "card border-transparent hover:border-accent/40"
                    )}
                  >
                    <div className="flex flex-col gap-1">
                      <span className="text-xl font-semibold leading-snug text-foreground">
                        {option.title}
                      </span>
                      <span className="text-sm leading-snug opacity-80 text-foreground">
                        {option.subtitle}
                      </span>
                    </div>

                    <div
                      className={cls(
                        "flex shrink-0 items-center justify-center size-8 rounded-full border transition-colors",
                        isSelected
                          ? "primary-button text-primary-cta-text border-transparent"
                          : "border-foreground/25 bg-background/50"
                      )}
                    >
                      {isSelected && <Check className="size-4" strokeWidth={2.5} />}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                type="button"
                disabled={selectedIds.length === 0}
                onClick={() => setShowResult(true)}
                className="flex items-center justify-center gap-2 h-11 px-7 text-sm font-medium primary-button text-primary-cta-text rounded cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed"
              >
                <Sparkles className="size-4" strokeWidth={1.75} />
                Bakım Seçeneklerini Göster
              </button>

              {selectedIds.length > 0 && (
                <button
                  type="button"
                  onClick={handleReset}
                  className="flex items-center justify-center gap-2 h-11 px-5 text-sm font-medium secondary-button text-secondary-cta-text rounded cursor-pointer"
                >
                  <RotateCcw className="size-4" strokeWidth={1.75} />
                  Seçimleri Temizle
                </button>
              )}
            </div>

            <AnimatePresence initial={false}>
              {showResult && selectedOptions.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                  className="overflow-hidden"
                >
                  <div className="pt-4 mt-2 border-t border-foreground/15 flex flex-col gap-5">
                    <div className="flex flex-col gap-1 text-center md:text-left">
                      <h3 className="text-2xl font-semibold leading-snug">
                        Seçiminize Özel Kozmetik Bakım Özeti
                      </h3>
                      <p className="text-base opacity-80 leading-snug">
                        Kadıköy Bostancı’daki stüdyomuzda bölgesel beyazlatma ve cilt tonu eşitleme uygulamaları hakkında uzmanlarımızla yüz yüze değerlendirme yapabilirsiniz.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {selectedOptions.map((option) => (
                        <div key={option.id} className="p-4 rounded bg-background/60 border border-foreground/10 flex flex-col gap-1.5">
                          <span className="text-base font-semibold text-foreground">
                            {option.title}
                          </span>
                          <p className="text-sm leading-relaxed opacity-85">
                            {option.guidance}
                          </p>
                        </div>
                      ))}
                    </div>

                    <div className="flex justify-center md:justify-start pt-1">
                      <Button
                        text="Uzmanlarımızla Görüşün"
                        href="#contact"
                        variant="primary"
                        animate={false}
                        onClick={handleConsultClick}
                      />
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default SkinToneQuiz;
