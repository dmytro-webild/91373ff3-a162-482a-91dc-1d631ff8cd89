import { useEffect, useState } from "react";
import type { LucideIcon } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import TextAnimation from "@/components/ui/TextAnimation";
import ImageOrVideo from "@/components/ui/ImageOrVideo";
import { sendContactEmail } from "@/lib/api/email";

type InputField = {
  name: string;
  type: string;
  placeholder: string;
  required?: boolean;
};

type TextareaField = {
  name: string;
  placeholder: string;
  rows?: number;
  required?: boolean;
};

type ContactDetailItem = {
  icon: LucideIcon;
  label: string;
  value: string;
  href?: string;
};

type ContactSplitFormProps = {
  tag: string;
  title: string;
  description: string;
  inputs: InputField[];
  textarea?: TextareaField;
  buttonText: string;
  sendingText?: string;
  successText?: string;
  errorText?: string;
  prefilledMessage?: string;
  details?: ContactDetailItem[];
  imageAlt?: string;
  onSubmit?: (data: Record<string, string>) => void;
  textAnimation: "slide-up" | "fade-blur" | "fade";
} & ({ imageSrc: string; videoSrc?: never } | { videoSrc: string; imageSrc?: never });

const ContactSplitForm = ({
  tag,
  title,
  description,
  inputs,
  textarea,
  buttonText,
  sendingText = "Gönderiliyor...",
  successText = "Talebiniz alındı. Uzmanlarımız en kısa sürede sizinle iletişime geçecektir.",
  errorText = "Gönderim sırasında bir sorun oluştu. Lütfen tekrar deneyin veya telefonla bize ulaşın.",
  prefilledMessage,
  details = [],
  imageAlt,
  onSubmit,
  imageSrc,
  videoSrc,
  textAnimation,
}: ContactSplitFormProps) => {
  const [formData, setFormData] = useState<Record<string, string>>(() => {
    const initial: Record<string, string> = {};
    inputs.forEach((input) => {
      initial[input.name] = "";
    });
    if (textarea) {
      initial[textarea.name] = "";
    }
    return initial;
  });
  const [isLoading, setIsLoading] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const textareaName = textarea?.name;

  useEffect(() => {
    if (prefilledMessage && textareaName) {
      setFormData((prev) => ({ ...prev, [textareaName]: prefilledMessage }));
      setIsSent(false);
    }
  }, [prefilledMessage, textareaName]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    setIsSent(false);
    try {
      await sendContactEmail({ formData });
      onSubmit?.(formData);
      const reset: Record<string, string> = {};
      inputs.forEach((input) => {
        reset[input.name] = "";
      });
      if (textarea) {
        reset[textarea.name] = "";
      }
      setFormData(reset);
      setIsSent(true);
    } catch {
      setError(errorText);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section aria-label="İletişim bölümü" className="py-20">
      <div className="w-content-width mx-auto">
        <ScrollReveal variant="slide-up" className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="p-6 md:p-10 card rounded">
            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
              <div className="flex flex-col items-center gap-2 text-center">
                <div className="px-3 py-1 mb-1 text-sm card rounded w-fit">
                  <p>{tag}</p>
                </div>

                <TextAnimation
                  text={title}
                  variant={textAnimation}
                  gradientText={true}
                  tag="h2"
                  className="text-5xl 2xl:text-6xl leading-[1.15] font-semibold text-balance"
                />

                <TextAnimation
                  text={description}
                  variant={textAnimation}
                  gradientText={false}
                  tag="p"
                  className="text-lg md:text-xl leading-snug text-balance"
                />
              </div>

              <div className="flex flex-col gap-3">
                {inputs.map((input) => (
                  <input
                    key={input.name}
                    type={input.type}
                    name={input.name}
                    placeholder={input.placeholder}
                    value={formData[input.name] || ""}
                    onChange={(e) => setFormData({ ...formData, [input.name]: e.target.value })}
                    required={input.required}
                    aria-label={input.placeholder}
                    className="w-full px-5 py-3 text-base bg-transparent placeholder:opacity-75 focus:outline-none card rounded"
                  />
                ))}

                {textarea && (
                  <textarea
                    name={textarea.name}
                    placeholder={textarea.placeholder}
                    value={formData[textarea.name] || ""}
                    onChange={(e) => setFormData({ ...formData, [textarea.name]: e.target.value })}
                    required={textarea.required}
                    rows={textarea.rows || 5}
                    aria-label={textarea.placeholder}
                    className="w-full px-5 py-3 text-base bg-transparent placeholder:opacity-75 focus:outline-none resize-none card rounded"
                  />
                )}

                <button
                  type="submit"
                  disabled={isLoading}
                  className="flex items-center justify-center w-full h-10 px-6 text-sm primary-button text-primary-cta-text rounded cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? sendingText : buttonText}
                </button>

                {isSent && (
                  <p className="text-sm text-foreground text-center px-3 py-2 card rounded">{successText}</p>
                )}

                {error && (
                  <p className="text-sm text-red-500 text-center">{error}</p>
                )}
              </div>
            </form>
          </div>

          <div className="flex flex-col gap-5">
            <div className="relative flex-1 min-h-64 md:min-h-80 card rounded overflow-hidden">
              <ImageOrVideo imageSrc={imageSrc} videoSrc={videoSrc} alt={imageAlt || title} className="size-full object-cover rounded" />
            </div>

            {details.length > 0 && (
              <div className="p-6 card rounded flex flex-col gap-4">
                {details.map((item) => {
                  const isExternal = item.href ? /^https?:\/\//.test(item.href) : false;
                  const content = (
                    <div className="flex items-start gap-3">
                      <div className="flex shrink-0 items-center justify-center size-9 rounded primary-button text-primary-cta-text">
                        <item.icon className="size-4" strokeWidth={1.75} />
                      </div>
                      <div className="flex flex-col gap-0.5 min-w-0">
                        <span className="text-xs opacity-65">{item.label}</span>
                        <span className="text-base font-medium leading-snug break-words">{item.value}</span>
                      </div>
                    </div>
                  );

                  if (item.href) {
                    return (
                      <a
                        key={`${item.label}-${item.value}`}
                        href={item.href}
                        target={isExternal ? "_blank" : undefined}
                        rel={isExternal ? "noopener noreferrer" : undefined}
                        className="hover:opacity-75 transition-opacity"
                      >
                        {content}
                      </a>
                    );
                  }

                  return <div key={`${item.label}-${item.value}`}>{content}</div>;
                })}
              </div>
            )}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default ContactSplitForm;
