export type ValueOptions = number | string | boolean;

export type ArrayOptions = ValueOptions[];

export type OptionsValue = ValueOptions | ArrayOptions;

export type Options = {
  [key: string]: OptionsValue;
};

const isValueType = (field: any) => {
  return (
    typeof field === 'string' ||
    typeof field === 'number' ||
    typeof field === 'boolean'
  );
};

export const optionify = (options: Options) => {
  const results = [];

  for (const key of Object.keys(options)) {
    const value = options[key];

    if (isValueType(value)) {
      results.push(`${key}=${encodeURIComponent(value)}`);
      continue;
    }

    if (Array.isArray(value)) {
      for (const element of value) {
        if (!isValueType(element)) {
          console.warn(
            `Cannot process array of non-value type elements for key ${key}`
          );
          continue;
        }

        results.push(`${key}=${encodeURIComponent(element)}`);
      }

      continue;
    }

    console.warn(
      `Cannot build options for field of type ${key} === typeof ${typeof value}`
    );
  }

  if (!results) {
    return '';
  }

  return '?' + results.join('&');
};

export const fetchAndCheck = async (url: string, requestInit?: RequestInit) => {
  const response = await fetch(url, requestInit);

  await assertOk(response);

  return response;
};

export const assertOk = async (response: Response) => {
  if (response.ok) {
    return;
  }

  const responseMessage = (await response.text()) || '';

  const errorMessage = `HTTP request to ${response.url} failed with status code ${response.status} ${responseMessage}`;

  throw new Error(errorMessage);
};
