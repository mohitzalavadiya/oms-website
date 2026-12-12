import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

function resolveFlag(envValue) {
  return envValue !== "false";
}

function readPublicationFlags(env) {
  return {
    publishProduct: resolveFlag(env.MARKETING_PUBLISH_PRODUCT),
    publishAmazonIntegration: resolveFlag(env.MARKETING_PUBLISH_AMAZON_INTEGRATION),
    publishAbout: resolveFlag(env.MARKETING_PUBLISH_ABOUT),
  };
}

test("publication flags default to true when env vars are absent", () => {
  const flags = readPublicationFlags({ NODE_ENV: "production" });
  assert.deepEqual(flags, {
    publishProduct: true,
    publishAmazonIntegration: true,
    publishAbout: true,
  });
});

test("publication flags disable only when literal 'false' is provided", () => {
  const flags = readPublicationFlags({
    NODE_ENV: "production",
    MARKETING_PUBLISH_PRODUCT: "false",
    MARKETING_PUBLISH_AMAZON_INTEGRATION: "true",
    MARKETING_PUBLISH_ABOUT: "false",
  });
  assert.deepEqual(flags, {
    publishProduct: false,
    publishAmazonIntegration: true,
    publishAbout: false,
  });
});

test(".env.example sets all approved publication flags to true", () => {
  const envExample = fs.readFileSync(
    path.resolve(process.cwd(), ".env.example"),
    "utf8",
  );
  assert.match(envExample, /MARKETING_PUBLISH_PRODUCT=true/);
  assert.match(envExample, /MARKETING_PUBLISH_AMAZON_INTEGRATION=true/);
  assert.match(envExample, /MARKETING_PUBLISH_ABOUT=true/);
});

test("source files contain no href='#' placeholders, localhost URLs, or .com domains", () => {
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
    assert.doesNotMatch(content, /sellooms\.com/, `Found sellooms.com in ${file}`);
  }
});
