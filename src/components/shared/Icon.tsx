import {
  LuBadgeCheck, LuBot, LuBriefcase, LuBuilding2, LuCalendarDays, LuChartNoAxesCombined, LuCoffee, LuCompass, LuFileCheck2, LuGauge, LuGlobe, LuGraduationCap,
  LuHandshake, LuHeadset, LuIdCard, LuLandmark, LuLibrary, LuMoonStar, LuNetwork, LuReceiptText, LuScale, LuServer, LuShieldCheck, LuShip, LuSofa,
  LuStore, LuTarget, LuTruck, LuUsers, LuUtensils, LuWallet, LuWheat, LuWorkflow, LuZap,
} from "react-icons/lu";
import { TbBuildingBroadcastTower, TbCrane, TbSatellite } from "react-icons/tb";
import type { IconType } from "react-icons";

const ICONS: Record<string, IconType> = {
  badge: LuBadgeCheck, bot: LuBot, briefcase: LuBriefcase, building: LuBuilding2, calendar: LuCalendarDays, chart: LuChartNoAxesCombined, coffee: LuCoffee, compass: LuCompass,
  file: LuFileCheck2, gauge: LuGauge, globe: LuGlobe, graduation: LuGraduationCap, handshake: LuHandshake, hardhat: TbCrane, headset: LuHeadset, idcard: LuIdCard,
  landmark: LuLandmark, library: LuLibrary, moon: LuMoonStar, network: LuNetwork, radio: TbBuildingBroadcastTower, receipt: LuReceiptText, satellite: TbSatellite, scale: LuScale,
  server: LuServer, shield: LuShieldCheck, ship: LuShip, sofa: LuSofa, store: LuStore, target: LuTarget, truck: LuTruck, users: LuUsers, utensils: LuUtensils, wallet: LuWallet,
  wheat: LuWheat, workflow: LuWorkflow, zap: LuZap,
};
export function Icon({ name, className = "size-5" }: { name: string; className?: string }) {
  const I = ICONS[name] ?? LuBriefcase;
  return <I aria-hidden="true" className={className} />;
}
