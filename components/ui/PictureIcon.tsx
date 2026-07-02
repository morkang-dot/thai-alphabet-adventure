import {
  Anchor, Archive, Baby, Bell, Bird, BookOpen, Bug, Circle, Crown, DoorOpen,
  Egg, Fish, Flag, Gem, Landmark, Layers3, Leaf, Link2, MousePointer2, PawPrint,
  Shield, Ship, Shapes, Sparkles, TreePine, UserRound, Worm,
  type LucideIcon,
} from "lucide-react";
import type { PictureIcon as PictureIconName } from "@/data/thaiAlphabet";

const iconMap: Record<PictureIconName, LucideIcon> = {
  bird: Bird, egg: Egg, bottle: Shapes, cow: PawPrint, person: UserRound,
  bell: Bell, worm: Worm, disc: Circle, music: Shapes, link: Link2, tree: TreePine,
  crown: Crown, anchor: Anchor, layers: Layers3, book: BookOpen, shell: Shapes,
  user: UserRound, baby: Baby, turtle: PawPrint, bag: Archive, shield: Shield,
  flag: Flag, mouse: MousePointer2, leaf: Leaf, fish: Fish, bee: Bug, door: DoorOpen,
  tray: Layers3, tooth: Sparkles, ship: Ship, horse: PawPrint, sparkles: Sparkles,
  boat: Ship, monkey: PawPrint, gem: Gem, building: Landmark, tiger: PawPrint,
  box: Archive, bowl: Circle, owl: Bird,
};

export function PictureIcon({ name, className = "h-12 w-12" }: { name: PictureIconName; className?: string }) {
  const Icon = iconMap[name];
  return <Icon className={className} strokeWidth={2.6} aria-hidden="true" />;
}
