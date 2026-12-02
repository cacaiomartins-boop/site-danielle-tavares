/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      // Paleta enviada pela Danielle (02/12/2026). Proporção pedida: ~65% marfim, 20% petróleo,
      // 10% tons naturais (sálvia/areia), 5% champagne nos detalhes.
      colors: {
        marfim: "#FAF8F4",
        areia: "#E7DED2",
        salvia: "#87968B",
        petroleo: { DEFAULT: "#24454A", dark: "#1A3438" },
        champagne: "#C2A47D",
        // bronze: ícones e destaques de texto (champagne mais escuro, para dar contraste)
        bronze: { DEFAULT: "#A07B55", dark: "#85623F" },
        // bordô: só no botão de agendamento
        bordo: { DEFAULT: "#6D2E3C", dark: "#582431" },
        ink: "#1F2D2F",
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', "Georgia", "serif"],
        sans: ['"DM Sans"', "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
