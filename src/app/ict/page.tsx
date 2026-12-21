import type { Metadata } from "next";
import IctMasterclass from "./IctMasterclass";

export const metadata: Metadata = {
  title: "ICT সহজ পাঠ — Private Study Hub",
  description: "Private interactive ICT study guide for Chapter 1 & Chapter 3.",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
    },
  },
};

export default function IctPage() {
  return <IctMasterclass />;
}
