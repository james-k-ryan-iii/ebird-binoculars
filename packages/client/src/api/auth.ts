export const getAuthHeaders = (apiToken: string) => ({
  'X-eBirdApiToken': apiToken,
});
