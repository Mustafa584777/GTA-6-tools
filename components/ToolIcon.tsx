import {
  CheckSquare,
  KeyRound,
  Trophy,
  MapPin,
  Cpu,
  Gauge,
  HardDrive,
  Gamepad2,
  Users,
  UserPlus,
  FileText,
  Building2,
  Shuffle,
  RectangleHorizontal,
  Image as ImageIcon,
  SmilePlus,
  Compass,
  DollarSign,
  Car,
  Save,
  Wrench,
} from 'lucide-react';

interface ToolIconProps {
  name: string;
  className?: string;
}

export function ToolIcon({ name, className = 'w-5 h-5' }: ToolIconProps) {
  switch (name) {
    case 'CheckSquare':
      return <CheckSquare className={className} />;
    case 'KeyRound':
      return <KeyRound className={className} />;
    case 'Trophy':
      return <Trophy className={className} />;
    case 'MapPin':
      return <MapPin className={className} />;
    case 'Cpu':
      return <Cpu className={className} />;
    case 'Gauge':
      return <Gauge className={className} />;
    case 'HardDrive':
      return <HardDrive className={className} />;
    case 'Gamepad2':
      return <Gamepad2 className={className} />;
    case 'Users':
      return <Users className={className} />;
    case 'UserPlus':
      return <UserPlus className={className} />;
    case 'FileText':
      return <FileText className={className} />;
    case 'Building2':
      return <Building2 className={className} />;
    case 'Shuffle':
      return <Shuffle className={className} />;
    case 'RectangleHorizontal':
      return <RectangleHorizontal className={className} />;
    case 'Image':
      return <ImageIcon className={className} />;
    case 'SmilePlus':
      return <SmilePlus className={className} />;
    case 'Compass':
      return <Compass className={className} />;
    case 'DollarSign':
      return <DollarSign className={className} />;
    case 'Car':
      return <Car className={className} />;
    case 'Save':
      return <Save className={className} />;
    default:
      return <Wrench className={className} />;
  }
}
