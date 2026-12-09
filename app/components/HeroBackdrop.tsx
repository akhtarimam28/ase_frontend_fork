import Image from "next/image";

// Banner background: a single real project photo.
export default function HeroBackdrop() {
  return (
    <div className="absolute inset-0" aria-hidden>
      <Image src="/hero/plant-1.webp" alt="" fill priority sizes="100vw" className="hero-zoom object-cover" />
    </div>
  );
}
