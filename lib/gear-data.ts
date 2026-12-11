import dualsenseImg from '@/src/assets/images/gear_dualsense_controller_1796972812266.jpg';
import nvmeImg from '@/src/assets/images/gear_nvme_ssd_1796972812951.jpg';
import gpuImg from '@/src/assets/images/gear_rtx_gpu_1796972813024.jpg';
import monitorImg from '@/src/assets/images/gear_gaming_monitor_1796972812916.jpg';
import type { StaticImageData } from 'next/image';

export interface GearItem {
  id: string;
  name: string;
  category: string;
  priceRange: string;
  specHighlight: string;
  description: string;
  image: StaticImageData;
  imageAlt: string;
  affiliateUrl: string;
}

export const RECOMMENDED_GEAR: GearItem[] = [
  {
    id: 'dualsense-pro',
    name: 'PS5 DualSense Wireless Controller',
    category: 'Console & PC Input',
    priceRange: '$69 – $74',
    specHighlight: 'Adaptive Triggers · Haptic Feedback',
    description:
      'Built for road feedback, throttle resistance, and crisp deadzone tuning on console or wired PC play.',
    image: dualsenseImg,
    imageAlt: 'Matte black wireless gaming controller on dark obsidian slate surface',
    affiliateUrl: 'https://www.amazon.com/s?k=PS5+DualSense+Wireless+Controller&tag=leonidahub-20',
  },
  {
    id: 'nvme-gen4-2tb',
    name: '2TB PCIe Gen4 NVMe M.2 SSD',
    category: 'Storage Upgrade',
    priceRange: '$119 – $149',
    specHighlight: 'Up to 7,300 MB/s · Heatsink Ready',
    description:
      'Eliminate texture streaming pop-in and leave generous 300GB+ headroom for launch-day unpacking.',
    image: nvmeImg,
    imageAlt: 'Black aluminum heatsink M.2 NVMe Gen4 SSD drive on slate surface',
    affiliateUrl: 'https://www.amazon.com/s?k=2TB+PCIe+Gen4+NVMe+SSD+Heatsink&tag=leonidahub-20',
  },
  {
    id: 'rtx-gpu',
    name: 'GeForce RTX 4060 / 5060 Series GPU',
    category: 'PC Graphics',
    priceRange: '$299 – $399',
    specHighlight: 'DLSS Frame Gen · Ray Tracing',
    description:
      'High-efficiency 1080p & 1440p rasterization with hardware upscaling for smooth coastal night driving.',
    image: gpuImg,
    imageAlt: 'Matte black triple-fan graphics card GPU on obsidian surface',
    affiliateUrl: 'https://www.amazon.com/s?k=GeForce+RTX+4060+Graphics+Card&tag=leonidahub-20',
  },
  {
    id: 'oled-144hz-monitor',
    name: '27" 144Hz QHD Gaming Monitor',
    category: 'Display',
    priceRange: '$249 – $499',
    specHighlight: '1440p · 0.03ms–1ms · HDR',
    description:
      'Zero-ghosting motion clarity and deep HDR contrast that make Vice City sunset reflections pop.',
    image: monitorImg,
    imageAlt: '27 inch thin bezel OLED gaming monitor displaying coastal sunset',
    affiliateUrl: 'https://www.amazon.com/s?k=27+inch+144Hz+1440p+gaming+monitor&tag=leonidahub-20',
  },
];
