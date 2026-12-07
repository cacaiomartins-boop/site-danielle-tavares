/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      // Paleta ajustada a pedido dela (04/12/2026): verde mais profundo e bege menos amarelado (mais frio, "greige").
      // "petroleo" agora é o verde profundo (texto, botões, cabeçalho, rodapé, cartões); "champagne" ficou só nos detalhes.
      colors: {
        marfim: "#F8F7F3",
        areia: "#E8E5DE",
        "areia-clara": "#F1EFEA", // caixa da citação (pedido: um pouco mais clara)
        salvia: "#87988C",
        petroleo: "#214236", // verde profundo (escurecido em 07/12 a pedido: mais contraste)
        "petroleo-escuro": "#122A22",
        champagne: "#B9A887", // detalhes (menos amarelado)
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', "Georgia", "serif"],
        sans: ['"DM Sans"', "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
