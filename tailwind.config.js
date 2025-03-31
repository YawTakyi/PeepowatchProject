module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontWeight: {
        normal: 400,
        medium: 500,
        semibold: 600,
        bold: 700,
        extrabold: 800,
        black: 900,
        light: 300,
      },
      fontFamily: {
        figtree: ["Figtree", "sans-serif"],
      },
      fontSize: {
        xs: ['12px', '14.56px'],
        base: ['14px', '16.98px'],
        sm: ['16px', '19.41px'],
        lg: ['18px', '21.83px'],
        ml: ['20px', '24.26px'],
        xl: ['25px', '30.33px'],
        mxl: ['30px', '36.39px'],
        xxl: ['35px', '42.46px'],
        xb: ['40px', '48.52px'],
        huge: ['50px', '60.65px'],
      },
      colors: {
        'peepgreen': '#33BBC5',
        'peepgray':'#E5E5E580',
        'peeplightgray':'#E5E5E533',
        'peepinput':'#AAAAAA',
        'peepmedgray':'#C1C1C180',
        'peepred':'#EB0728',
      },
      backgroundImage: {
        airport_bg: "url('/src/pages/Dashboard/assets/aripot_bg.png')",
      },
      screens: {
        'sm': '640px',
        // => @media (min-width: 640px) { ... }
  
        'md': '744px',
        // => @media (min-width: 768px) { ... }
  
        'lg': '1024px',
        // => @media (min-width: 1024px) { ... }
  
        'xl': '1440px',
        // => @media (min-width: 1280px) { ... }
  
        '2xl': '1536px',
        // => @media (min-width: 1536px) { ... }
      },
  
      boxShadow: {
        input: "10px 10px 40px 4px rgba(0, 0, 0, 0.15)",
        hero: "10px 10px 40px 4px rgba(0, 0, 0, 0.25)",
        adminLogIn: "10px 10px 40px 4px rgba(0, 0, 0, 0.08)",
        searchBar: "10px 10px 40px 4px rgba(0, 0, 0, 0.05)",
        switchBar: "10px 10px 40px 4px rgba(0, 0, 0, 0.1)",
        customTooltip: "10px 10px 40px 0px rgba(0, 0, 0, 0.15)",
      },
    },
  },
  plugins: [],
};
