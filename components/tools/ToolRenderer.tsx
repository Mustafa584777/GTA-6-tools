'use client';

import {
  CompletionTrackerTool,
  SafeCodesFinderTool,
  TrophyRoadmapTool,
  CollectiblesChecklistTool,
} from '@/components/tools/TrackersAndCodesTools';
import {
  PcRequirementsCheckerTool,
  FpsEstimatorTool,
  DownloadStorageCalculatorTool,
  ControllerSensitivityConverterTool,
} from '@/components/tools/PcPerformanceTools';
import {
  GangNameGeneratorTool,
  CharacterNameGeneratorTool,
  RpBackstoryGeneratorTool,
  BusinessNameGeneratorTool,
  HeistCrewRolePickerTool,
} from '@/components/tools/RpGeneratorTools';
import {
  LicensePlateGeneratorTool,
  ThumbnailBannerMakerTool,
  MemeGeneratorTool,
  CharacterQuizTool,
} from '@/components/tools/CreatorsVisualsTools';
import {
  MoneyGoalPlannerTool,
  VehicleComparisonTool,
  SaveSlotManagerTool,
} from '@/components/tools/MoneyPlanningTools';

export function ToolRenderer({ slug }: { slug: string }) {
  switch (slug) {
    case '100-percent-completion-tracker':
      return <CompletionTrackerTool />;
    case 'safe-codes-finder':
      return <SafeCodesFinderTool />;
    case 'trophy-platinum-roadmap':
      return <TrophyRoadmapTool />;
    case 'collectibles-checklist':
      return <CollectiblesChecklistTool />;
    case 'pc-requirements-checker':
      return <PcRequirementsCheckerTool />;
    case 'fps-estimator':
      return <FpsEstimatorTool />;
    case 'download-storage-calculator':
      return <DownloadStorageCalculatorTool />;
    case 'controller-sensitivity-converter':
      return <ControllerSensitivityConverterTool />;
    case 'gang-name-generator':
      return <GangNameGeneratorTool />;
    case 'character-name-generator':
      return <CharacterNameGeneratorTool />;
    case 'rp-backstory-generator':
      return <RpBackstoryGeneratorTool />;
    case 'business-name-generator':
      return <BusinessNameGeneratorTool />;
    case 'heist-crew-role-picker':
      return <HeistCrewRolePickerTool />;
    case 'license-plate-generator':
      return <LicensePlateGeneratorTool />;
    case 'thumbnail-banner-maker':
      return <ThumbnailBannerMakerTool />;
    case 'meme-generator':
      return <MemeGeneratorTool />;
    case 'which-character-are-you-quiz':
      return <CharacterQuizTool />;
    case 'money-goal-planner':
      return <MoneyGoalPlannerTool />;
    case 'vehicle-comparison':
      return <VehicleComparisonTool />;
    case 'save-slot-manager':
      return <SaveSlotManagerTool />;
    default:
      return null;
  }
}
