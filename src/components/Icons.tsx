import {
  AudioLines,
  Briefcase,
  Car,
  Lightbulb,
  Mountain,
  Radio,
  Shield,
  Speaker,
  Sun,
  Truck,
} from "lucide-react";
import type { Service } from "../data/site";

export function ServiceIcon({
  name,
  className = "h-4 w-4 text-primary",
}: {
  name: Service["icon"];
  className?: string;
}) {
  const icons = {
    radio: Radio,
    lightbulb: Lightbulb,
    sun: Sun,
    audio: AudioLines,
    truck: Truck,
    shield: Shield,
  };
  const Icon = icons[name];
  return <Icon className={className} />;
}

export function AudienceIcon({
  name,
  className = "h-5 w-5 text-primary",
}: {
  name: "car" | "mountain" | "speaker" | "briefcase";
  className?: string;
}) {
  const icons = {
    car: Car,
    mountain: Mountain,
    speaker: Speaker,
    briefcase: Briefcase,
  };
  const Icon = icons[name];
  return <Icon className={className} />;
}
