import React from 'react';
import { DATA_SOURCE_CREDITS } from '../dataSourceCredits';

const linkClass = 'text-primary-light hover:text-primary-main hover:underline';

interface AppFooterProps {
  leagueName?: string | null;
  leagueId?: string | null;
  onOpenTerms: () => void;
}

export const AppFooter: React.FC<AppFooterProps> = ({ leagueName, leagueId, onOpenTerms }) => (
  <footer className='mt-auto border-t border-line bg-surface-raised/70 px-3 py-4'>
    <div className='mx-auto flex max-w-4xl flex-col items-center gap-2 text-center'>
      <div className='text-sm text-gray-400'>
        Sleeper Dynasty League Dashboard
        {leagueName ? ` · ${leagueName}` : ''}
        {leagueId ? ` · ID: ${leagueId}` : ''}
      </div>

      <div className='flex flex-wrap items-center justify-center gap-x-1.5 gap-y-1 text-xs text-ink-mid'>
        <span className='text-ink-mid'>Data sources:</span>
        {DATA_SOURCE_CREDITS.map((s, i) => (
          <React.Fragment key={s.name}>
            <a href={s.url} target='_blank' rel='noopener noreferrer' className={linkClass} title={s.note}>
              {s.name}
            </a>
            {i < DATA_SOURCE_CREDITS.length - 1 && <span className='text-ink-dim'>·</span>}
          </React.Fragment>
        ))}
      </div>

      <div className='text-xs text-ink-mid'>
        Not affiliated with any data provider.{' '}
        <button type='button' onClick={onOpenTerms} className={linkClass}>
          Terms &amp; Conditions
        </button>
      </div>
    </div>
  </footer>
);
