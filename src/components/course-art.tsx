import Image from "next/image";
import styles from "./catalogue.module.css";

const equipmentArt = {
  anaphylaxis: "Illustration of an adrenaline auto-injector",
  "epilepsy-awareness": "Illustration of a needle-free rescue medicine syringe",
  "enteral-feeding": "Illustration of enteral feeding equipment and tubing",
  "medication-management": "Illustration of a medicine bottle and measuring cup",
  "asthma-awareness": "Illustration of a metered-dose inhaler",
};

const originalArt: Record<string, string> = {
  "tracheostomy-care-training": "Illustration of tracheostomy and breathing equipment",
  "oxygen-safety-training": "Illustration of an oxygen cylinder",
  "suction-training": "Illustration of a portable suction unit with tubing",
  "paediatric-basic-life-support": "Illustration of responders practising paediatric first aid",
  "communication-training": "Illustration of two people talking face to face",
  "duty-of-candour-training": "Illustration of a handshake",
  "mental-capacity-training": "Illustration of a head in profile with abstract shapes",
  "professional-boundaries-training": "Illustration of two healthcare professionals talking",
  "record-keeping-training": "Illustration of a clipboard and written record",
};

export function CourseArt({ slug, decorative = false }: { slug: string; decorative?: boolean }) {
  const originalAlt = originalArt[slug];
  if (originalAlt) {
    return (
      <div className={styles.art}>
        <Image
          src={`/assets/original/courses/${slug}.webp`}
          alt={decorative ? "" : originalAlt}
          fill
          sizes={decorative ? "(max-width: 620px) 80px, 128px" : "(max-width: 767px) 90vw, 400px"}
          className={styles.originalArt}
        />
      </div>
    );
  }

  const alt = equipmentArt[slug as keyof typeof equipmentArt];
  if (alt) {
    return (
      <div className={styles.art}>
        <Image src={`/assets/course-art/${slug}.svg`} alt={decorative ? "" : alt}
          width={160} height={100} unoptimized className={styles.equipmentArt} />
      </div>
    );
  }

  return null;
}
