import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Page",
  description: "About our company",
};

export default function About() {
  return <h1>About</h1>;
}