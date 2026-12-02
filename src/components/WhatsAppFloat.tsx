import { whatsappUrl } from "../data/clinic";
import { WhatsAppIcon } from "./Icons";

export default function WhatsAppFloat() {
  return (
    <a
      href={whatsappUrl()}
      target="_blank"
      rel="noreferrer"
      aria-label="Chamar no WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-petroleo text-marfim shadow-[0_12px_28px_-12px_rgba(36,69,74,0.7)] transition duration-150 ease-out hover:scale-105 hover:bg-petroleo-dark motion-reduce:transition-none"
    >
      <WhatsAppIcon size="1.75rem" weight="regular" />
    </a>
  );
}
