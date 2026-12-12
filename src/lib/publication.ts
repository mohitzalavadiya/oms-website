export interface MarketingPublicationFlags {
  publishProduct: boolean;
  publishAmazonIntegration: boolean;
  publishAbout: boolean;
}

function resolveFlag(envValue: string | undefined, isDevPreview: boolean): boolean {
  if (isDevPreview) {
    return envValue !== "false";
  }
  return envValue === "true";
}

/**
 * Reads server-side publication flags from environment variables.
 * Production (NODE_ENV !== "development") is strictly fail-closed:
 * only the literal string "true" enables optional gated pages.
 * In local development (npm run dev), gated pages are previewable
 * unless explicitly set to "false".
 */
export function getMarketingPublicationFlags(
  env: Record<string, string | undefined> = process.env,
): MarketingPublicationFlags {
  const isDevPreview = env.NODE_ENV === "development";
  return {
    publishProduct: resolveFlag(env.MARKETING_PUBLISH_PRODUCT, isDevPreview),
    publishAmazonIntegration: resolveFlag(
      env.MARKETING_PUBLISH_AMAZON_INTEGRATION,
      isDevPreview,
    ),
    publishAbout: resolveFlag(env.MARKETING_PUBLISH_ABOUT, isDevPreview),
  };
}
