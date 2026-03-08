export const getApiKey = () => {
  const key = process.env['EBIRD_API_KEY'];
  
  if (!key) {
    throw new Error('Could not find eBird API key in `EBIRD_API_KEY`, set an environment variable key to continue');
  }

  return key;
}