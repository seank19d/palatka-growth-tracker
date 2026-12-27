/**
 * Map pins taken from Putnam County parcel centroids. The address checker measures
 * distance from these, so a pin has to sit on the project's own parcels.
 */
export const PROJECT_PINS = {
  "alford-farms": { lat: 29.6755, lng: -81.5785 },
  "american-gardens": { lat: 29.6794, lng: -81.5967 },
  "b-and-r-east-palatka-pud": { lat: 29.6601, lng: -81.6045 },
  "beverlys-crossing": { lat: 29.6076, lng: -81.7 },
  "collection-at-palatka": { lat: 29.6363, lng: -81.6566 },
  "fairway-estates": { lat: 29.6276, lng: -81.6501 },
  "fulwood-wright-east-river": { lat: 29.6718, lng: -81.6157 },
  "gilbert-road-tract": { lat: 29.6303, lng: -81.5583 },
  "interlachen-lakes": { lat: 29.6526, lng: -81.8635 },
} as const;
