import { useEffect, useState } from "react";
import { useLang } from "../i18n";
import { WhatsAppIcon } from "./Icons";

export default function WhatsAppFloat() {
  const { c, wa } = useLang();
  // No celular, a primeira tela já tem o botão grande: o flutuante só aparece depois de rolar, para não cobri-lo
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const check = () => setScrolled(window.scrollY > 240);
    check();
    window.addEventListener("scroll", check, { passive: true });
    return () => window.removeEventListener("scroll", check);
  }, []);
  return (
    <a
      href={wa()}
      target="_blank"
      rel="noreferrer"
      aria-label={c.ui.whatsappFloat}
      className={`${scrolled ? "" : "max-md:invisible max-md:opacity-0"} fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-petroleo text-marfim transition duration-150 ease-out hover:scale-105 hover:bg-salvia hover:text-petroleo motion-reduce:transition-none`}
    >
      <WhatsAppIcon size="1.75rem" weight="regular" />
    </a>
  );
}
