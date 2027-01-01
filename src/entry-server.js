// Build-time only: bundled by scripts/prerender.js, never shipped to visitors.
import React from "react";
import { Writable } from "stream";
import { renderToPipeableStream } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import App from "./App";

export * from "./site";

export const render = (url) =>
  new Promise((resolve, reject) => {
    let html = "";
    const sink = new Writable({
      write(chunk, _encoding, done) { html += chunk; done(); },
      final(done) { resolve(html); done(); },
    });
    const { pipe } = renderToPipeableStream(
      <React.StrictMode>
        <StaticRouter location={url}>
          <App />
        </StaticRouter>
      </React.StrictMode>,
      { onAllReady: () => pipe(sink), onError: reject }
    );
  });
