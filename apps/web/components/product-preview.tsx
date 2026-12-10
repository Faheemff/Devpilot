"use client";

import { useState } from "react";

const views = ["Architecture", "Code map", "Dependencies"] as const;
type PreviewView = (typeof views)[number];

const viewContent: Record<PreviewView, { title: string; subtitle: string; nodes: string[] }> = {
  Architecture: {
    title: "System map",
    subtitle: "Explore services and their connections",
    nodes: ["Web app", "API service", "PostgreSQL"],
  },
  "Code map": {
    title: "Code map",
    subtitle: "Trace a request through the application",
    nodes: ["Route", "Service", "Data layer"],
  },
  Dependencies: {
    title: "Dependency map",
    subtitle: "See how packages relate to each other",
    nodes: ["Application", "Shared package", "Database"],
  },
};

export function ProductPreview() {
  const [view, setView] = useState<PreviewView>("Architecture");
  const current = viewContent[view];

  return (
    <section className="product-preview" aria-label="Illustrative product interface preview">
      <div className="preview-topbar">
        <div className="window-controls" aria-hidden="true">
          <span className="window-control window-control--close" />
          <span className="window-control window-control--minimize" />
          <span className="window-control window-control--maximize" />
        </div>
        <span>workspace / project map</span>
        <span aria-hidden="true">···</span>
      </div>
      <div className="preview-workspace">
        <aside className="preview-sidebar" aria-hidden="true">
          <strong>Workspace</strong>
          <div className="side-item selected">
            <span className="side-glyph" />
            Explore
          </div>
          <div className="side-item">
            <span className="side-glyph" />
            Search
          </div>
          <div className="side-item">
            <span className="side-glyph" />
            Activity
          </div>
          <div className="side-item">
            <span className="side-glyph" />
            Settings
          </div>
        </aside>
        <div className="preview-main">
          <div className="preview-heading">
            <div>
              <h2>{current.title}</h2>
              <p>{current.subtitle}</p>
            </div>
            <span className="preview-pill">Concept preview</span>
          </div>
          <fieldset className="preview-tabs">
            <legend className="sr-only">Choose an illustrative preview</legend>
            {views.map((item) => (
              <button
                key={item}
                className={`preview-tab${view === item ? " active" : ""}`}
                type="button"
                aria-pressed={view === item}
                onClick={() => setView(item)}
              >
                {item}
              </button>
            ))}
          </fieldset>
          <div
            className="graph-area"
            role="img"
            aria-label={`${view} concept diagram`}
            aria-live="polite"
          >
            <svg
              className="graph-lines"
              viewBox="0 0 400 200"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path d="M105 55 C155 55 190 100 255 100" />
              <path d="M255 108 C215 135 165 158 120 158" />
            </svg>
            <div className="graph-node node-web">
              <span className="node-dot" />
              {current.nodes[0]}
            </div>
            <div className="graph-node node-api">
              <span className="node-dot" />
              {current.nodes[1]}
            </div>
            <div className="graph-node node-db">
              <span className="node-dot" />
              {current.nodes[2]}
            </div>
          </div>
          <div className="preview-footnote">
            Illustrative only — no repository has been analyzed
          </div>
        </div>
      </div>
    </section>
  );
}
