export async function getRuntimeEnvironmentValue(name: "WORDPRESS_GRAPHQL_URL" | "PUBLIC_SITE_URL"): Promise<string | undefined> {
  const processValue = process.env[name];
  if (processValue) return processValue;

  try {
    const cloudflare = await import("cloudflare:workers");
    return cloudflare.env?.[name];
  } catch {
    return undefined;
  }
}
