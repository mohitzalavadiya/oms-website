export interface MarketingPublicationFlags {
  publishProduct: boolean;
  publishAmazonIntegration: boolean;
  publishAbout: boolean;
}

function resolveFlag(envValue: string | undefined): boolean {
  return envValue !== "false";
}

/**
 * Reads server-side publication flags from environment variables.
 * All approved public pages (Product, Amazon Integration, About) are enabled
 * by default across local and production environments unless explicitly
 * disabled with "false".
 */
export function getMarketingPublicationFlags(
  env: Record<string, string | undefined> = process.env,
): MarketingPublicationFlags {
  return {
    publishProduct: resolveFlag(env.MARKETING_PUBLISH_PRODUCT),
    publishAmazonIntegration: resolveFlag(env.MARKETING_PUBLISH_AMAZON_INTEGRATION),
    publishAbout: resolveFlag(env.MARKETING_PUBLISH_ABOUT),
  };
}
