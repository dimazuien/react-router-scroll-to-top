import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { before, describe, it } from 'node:test';

import { createElement } from 'react';
import { renderToString } from 'react-dom/server';

// The source's types stand in for those of the build, which only `pnpm build` writes.
type Package = typeof import('../src/index');
type Router = typeof import('react-router');

// A name in a variable, unlike a literal, doesn't make the type check resolve the build.
const NAME = 'react-router-scroll-to-top';
const require = createRequire(import.meta.url);

// Each format resolves through the package's own `exports`, as a consumer's import or require does,
// and loads React Router the same way.
const formats: Record<string, () => Promise<[Package, Router]>> = {
  ESM: () => Promise.all([import(NAME), import('react-router')]),
  CommonJS: async () => [require(NAME), require('react-router')],
};

describe('the built package', () => {
  before(() => {
    // Unlike the unit tests' jsdom, Node has no window.
    assert.equal(typeof window, 'undefined');
  });

  for (const [format, load] of Object.entries(formats)) {
    it(`imports and renders on the server as ${format}`, async () => {
      const [{ ScrollToTop, useScrollToTop }, { StaticRouter }] = await load();
      const Page = () => {
        useScrollToTop();

        return 'Hello, world!';
      };

      const html = renderToString(
        createElement(
          StaticRouter,
          { location: '/' },
          createElement(ScrollToTop, null, createElement(Page)),
        ),
      );

      assert.equal(html, 'Hello, world!');
    });
  }
});
