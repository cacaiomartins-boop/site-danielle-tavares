import { useLang } from "../i18n";
import { WhatsAppIcon } from "./Icons";

export default function WhatsAppFloat() {
  const { c, wa } = useLang();
  return (
    <a
      href={wa()}
      target="_blank"
      rel="noreferrer"
      aria-label={c.ui.whatsappFloat}
      className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-petroleo text-marfim transition duration-150 ease-out hover:scale-105 hover:bg-salvia hover:text-petroleo motion-reduce:transition-none"
    >
      <WhatsAppIcon size="1.75rem" weight="regular" />
    </a>
  );
}
