const ENVIRONMENT_VAR = 'EBIRD_API_KEY';

export const getApiKey = async () => {
  const environmentKey = process.env[ENVIRONMENT_VAR];
  if (!environmentKey) {
    throw new Error(
      'Could not find an eBird API key, be sure to set the EBIRD_API_KEY environment variable!'
    );
  }

  return environmentKey;
};
