export type OpenMeteoQueryParams = Record<string, string | number | boolean>

export async function fetchFromOpenMeteo<T>(
  baseUrl: string,
  path: string,
  params: OpenMeteoQueryParams = {},
): Promise<T> {
  const url = new URL(path, baseUrl)
  for (const [key, value] of Object.entries(params)) {
    url.searchParams.set(key, String(value))
  }

  const response = await fetch(url.toString())

  if (!response.ok) {
    throw new Error(
      `Open-Meteo request failed: ${response.status} ${response.statusText}`,
    )
  }

  return response.json() as Promise<T>
}
