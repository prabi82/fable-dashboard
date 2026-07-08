#!/usr/bin/env node
/**
 * Deterministic structure roll for fable-dashboard.
 * Usage: node scripts/roll.mjs "Client Name" [--append]
 *
 * Seed = sum of char codes of client name. Each axis uses a prime offset
 * to decorrelate picks. Collisions against the last 3 registry entries
 * bump the pick by +1 (mod N) per collision.
 */

import { readFileSync, writeFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');

const AXES = [
  { key: 'login', offset: 0, n: 8, labels: [
    'split-brand-left', 'split-brand-right', 'centered-card-texture',
    'full-bleed-floating-form', 'terminal-minimal', 'two-step-email-first',
    'data-teaser-glass', 'bottom-sheet-mobile-first'
  ]},
  { key: 'shell', offset: 11, n: 6, labels: [
    'fixed-left-sidebar', 'icon-rail-expandable', 'top-nav-only',
    'top-plus-contextual-bar', 'command-palette-minimal', 'hybrid-top-brand-left-modules'
  ]},
  { key: 'grid', offset: 23, n: 6, labels: [
    'asymmetric-bento', 'uniform-card-grid', 'single-column-feed',
    'split-main-inspector', 'tab-per-module', 'masonry-stats'
  ]},
  { key: 'heroWidget', offset: 37, n: 6, labels: [
    'oversized-primary-kpi', 'chart-first', 'activity-timeline',
    'actionable-task-list', 'greeting-quick-actions', 'live-status-board'
  ]},
  { key: 'dataviz', offset: 53, n: 5, labels: [
    'hairline-line', 'filled-area-soft', 'bar-column-solid',
    'sparkline-dense', 'big-number-minimal'
  ]},
  { key: 'table', offset: 71, n: 5, labels: [
    'zebra-minimal', 'row-cards', 'dense-hairline-grid',
    'expandable-rows', 'borderless-strong-header'
  ]},
  { key: 'colorMode', offset: 89, n: 4, labels: [
    'light', 'dark', 'light-with-dark-sidebar', 'switchable-light-default'
  ]},
  { key: 'density', offset: 101, n: 3, labels: [
    'comfortable', 'compact', 'spacious'
  ]},
  { key: 'type', offset: 113, n: 8, labels: [
    'geist-mono-pair', 'ibm-plex-sans-mono', 'outfit-plex-mono',
    'work-sans-space-mono', 'archivo-jetbrains-mono', 'dm-sans-dm-mono',
    'source-sans-source-code', 'instrument-sans-fira-code'
  ]},
  { key: 'radius', offset: 127, n: 4, labels: [
    'sharp-0', 'subtle-6', 'rounded-12', 'mixed-cards-round-inputs-sharp'
  ]},
  { key: 'sidebar', offset: 139, n: 5, labels: [
    'flat-labels', 'icon-plus-label', 'grouped-sections-kickers',
    'user-card-top', 'brand-block-bottom'
  ]},
  { key: 'emptyState', offset: 151, n: 4, labels: [
    'typographic', 'subtle-line-art', 'data-ghost-skeleton', 'action-first-cta'
  ]},
];

function seedFromName(name) {
  return [...name].reduce((sum, c) => sum + c.charCodeAt(0), 0);
}

function roll(seed, offset, n) {
  return ((seed + offset) % n + n) % n;
}

function loadRegistry() {
  try {
    return JSON.parse(readFileSync(join(ROOT, 'registry.json'), 'utf8'));
  } catch {
    return { version: 1, projects: [] };
  }
}

function resolveCollisions(seed, recent) {
  const result = {};
  const overrides = [];
  for (const axis of AXES) {
    let pick = roll(seed, axis.offset, axis.n);
    let attempts = 0;
    while (recent.some(p => p[axis.key] === pick) && attempts < axis.n) {
      pick = (pick + 1) % axis.n;
      attempts++;
    }
    if (attempts > 0) overrides.push(`${axis.key}: bumped +${attempts} (collision)`);
    result[axis.key] = pick;
    result[`${axis.key}Label`] = axis.labels[pick];
  }
  return { result, overrides };
}

function main() {
  const args = process.argv.slice(2).filter(a => a !== '--append');
  const append = process.argv.includes('--append');
  const clientName = args.join(' ').trim();

  if (!clientName) {
    console.error('Usage: node scripts/roll.mjs "Client Name" [--append]');
    process.exit(1);
  }

  const seed = seedFromName(clientName);
  const registry = loadRegistry();
  const recent = registry.projects.slice(-3);
  const { result, overrides } = resolveCollisions(seed, recent);

  console.log(`Client: ${clientName}`);
  console.log(`Seed: ${seed}`);
  console.log('');
  console.log('Dashboard roll:');
  for (const axis of AXES) {
    console.log(`  ${axis.key}=${result[axis.key]} (${result[`${axis.key}Label`]})`);
  }
  console.log('');
  console.log('Brief line:');
  console.log('Dashboard roll: ' + AXES.map(a => `${a.key}=${result[a.key]}`).join(', '));

  if (overrides.length) {
    console.log('');
    console.log('Overrides:');
    overrides.forEach(o => console.log(`  - ${o}`));
  }
  if (recent.length) {
    console.log('');
    console.log('Compared against:', recent.map(p => p.client).join(', '));
  }

  if (append) {
    registry.projects.push({
      client: clientName,
      date: new Date().toISOString().slice(0, 10),
      industry: 'pending',
      ...Object.fromEntries(AXES.map(a => [a.key, result[a.key]])),
      paletteFamily: 'pending',
      notes: overrides.join('; ') || '',
    });
    writeFileSync(join(ROOT, 'registry.json'), JSON.stringify(registry, null, 2) + '\n');
    console.log('');
    console.log('Appended to registry.json');
  }
}

main();
