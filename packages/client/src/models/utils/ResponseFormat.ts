export const ResponseFormats = {
  JSON: 'json',
  CSV: 'csv',
} as const;

export type ResponseFormat =
  (typeof ResponseFormats)[keyof typeof ResponseFormats];
