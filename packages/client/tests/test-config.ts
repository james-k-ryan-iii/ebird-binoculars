export const getApiKey = () => {
  const key = process.env.EBIRD_API_KEY;
  if (!key) throw new Error('EBIRD_API_KEY environment variable is required');
  return key;
};
