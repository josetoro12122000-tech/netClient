// This file is the single source of truth for internet plans.
// Edit this file to add, remove, or modify plans.
// The changes will be reflected automatically across the application.

import type { Plan } from './types';

export const internetPlans: Plan[] = [
  { id: 'plan1', name: 'Plan 10 Mb', price: 6 },
  { id: 'plan2', name: 'Plan 20 Mb', price: 8 },
  { id: 'plan3', name: 'Plan 30 Mb', price: 12 },
  { id: 'plan4', name: 'Plan 35 Mb', price: 15 },
];
