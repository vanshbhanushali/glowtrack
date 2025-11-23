import { DailyRoutine, RoutineType, StepType, ProductStep } from './types';

// Helper to create steps
const createStep = (id: string, name: string, type: StepType, category: ProductStep['category'], instructions?: string): ProductStep => ({
  id, name, type, category, instructions
});

// Common AM Routine (Usually consistent)
const BASE_AM: ProductStep[] = [
  createStep('am_cleanse', 'Gentle Water Cleanser', StepType.CLEANSER, 'core', 'Wash face with lukewarm water.'),
  createStep('am_vitc', 'Vitamin C Serum', StepType.SERUM, 'active', 'Apply to dry skin for antioxidant protection.'),
  createStep('am_moist', 'Lightweight Moisturizer', StepType.MOISTURIZER, 'core', 'Lock in hydration.'),
  createStep('am_spf', 'SPF 50+', StepType.SPF, 'protect', 'Apply generously as the final step.')
];

export const SKINCARE_SCHEDULE: DailyRoutine[] = [
  {
    dayOfWeek: 'Monday',
    focus: 'Exfoliation Night (Resurfacing)',
    am: BASE_AM,
    pm: [
      createStep('pm_cleanse_1', 'Oil Cleanser', StepType.CLEANSER, 'core', 'Remove makeup and sunscreen.'),
      createStep('pm_cleanse_2', 'Foam Cleanser', StepType.CLEANSER, 'core', 'Clean skin thoroughly.'),
      createStep('pm_exfoliate', 'AHA/BHA Solution', StepType.EXFOLIANT, 'active', 'Apply evenly. Do not rinse unless specified.'),
      createStep('pm_moist', 'Rich Night Cream', StepType.MOISTURIZER, 'recover', 'Wait 2 mins after acid, then moisturize.')
    ]
  },
  {
    dayOfWeek: 'Tuesday',
    focus: 'Retinoid Night (Cell Turnover)',
    am: BASE_AM,
    pm: [
      createStep('pm_cleanse_1', 'Oil Cleanser', StepType.CLEANSER, 'core'),
      createStep('pm_cleanse_2', 'Gentle Cleanser', StepType.CLEANSER, 'core'),
      createStep('pm_retinol', 'Retinol 0.5% / Tretinoin', StepType.TREATMENT, 'active', 'Apply a pea-sized amount to dry skin.'),
      createStep('pm_sandwich', 'Barrier Cream', StepType.MOISTURIZER, 'recover', 'Sandwich method if sensitive.')
    ]
  },
  {
    dayOfWeek: 'Wednesday',
    focus: 'Recovery & Hydration',
    am: BASE_AM,
    pm: [
      createStep('pm_cleanse_1', 'Balm Cleanser', StepType.CLEANSER, 'core'),
      createStep('pm_essence', 'Hydrating Essence', StepType.TONER, 'recover'),
      createStep('pm_serum', 'Hyaluronic Acid', StepType.SERUM, 'recover', 'Apply to damp skin.'),
      createStep('pm_moist', 'Ceramide Moisturizer', StepType.MOISTURIZER, 'recover')
    ]
  },
  {
    dayOfWeek: 'Thursday',
    focus: 'Retinoid Night (Cell Turnover)',
    am: BASE_AM,
    pm: [
      createStep('pm_cleanse_1', 'Oil Cleanser', StepType.CLEANSER, 'core'),
      createStep('pm_cleanse_2', 'Gentle Cleanser', StepType.CLEANSER, 'core'),
      createStep('pm_retinol', 'Retinol 0.5% / Tretinoin', StepType.TREATMENT, 'active', 'Apply a pea-sized amount.'),
      createStep('pm_moist', 'Night Cream', StepType.MOISTURIZER, 'recover')
    ]
  },
  {
    dayOfWeek: 'Friday',
    focus: 'Recovery & Repair',
    am: BASE_AM,
    pm: [
      createStep('pm_cleanse_1', 'Gentle Cleanser', StepType.CLEANSER, 'core'),
      createStep('pm_serum', 'Peptide Serum', StepType.SERUM, 'recover'),
      createStep('pm_moist', 'Barrier Repair Cream', StepType.MOISTURIZER, 'recover'),
      createStep('pm_oil', 'Rosehip Oil', StepType.TREATMENT, 'recover', 'Seal everything in.')
    ]
  },
  {
    dayOfWeek: 'Saturday',
    focus: 'Self-Care / Masking',
    am: BASE_AM,
    pm: [
      createStep('pm_cleanse_1', 'Double Cleanse', StepType.CLEANSER, 'core'),
      createStep('pm_mask', 'Clay Mask or Hydrating Mask', StepType.MASK, 'active', 'Use for 10-15 minutes.'),
      createStep('pm_toner', 'Soothing Toner', StepType.TONER, 'recover'),
      createStep('pm_moist', 'Gel Moisturizer', StepType.MOISTURIZER, 'core')
    ]
  },
  {
    dayOfWeek: 'Sunday',
    focus: 'Deep Hydration (Slugging)',
    am: BASE_AM,
    pm: [
      createStep('pm_cleanse_1', 'Milky Cleanser', StepType.CLEANSER, 'core'),
      createStep('pm_serum', 'Niacinamide + Zinc', StepType.SERUM, 'active'),
      createStep('pm_moist', 'Thick Moisturizer', StepType.MOISTURIZER, 'recover'),
      createStep('pm_slug', 'Occlusive Balm (Petrolatum)', StepType.TREATMENT, 'recover', 'Apply thin layer to lock moisture (Slugging).')
    ]
  }
];
