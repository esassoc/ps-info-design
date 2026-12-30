// src/data/pages/vital-sign-classifications.ts: PSP's new trend and target
// status set (DELTA-1221), in its sort order, for the Vital Signs landing
// page's All Indicators section. The other pages keep the set in goals.ts.
//
// Icons are PSP's own files, downloaded 2026-12-30 from the ArcGIS items named
// in `arcgisItem` (https://wa-psp.maps.arcgis.com/sharing/rest/content/items/{id}/data).
// Status icons are square, trend icons are round. Fill colors are sampled from
// the icons (theme-ps-info.css, --ps-info-class-*).
import type { GoalDetail } from './goals';

export type TrendLabel =
  | 'Getting Better'
  | 'Stable'
  | 'Variable Over Time'
  | 'Variable By Area'
  | 'Poor, Not Improving'
  | 'Getting Worse'
  | 'Limited Data'
  | 'Indicator To Be Developed';

export type StatusLabel =
  | 'Target Met'
  | 'On Track'
  | 'Off Track'
  | 'Target Not Met'
  | 'Limited Data'
  | 'No Target';

export interface Classification<L extends string> {
  label: L;
  color: string;
  /** Path under public/. */
  icon: string;
  arcgisItem: string;
  /** Draft wording from the QA landing page, 2026-12-30. PSP owns the final text. */
  definition: string;
}

const ICONS = '/photos/vital-signs/icons/2027';

/** Indicator To Be Developed is not here: it has no new icon yet, and the
 *  counts leave it out, as on QA. */
export const TREND_SET: Classification<Exclude<TrendLabel, 'Indicator To Be Developed'>>[] = [
  { label: 'Getting Better', color: 'var(--ps-info-class-green)', icon: `${ICONS}/trend-getting-better.png`, arcgisItem: '57f0ee288b0a4f06908277899dc00f77', definition: 'Indicator made gains relative to the baseline.' },
  { label: 'Stable', color: 'var(--ps-info-class-green)', icon: `${ICONS}/trend-stable.png`, arcgisItem: '04a216aecb5a4227b697a68e66c286d7', definition: 'Indicator has stayed about the same relative to the baseline.' },
  { label: 'Variable Over Time', color: 'var(--ps-info-class-purple)', icon: `${ICONS}/trend-variable-over-time.png`, arcgisItem: '20e9d478c2a849bc8e6a043a64d049d1', definition: 'Indicator has gone up and down over time relative to the baseline, with no clear direction.' },
  { label: 'Variable By Area', color: 'var(--ps-info-class-purple)', icon: `${ICONS}/trend-variable-by-area.png`, arcgisItem: 'bda0fa5f919e4fc99c492ead796ee04a', definition: 'Indicator has changed in different ways in different areas relative to the baseline.' },
  { label: 'Poor, Not Improving', color: 'var(--ps-info-class-yellow)', icon: `${ICONS}/trend-poor-not-improving.png`, arcgisItem: '6b033080059d43c2829bd722840e1d5a', definition: 'Indicator is in poor condition and has not improved relative to the baseline.' },
  { label: 'Getting Worse', color: 'var(--ps-info-class-red)', icon: `${ICONS}/trend-getting-worse.png`, arcgisItem: '1bb388f44ed847a48aac8e3570599073', definition: 'Indicator lost ground relative to the baseline.' },
  { label: 'Limited Data', color: 'var(--ps-info-class-gray)', icon: `${ICONS}/trend-limited-data.png`, arcgisItem: '56847474fa8645deb1794a385da3bdd4', definition: 'Indicator does not have enough data or there are no data at all to allow a progress evaluation.' },
];

/** No Target is not here: whether this page shows it is an open question on
 *  DELTA-1221. Its icon is status-no-target.png (ArcGIS 6e3e6accbcb14d4b956c9ef888527da8). */
export const STATUS_SET: Classification<Exclude<StatusLabel, 'No Target'>>[] = [
  { label: 'Target Met', color: 'var(--ps-info-class-green)', icon: `${ICONS}/status-target-met.png`, arcgisItem: '8b7f6541ccd04c23b1207116ebe54744', definition: 'Indicator has met the recovery target.' },
  { label: 'On Track', color: 'var(--ps-info-class-green)', icon: `${ICONS}/status-on-track.png`, arcgisItem: '5d51f3e7f7304c01a1f7f0d399fac2d7', definition: 'Indicator is on track to meet the recovery target.' },
  { label: 'Off Track', color: 'var(--ps-info-class-yellow)', icon: `${ICONS}/status-off-track.png`, arcgisItem: 'fdaa0cf47792407b8ce66c0384429710', definition: 'Indicator is not on track to meet the recovery target.' },
  { label: 'Target Not Met', color: 'var(--ps-info-class-red)', icon: `${ICONS}/status-target-not-met.png`, arcgisItem: '436a9d9d7a5149ebbb16ff4edd7f3671', definition: 'Indicator did not meet the recovery target.' },
  { label: 'Limited Data', color: 'var(--ps-info-class-gray)', icon: `${ICONS}/status-limited-data.png`, arcgisItem: 'ddd95a67ecb84e1a891ffd9c7543aa5b', definition: 'Indicator does not have enough data or there are no data at all to allow a status evaluation.' },
];

// ── Placeholder assignments ───────────────────────────────────────────────
// PSP reassigns every indicator around the end of January 2027. Until then,
// indicators on a retired value (Mixed Results, No Trend; Near Or At Target,
// Below Target) carry an invented new one, keyed by indicator name.
const TREND_PLACEHOLDER: Record<string, TrendLabel> = {
  'Exposure to impaired air quality': 'Variable Over Time',
  'Index of Vulnerability for Elevated Nitrates in Groundwater': 'Variable By Area',
  'Nitrate concentration in source water': 'Stable',
  'Bivalve harvest for personal use': 'Variable Over Time',
  'Locally harvestable foods': 'Stable',
  'Condition of swimming beaches': 'Variable By Area',
  'Nature-based recreation': 'Stable',
  'Nature-based work': 'Stable',
  'Participation in cultural practices': 'Stable',
  'Employment in natural resource industries': 'Variable Over Time',
  'Natural resource industry output': 'Variable Over Time',
  'Percent of employment in natural resource industries': 'Stable',
  'Good Governance Index': 'Stable',
  'Overall life satisfaction': 'Stable',
  'Psychological Wellbeing Index': 'Stable',
  'Sense of Place Index': 'Stable',
  'Engagement in stewardship activities': 'Stable',
  'Abundance of marine bird populations': 'Variable By Area',
  'Biomass of spawning Pacific Herring': 'Variable By Area',
  'Abundance and biomass of benthic marine invertebrates': 'Variable By Area',
  'Abundance and biomass of groundfish': 'Variable Over Time',
  'Number of natural-origin Chinook salmon on spawning grounds': 'Poor, Not Improving',
  'Number of natural-origin coho salmon on spawning grounds': 'Variable Over Time',
  'Number of natural-origin Puget Sound steelhead on spawning grounds': 'Poor, Not Improving',
  'Annual average zooplankton biomass': 'Variable Over Time',
  'Seasonal average zooplankton biomass': 'Variable Over Time',
  'Zooplankton Index': 'Stable',
  'Eelgrass Area': 'Stable',
  'Feeder bluffs in functional condition': 'Stable',
  'Short and long-term change at eelgrass sites': 'Variable By Area',
  Sediment: 'Variable By Area',
  'Sediment Chemistry Index': 'Stable',
  'Contaminants in English sole': 'Variable By Area',
};
// Target Met has no indicators here, so the page leaves it out.
const STATUS_PLACEHOLDER: Record<string, StatusLabel> = {
  'Condition of swimming beaches': 'On Track',
  'Area of harvestable shellfish beds': 'Off Track',
  'Number of Southern Resident killer whales': 'Target Not Met',
  'Number of natural-origin Chinook salmon on spawning grounds': 'Target Not Met',
  'Short and long-term change at eelgrass sites': 'Off Track',
  'Contaminants in adult salmon': 'Limited Data',
  'Contaminants in English sole': 'Off Track',
  'Contaminants in juvenile salmon': 'Limited Data',
  'Contaminants in Pacific herring': 'On Track',
};

export interface ClassifiedIndicator {
  name: string;
  href: string;
  progress: TrendLabel;
  targetStatus?: StatusLabel;
}
export interface ClassifiedGoal extends Omit<GoalDetail, 'vitalSigns'> {
  vitalSigns: { name: string; href: string; indicators: ClassifiedIndicator[] }[];
}

/** The goal data on the new set. Values that carry over keep their assignment. */
export const classifyGoals = (goals: GoalDetail[]): ClassifiedGoal[] =>
  goals.map((goal) => ({
    ...goal,
    vitalSigns: goal.vitalSigns.map((vsign) => ({
      ...vsign,
      indicators: vsign.indicators.map(({ name, href, progress, targetStatus }) => {
        const retired = progress === 'Mixed Results' || progress === 'No Trend';
        const trend = retired ? TREND_PLACEHOLDER[name] : progress;
        const status = targetStatus && STATUS_PLACEHOLDER[name];
        if (!trend || (targetStatus && !status)) throw new Error(`No new classification for "${name}"`);
        return { name, href, progress: trend, targetStatus: status };
      }),
    })),
  }));
