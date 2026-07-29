import { describe, it, expect, afterEach, vi } from 'vitest';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { PlayerDetailContent } from '../components/PlayerDetailContent';
import { AppFooter } from '../components/AppFooter';
import { TermsModal } from '../components/TermsModal';
import type { Player } from '../types';

afterEach(cleanup);

const basePlayer: Player = {
  sleeper_player_id: '4984',
  playerName: 'Josh Allen',
  position: 'QB',
  team: 'BUF',
  ktc: {},
  news: [
    { source: 'tank01', headline: 'Allen questionable for Sunday', url: 'https://ex.com/a',
      published_at: '2026-07-20T00:00:00Z' },
  ],
  injury_report: {
    source: 'nflverse', season: '2025', week: 5,
    report_status: 'Questionable', report_primary_injury: 'Shoulder',
    practice_status: 'Limited Participation in Practice',
  },
};

describe('PlayerDetailContent — news + official injury', () => {
  it('renders the NFL injury report and a linked news headline (modal layout)', () => {
    render(
      <PlayerDetailContent player={basePlayer} bundleSeason='2026' leagueSeason='2026' />
    );
    expect(screen.getByText(/NFL report/)).toBeTruthy();
    expect(screen.getByText(/Questionable — Shoulder/)).toBeTruthy();

    const link = screen.getByText('Allen questionable for Sunday') as HTMLAnchorElement;
    expect(link.tagName).toBe('A');
    expect(link.getAttribute('href')).toBe('https://ex.com/a');
    // theme-colored link, not the global purple <a>
    expect(link.className).toContain('text-primary-light');
  });

  it('renders news + report in the compact roster-expand layout', () => {
    render(
      <PlayerDetailContent player={basePlayer} bundleSeason='2026' leagueSeason='2026' compact />
    );
    expect(screen.getByText('News')).toBeTruthy();
    expect(screen.getByText('Allen questionable for Sunday')).toBeTruthy();
    expect(screen.getByText(/Questionable — Shoulder/)).toBeTruthy();
  });
});

describe('AppFooter', () => {
  it('renders data-source credits and a Terms button that fires onOpenTerms', () => {
    const onOpenTerms = vi.fn();
    render(<AppFooter leagueName='My League' leagueId='123' onOpenTerms={onOpenTerms} />);

    expect(screen.getByText('KeepTradeCut').closest('a')?.getAttribute('href'))
      .toBe('https://keeptradecut.com/');
    expect(screen.getByText('nflverse')).toBeTruthy();
    expect(screen.getByText('Tank01')).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: /Terms & Conditions/i }));
    expect(onOpenTerms).toHaveBeenCalledOnce();
  });
});

describe('TermsModal', () => {
  it('states no affiliation and lists source attribution', () => {
    render(<TermsModal onClose={() => {}} />);
    expect(screen.getByText(/not affiliated with/i)).toBeTruthy();
    expect(screen.getByText(/No warranty/i)).toBeTruthy();
    expect(screen.getByText('FantasyCalc')).toBeTruthy();
  });
});
