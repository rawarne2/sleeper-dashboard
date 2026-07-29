import React from 'react';
import { XMarkIcon } from '@heroicons/react/24/outline';
import { DATA_SOURCE_CREDITS, CONTACT_EMAIL } from '../dataSourceCredits';

const linkClass = 'text-primary-light hover:text-primary-main hover:underline';

export const TermsModal: React.FC<{ onClose: () => void }> = ({ onClose }) => (
  <div
    className='fixed inset-0 z-9999 flex items-center justify-center p-4 bg-black/60'
    onClick={onClose}
  >
    <div
      className='relative bg-[#0d1e2e] border border-white/10 rounded-xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto p-5'
      onClick={(e) => e.stopPropagation()}
    >
      <button
        className='btn-ghost absolute top-3 right-3 text-gray-400 hover:text-white'
        onClick={onClose}
        aria-label='Close terms'
      >
        <XMarkIcon className='w-5 h-5' />
      </button>

      <h2 className='text-base sm:text-lg font-bold text-white mb-4'>Terms &amp; Conditions</h2>

      <div className='space-y-4 text-sm text-gray-300'>
        <p>
          This is a personal, non-commercial dynasty fantasy football dashboard, used privately
          by the owner&apos;s league. It is not sold, monetized, or operated as a business.
        </p>

        <section>
          <h3 className='text-xs font-semibold uppercase tracking-wider text-gray-400 mb-1.5'>
            No affiliation
          </h3>
          <p>
            This project is not affiliated with, endorsed by, or sponsored by Sleeper,
            KeepTradeCut (Jarkley LLC), FantasyCalc, nflverse, or Tank01. All team names,
            logos, trademarks, and data belong to their respective owners.
          </p>
        </section>

        <section>
          <h3 className='text-xs font-semibold uppercase tracking-wider text-gray-400 mb-1.5'>
            Data &amp; attribution
          </h3>
          <p className='mb-2'>Data is displayed with attribution to its source:</p>
          <ul className='space-y-1'>
            {DATA_SOURCE_CREDITS.map((s) => (
              <li key={s.name} className='text-xs text-gray-400'>
                <a href={s.url} target='_blank' rel='noopener noreferrer' className={linkClass}>
                  {s.name}
                </a>{' '}
                · {s.note}
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h3 className='text-xs font-semibold uppercase tracking-wider text-gray-400 mb-1.5'>
            No warranty
          </h3>
          <p>
            All information is provided &quot;as is,&quot; without warranty of any kind and with no
            guarantee of accuracy, completeness, or timeliness. Nothing here is financial, betting,
            or professional advice. Use it at your own risk.
          </p>
        </section>

        <section>
          <h3 className='text-xs font-semibold uppercase tracking-wider text-gray-400 mb-1.5'>
            Acceptable use
          </h3>
          <p>
            Intended for personal fantasy-football use. Please do not scrape, copy, or redistribute
            this app&apos;s data or the underlying providers&apos; data.
          </p>
        </section>

        <section>
          <h3 className='text-xs font-semibold uppercase tracking-wider text-gray-400 mb-1.5'>
            Contact
          </h3>
          <p>
            Questions? <a href={`mailto:${CONTACT_EMAIL}`} className={linkClass}>{CONTACT_EMAIL}</a>
          </p>
        </section>
      </div>
    </div>
  </div>
);
