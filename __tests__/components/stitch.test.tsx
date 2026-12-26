import { expect, it } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { simulationCopy } from '@/i18n/simulation';
import { globalRegistry, registerAllSimulations } from '@/simulations';
import { SimulationResult } from '@/components/simulation/SimulationResult';
import ExploreView from '@/components/explore/ExploreView';

registerAllSimulations();

it('keeps the engine contract intact across localized simulation descriptions', () => {
  for (const { metadata } of globalRegistry.list()) {
    const vi = simulationCopy(metadata, 'vi');
    expect(vi.name).not.toBe(metadata.name);
    expect(vi.assumptions).toHaveLength(metadata.assumptions.length);
    expect(vi.limitations).toHaveLength(metadata.limitations.length);
    expect(vi.safetyNotes?.length).toBe(metadata.safetyNotes?.length);
    expect(vi.defaults).toBe(metadata.defaults);
    expect(vi.validInputRanges).toBe(metadata.validInputRanges);
    expect(simulationCopy(metadata, 'en')).toBe(metadata);
  }
});

it('renders sample points only for a non-degenerate projectile trajectory', () => {
  const metadata = globalRegistry.get('physics.projectile')!.metadata;
  const render = (trajectory: unknown) =>
    renderToStaticMarkup(<SimulationResult metadata={metadata} result={{ trajectory }} />);
  expect(render([])).not.toContain('<polyline');
  expect(
    render([
      { x: 0, y: 0 },
      { x: 1, y: 0 },
    ]),
  ).not.toContain('<polyline');
  expect(
    render([
      { x: 0, y: 0 },
      { x: 1, y: 2 },
      { x: 2, y: 0 },
    ]),
  ).toContain('55,196 253.5,24 452,196');
});

it('exposes search and all registry links on initial discovery', () => {
  const html = renderToStaticMarkup(<ExploreView />);
  expect(html).toContain('type="search"');
  for (const sim of globalRegistry.list()) expect(html).toContain('href="/lab/' + sim.id + '"');
});
