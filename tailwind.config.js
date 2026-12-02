/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      // Paleta enviada pela Danielle (02/12/2026): SÓ estas 5 cores, em tudo (sem derivadas, sem transparência).
      // Proporção pedida: ~65% marfim, 20% petróleo, 10% sálvia/areia, 5% champagne nos detalhes.
      colors: {
        marfim: "#FAF8F4",
        areia: "#E7DED2",
        salvia: "#87968B",
        petroleo: "#24454A",
        champagne: "#C2A47D",
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', "Georgia", "serif"],
        sans: ['"DM Sans"', "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
