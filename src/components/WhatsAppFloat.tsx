import { whatsappUrl } from "../data/clinic";
import { WhatsAppIcon } from "./Icons";

export default function WhatsAppFloat() {
  return (
    <a
      href={whatsappUrl()}
      target="_blank"
      rel="noreferrer"
      aria-label="Chamar no WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-petroleo text-marfim transition duration-150 ease-out hover:scale-105 hover:bg-champagne hover:text-petroleo motion-reduce:transition-none"
    >
      <WhatsAppIcon size="1.75rem" weight="regular" />
    </a>
  );
}
