/** @type {import('tailwindcss').Config} */
// Identidade visual MD Finanças: azul-marinho + amarelo sobre fundo creme, fonte Lato.
module.exports = {
  content: ['./index.html'],
  theme: {
    extend: {
      colors: {
        marinho: {
          DEFAULT: '#1E3A8A', // azul principal (botões secundários, títulos de marca)
          escuro: '#16264F',  // fundos de destaque (banner, painel)
        },
        ouro: {
          DEFAULT: '#F2B705', // amarelo principal (CTA, destaques)
          suave: '#FDF1C7',   // amarelo claro (item ativo, ícones de lista)
          claro: '#F7DE8A',   // barras do gráfico
        },
        creme: '#FCF5EA',     // fundo da aplicação
        tinta: '#1F2937',     // texto principal
        neutro: '#6B7280',    // texto secundário
        borda: '#ECE7DD',     // bordas dos cards
        positivo: '#16A34A',  // entradas
        negativo: '#C62828',  // saídas
      },
      fontFamily: {
        sans: ['Lato', 'Segoe UI', 'Helvetica', 'Arial', 'sans-serif'],
      },
      borderRadius: {
        card: '14px',
      },
      boxShadow: {
        card: '0 1px 2px rgba(22, 38, 79, 0.04), 0 4px 16px rgba(22, 38, 79, 0.04)',
      },
    },
  },
  plugins: [],
};
