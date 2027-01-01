import { Rancho, Londrina_Solid, Outfit  } from "next/font/google";

export const rancho = Rancho({
  subsets: ["latin"],
  weight: "400",
});

export const londrina = Londrina_Solid({
  subsets: ["latin"],
  weight: ["400", "900"],
});


export const impactFont = Outfit({
  weight: ["900"],
  subsets: ["latin"],
});