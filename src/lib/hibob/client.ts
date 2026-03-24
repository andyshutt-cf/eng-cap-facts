export function buildAuthHeader(): string {
  const serviceId = process.env.HIBOB_SERVICE_ID;
  const apiToken = process.env.HIBOB_API_TOKEN;

  if (!serviceId || !apiToken) {
    throw new Error(
      "Missing HIBOB_SERVICE_ID or HIBOB_API_TOKEN environment variables"
    );
  }

  const credentials = Buffer.from(`${serviceId}:${apiToken}`).toString(
    "base64"
  );
  return `Basic ${credentials}`;
}

export const HIBOB_BASE_URL = "https://api.hibob.com/v1";
