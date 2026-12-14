export type SignatureCursorProfile = {
  enabled: boolean;
  cursorSize: number;
  glowIntensity: number;
  plasmaIntensity: number;
  maxTrailLength: number;
  trailSamples: number;
  spotlightIntensity: number;
};

export const signatureCursorProfiles = {
  studio: {
    enabled: true,
    cursorSize: 5.5,
    glowIntensity: .38,
    plasmaIntensity: .92,
    maxTrailLength: 118,
    trailSamples: 24,
    spotlightIntensity: .085,
  },
  consulting: {
    enabled: true,
    cursorSize: 5,
    glowIntensity: .22,
    plasmaIntensity: .24,
    maxTrailLength: 58,
    trailSamples: 12,
    spotlightIntensity: .035,
  },
} as const satisfies Record<string, SignatureCursorProfile>;
