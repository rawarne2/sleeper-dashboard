import { describe, it, expect, afterEach } from 'vitest';
import { render, screen, cleanup } from '@testing-library/react';
import { RosterTable } from '../components/RosterTable';

afterEach(cleanup);

const props = {
  starters: [], bench: [], reserve: [], taxi: [],
  expandedPlayer: null, onPlayerClick: () => {}, playerOwnership: {},
  bundleSeason: '2026', leagueSeason: '2026', showRedraft: false,
};

describe('RosterTable projection header', () => {
  it('labels the weekly projection column with the research week', () => {
    render(<RosterTable {...props} researchWeek={8} />);
    expect(screen.getByText('WK 8')).toBeTruthy();
  });

  it('falls back to WK 1 without a research week', () => {
    render(<RosterTable {...props} researchWeek={null} />);
    expect(screen.getByText('WK 1')).toBeTruthy();
  });
});
