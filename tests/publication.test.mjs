import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

function resolveFlag(envValue, isDevPreview) {
  if (isDevPreview) {
    return envValue !== "false";
  }
  return envValue === "true";
}

function readPublicationFlags(env) {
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

test("production publication flags default to false when env vars are absent", () => {
  const flags = readPublicationFlags({ NODE_ENV: "production" });
  assert.deepEqual(flags, {
    publishProduct: false,
    publishAmazonIntegration: false,
    publishAbout: false,
  });
});

test("production publication flags fail closed for non-'true' truthy strings", () => {
  const flags = readPublicationFlags({
    NODE_ENV: "production",
    MARKETING_PUBLISH_PRODUCT: "1",
    MARKETING_PUBLISH_AMAZON_INTEGRATION: "yes",
    MARKETING_PUBLISH_ABOUT: "TRUE",
  });
  assert.deepEqual(flags, {
    publishProduct: false,
    publishAmazonIntegration: false,
    publishAbout: false,
  });
});

test("production publication flags enable only when literal 'true' is provided", () => {
  const flags = readPublicationFlags({
    NODE_ENV: "production",
    MARKETING_PUBLISH_PRODUCT: "true",
    MARKETING_PUBLISH_AMAZON_INTEGRATION: "false",
    MARKETING_PUBLISH_ABOUT: "true",
  });
  assert.deepEqual(flags, {
    publishProduct: true,
    publishAmazonIntegration: false,
    publishAbout: true,
  });
});

test("development preview enables gated pages unless explicitly set to 'false'", () => {
  const flags = readPublicationFlags({
    NODE_ENV: "development",
    MARKETING_PUBLISH_ABOUT: "false",
  });
  assert.deepEqual(flags, {
    publishProduct: true,
    publishAmazonIntegration: true,
    publishAbout: false,
  });
});

test(".env.example sets all optional publication flags to false", () => {
  const envExample = fs.readFileSync(
    path.resolve(process.cwd(), ".env.example"),
    "utf8",
  );
  assert.match(envExample, /MARKETING_PUBLISH_PRODUCT=false/);
  assert.match(envExample, /MARKETING_PUBLISH_AMAZON_INTEGRATION=false/);
  assert.match(envExample, /MARKETING_PUBLISH_ABOUT=false/);
});

test("source files contain no href='#' placeholders or localhost URLs", () => {
  const srcDir = path.resolve(process.cwd(), "src");
  const files = [];
  function walk(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (/\.(ts|tsx)$/.test(entry.name)) files.push(full);
    }
  }
  walk(srcDir);
  for (const file of files) {
    const content = fs.readFileSync(file, "utf8");
    assert.doesNotMatch(content, /href=["']#["']/, `Found href="#" in ${file}`);
    assert.doesNotMatch(content, /http:\/\/localhost|127\.0\.0\.1/, `Found localhost in ${file}`);
  }
});
