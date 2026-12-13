import type { LucideIcon } from 'lucide-react-native';
import BookOpenText from 'lucide-react-native/icons/book-open-text';
import Calendar from 'lucide-react-native/icons/calendar';
import Car from 'lucide-react-native/icons/car';
import Coffee from 'lucide-react-native/icons/coffee';
import Gamepad2 from 'lucide-react-native/icons/gamepad-2';
import Heart from 'lucide-react-native/icons/heart';
import Hospital from 'lucide-react-native/icons/hospital';
import Landmark from 'lucide-react-native/icons/landmark';
import Music from 'lucide-react-native/icons/eighth-notes';
import Package from 'lucide-react-native/icons/package';
import Plane from 'lucide-react-native/icons/plane';
import Scissors from 'lucide-react-native/icons/scissors';
import Shirt from 'lucide-react-native/icons/shirt';
import Zap from 'lucide-react-native/icons/zap';
import Briefcase from 'lucide-react-native/icons/briefcase';
import Building2 from 'lucide-react-native/icons/building-complex';
import Camera from 'lucide-react-native/icons/camera';
import GraduationCap from 'lucide-react-native/icons/graduation-cap';
import HardDrive from 'lucide-react-native/icons/hard-drive';
import House from 'lucide-react-native/icons/house';
import Laptop from 'lucide-react-native/icons/laptop';
import Megaphone from 'lucide-react-native/icons/megaphone';
import Monitor from 'lucide-react-native/icons/monitor';
import Receipt from 'lucide-react-native/icons/receipt';
import ShoppingCart from 'lucide-react-native/icons/shopping-cart';
import Truck from 'lucide-react-native/icons/truck';
import Utensils from 'lucide-react-native/icons/utensils';
import Wallet from 'lucide-react-native/icons/wallet';
import Wifi from 'lucide-react-native/icons/wifi';
import Cloud from 'lucide-react-native/icons/cloud';
import Code from 'lucide-react-native/icons/code';
import CreditCard from 'lucide-react-native/icons/credit-card';
import Database from 'lucide-react-native/icons/database';
import Folder from 'lucide-react-native/icons/folder';
import Globe from 'lucide-react-native/icons/globe';
import KeyRound from 'lucide-react-native/icons/key-round';
import Mail from 'lucide-react-native/icons/mail';
import Server from 'lucide-react-native/icons/server';
import Shield from 'lucide-react-native/icons/shield';
import Smartphone from 'lucide-react-native/icons/smartphone';
import Store from 'lucide-react-native/icons/store';
import Users from 'lucide-react-native/icons/users';
import { StyleSheet, View } from 'react-native';
import { radius } from '@/theme';

/**
 * Ikon yang bisa dipilih untuk kategori. Key disimpan di kolom categories.icon.
 * Jumlahnya 42 supaya grid pas penuh: 7 kolom di HP (6 baris), 14 kolom di tablet (3 baris).
 */
export const CATEGORY_ICONS: Record<string, LucideIcon> = {
  folder: Folder,
  briefcase: Briefcase,
  store: Store,
  globe: Globe,
  database: Database,
  server: Server,
  cloud: Cloud,
  code: Code,
  smartphone: Smartphone,
  mail: Mail,
  'key-round': KeyRound,
  shield: Shield,
  'credit-card': CreditCard,
  users: Users,
  building: Building2,
  'shopping-cart': ShoppingCart,
  wallet: Wallet,
  receipt: Receipt,
  megaphone: Megaphone,
  truck: Truck,
  utensils: Utensils,
  'graduation-cap': GraduationCap,
  house: House,
  monitor: Monitor,
  laptop: Laptop,
  'hard-drive': HardDrive,
  wifi: Wifi,
  camera: Camera,
  scissors: Scissors,
  shirt: Shirt,
  menu: BookOpenText,
  coffee: Coffee,
  package: Package,
  car: Car,
  plane: Plane,
  calendar: Calendar,
  heart: Heart,
  hospital: Hospital,
  landmark: Landmark,
  zap: Zap,
  music: Music,
  gamepad: Gamepad2,
};

export const CATEGORY_ICON_KEYS = Object.keys(CATEGORY_ICONS);

/** Palet warna kategori: netral dulu (sesuai tema monokrom), lalu aksen */
export const CATEGORY_COLORS = [
  '#0A0A0A',
  '#6B6B70',
  '#6366F1',
  '#0EA5E9',
  '#10B981',
  '#F59E0B',
  '#EF4444',
  '#EC4899',
  '#8B5CF6',
  '#14B8A6',
  '#84CC16',
  '#F97316',
] as const;

type CategoryIconProps = { icon: string; color: string; size?: number };

/** Ikon dalam kotak berwarna lembut */
export function CategoryIcon({ icon, color, size = 40 }: CategoryIconProps) {
  const Icon = CATEGORY_ICONS[icon] ?? Folder;
  return (
    <View style={[styles.box, { width: size, height: size, backgroundColor: `${color}1A` }]}>
      <Icon size={size * 0.5} color={color} />
    </View>
  );
}

const styles = StyleSheet.create({
  box: { borderRadius: radius.sm, alignItems: 'center', justifyContent: 'center' },
});
