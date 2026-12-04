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
  ["/contact", "Contact the shop"],
  ["/appointment", "Tell us what your vehicle needs."],
  ["/form.html", "Tell us what your vehicle needs."],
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
  assert.ok(markup.includes("not a confirmed appointment"));
  assert.ok(markup.includes('title="Midway Tire and Auto Center service request form"'));
});

test("home page features the supplied five-star Google review links", () => {
  const markup = renderRoute("/");
  assert.ok(markup.includes("What customers are saying"));
  assert.ok(markup.includes("They are so dedicated to their clients."));
  assert.ok(markup.includes("Emily Bzdega"));
  assert.ok(markup.includes("Felix Mensah"));
  assert.equal((markup.match(/class="featured-review-card"/g) ?? []).length, 2);
  assert.equal((markup.match(/aria-label="5 out of 5 stars"/g) ?? []).length, 2);
  assert.equal((markup.match(/>Read more <svg/g) ?? []).length, 2);
  assert.ok(markup.includes("https://maps.app.goo.gl/bD5Hvdb8ft6Dz5jY9"));
  assert.ok(markup.includes("https://maps.app.goo.gl/tG3pCVaUR5uvSxwW6"));
});

test("unknown paths render the not-found page rather than homepage content", () => {
  const markup = renderRoute("/not-a-page");
  assert.ok(markup.includes("Page not found"));
  assert.ok(!markup.includes("Tires and auto service"));
});

test("reviews are featured on the homepage, not a separate route or navigation item", () => {
  const markup = renderRoute("/reviews");
  assert.ok(markup.includes("Page not found"));
  assert.ok(!markup.includes('href="/reviews"'));
  assert.ok(!markup.includes(">Reviews</a>"));
});
