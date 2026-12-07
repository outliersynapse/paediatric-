import {
  Activity, AirVent, BookOpen, ClipboardList, Droplets, HeartPulse,
  MessageCircle, Pill, Scale, ShieldCheck, Stethoscope, Syringe, Users,
} from "lucide-react";
import styles from "./catalogue.module.css";

const icons = {
  anaphylaxis: Syringe,
  "epilepsy-awareness": Activity,
  "enteral-feeding": Droplets,
  "medication-management": Pill,
  "asthma-awareness": AirVent,
  "tracheostomy-care-training": Stethoscope,
  "oxygen-safety-training": AirVent,
  "suction-training": Droplets,
  "cpap-bipap-training": AirVent,
  "paediatric-basic-life-support": HeartPulse,
  "autism-awareness-training": Users,
  "sepsis-awareness-training": Activity,
  "communication-training": MessageCircle,
  "duty-of-candour-training": MessageCircle,
  "equality-diversity-inclusion": Users,
  "mental-capacity-training": Scale,
  "transition-to-adult-services": Users,
  "professional-boundaries-training": ShieldCheck,
  "record-keeping-training": ClipboardList,
  "safeguarding-children-level-2": ShieldCheck,
  "safeguarding-children-level-3": ShieldCheck,
};

export function CourseArt({ slug }: { slug: string }) {
  const Icon = icons[slug as keyof typeof icons] ?? BookOpen;
  return (
    <div className={styles.art} aria-hidden="true">
      <span><Icon size={44} strokeWidth={1.35} /></span>
    </div>
  );
}
