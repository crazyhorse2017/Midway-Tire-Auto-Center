import assert from "node:assert/strict";
import { after, test } from "node:test";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import { createServer } from "vite";

const vite = await createServer({
  configFile: "./vite.config.ts",
  server: { middlewareMode: true },
  appType: "custom",
});
const { default: App } = await vite.ssrLoadModule("/src/App.tsx");

after(async () => {
  await vite.close();
});

function renderRoute(path) {
  return renderToStaticMarkup(
    React.createElement(
      MemoryRouter,
      { initialEntries: [path] },
      React.createElement(App),
    ),
  );
}

const routes = [
  ["/", "Tires and auto service"],
  ["/services", "Auto service in Rockville"],
  ["/tires", "Tire service information"],
  ["/about", "Midway Tire"],
  ["/reviews", "Read customer reviews"],
  ["/contact", "Contact the shop"],
  ["/appointment", "Send a service request"],
  ["/form.html", "Send a service request"],
];

for (const [path, expectedHeading] of routes) {
  test(`renders ${path}`, () => {
    const markup = renderRoute(path);
    assert.ok(markup.includes(expectedHeading));
    assert.ok(markup.includes('aria-label="Main navigation"'));
  });
}

test("appointment page retains the hosted provider and unconfirmed-request language", () => {
  const markup = renderRoute("/appointment");
  assert.ok(markup.includes("link.midwaytireofrockville.com/widget/form/SSJQXhkgPNIkbWGFAFLU"));
  assert.ok(markup.includes("does not confirm an appointment"));
  assert.ok(markup.includes('title="Midway Tire and Auto Center service request form"'));
});

test("unknown paths render the not-found page rather than homepage content", () => {
  const markup = renderRoute("/not-a-page");
  assert.ok(markup.includes("Page not found"));
  assert.ok(!markup.includes("Tires and auto service"));
});
