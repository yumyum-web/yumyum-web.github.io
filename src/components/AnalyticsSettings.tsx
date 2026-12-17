import { useEffect, useState } from 'react';
import { applyAnalyticsPreference, getAnalyticsPreference, saveAnalyticsPreference } from '@/lib/analytics';

export default function AnalyticsSettings() {
  const [preference, setPreference] = useState(getAnalyticsPreference);
  const [open, setOpen] = useState(preference === null);

  useEffect(() => {
    if (preference !== null) applyAnalyticsPreference(preference);
  }, [preference]);

  function choose(allowed: boolean) {
    saveAnalyticsPreference(allowed);
    setPreference(allowed);
    setOpen(false);
  }

  return (
    <>
      <button
        type="button"
        aria-expanded={open}
        aria-controls="analytics-settings"
        className="text-green-400 underline decoration-dotted underline-offset-2 hover:text-green-200"
        onClick={() => setOpen(!open)}
      >
        Analytics
      </button>
      <aside
        id="analytics-settings"
        aria-labelledby="analytics-heading"
        hidden={!open}
        className="absolute bottom-full right-3 mb-2 w-[calc(100%-1.5rem)] max-w-sm border border-green-800 bg-[#040a05] p-4 shadow-xl"
      >
        <h2 id="analytics-heading" className="font-semibold text-green-100">Website analytics</h2>
        <p className="mt-2 leading-relaxed text-green-200">
          With your permission, this site uses Google Analytics cookies to measure visits.
          {' '}<a
            href="https://policies.google.com/technologies/partner-sites"
            className="text-green-400 underline underline-offset-2"
          >How Google uses data</a>.
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <button type="button" onClick={() => choose(false)} className="border border-green-800 px-3 py-2 text-green-300 hover:bg-green-900/40">
            Decline
          </button>
          <button type="button" onClick={() => choose(true)} className="border border-green-800 px-3 py-2 text-green-300 hover:bg-green-900/40">
            Allow analytics
          </button>
        </div>
      </aside>
    </>
  );
}
