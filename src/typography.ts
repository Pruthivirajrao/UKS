// typography.ts
const typography = {
  fontFamily: `"Lato","sans-serif"`,

  // custom variants (optional)
  "t-14": {
    fontSize: "0.729vw",
    fontWeight: 400,
    "@media (max-width:640px)":{
        fontSize: "2.188vw",
    }
  },

  "t-10": {
    fontSize: "0.625rem",
    fontWeight: 400,
  },
};

export default typography;
