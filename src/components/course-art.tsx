import {
  Accessibility, AirVent, ArrowRightLeft, BookOpen, ClipboardList,
  Droplets, HeartPulse, MessageCircle, MessageSquareWarning, ScanHeart,
  Scale, ShieldCheck, ShieldPlus, Stethoscope, Thermometer, Wind,
} from "lucide-react";
import Image from "next/image";
import styles from "./catalogue.module.css";

const equipmentArt = {
  anaphylaxis: "Illustration of an adrenaline auto-injector",
  "epilepsy-awareness": "Illustration of a needle-free rescue medicine syringe",
  "enteral-feeding": "Illustration of enteral feeding equipment and tubing",
  "medication-management": "Illustration of a medicine bottle and measuring cup",
  "asthma-awareness": "Illustration of a metered-dose inhaler",
};

const icons = {
  "tracheostomy-care-training": Stethoscope,
  "oxygen-safety-training": Wind,
  "suction-training": Droplets,
  "cpap-bipap-training": AirVent,
  "paediatric-basic-life-support": HeartPulse,
  "autism-awareness-training": Accessibility,
  "sepsis-awareness-training": Thermometer,
  "communication-training": MessageCircle,
  "duty-of-candour-training": MessageSquareWarning,
  "equality-diversity-inclusion": Scale,
  "mental-capacity-training": BookOpen,
  "transition-to-adult-services": ArrowRightLeft,
  "professional-boundaries-training": ScanHeart,
  "record-keeping-training": ClipboardList,
  "safeguarding-children-level-2": ShieldCheck,
  "safeguarding-children-level-3": ShieldPlus,
};

export function CourseArt({ slug, decorative = false }: { slug: string; decorative?: boolean }) {
  const alt = equipmentArt[slug as keyof typeof equipmentArt];
  if (alt) {
    return (
      <div className={styles.art}>
        <Image src={`/assets/course-art/${slug}.svg`} alt={decorative ? "" : alt}
          width={160} height={100} unoptimized className={styles.equipmentArt} />
      </div>
    );
  }

  const Icon = icons[slug as keyof typeof icons] ?? BookOpen;
  return (
    <div className={styles.art} aria-hidden="true">
      <span><Icon size={44} strokeWidth={1.35} /></span>
    </div>
  );
}
