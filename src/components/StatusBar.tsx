import AnalyticsSettings from '@/components/AnalyticsSettings';
import { hasAnalytics } from '@/lib/analytics';

export default function StatusBar() {
  return (
    <footer className="fixed inset-x-0 bottom-0 z-50 border-t border-green-900/80 bg-black/90 backdrop-blur">
      <div className="mx-auto flex h-8 max-w-6xl items-center justify-between px-4 text-xs">
        <span className="bg-green-500 px-1.5 font-semibold text-black">NORMAL</span>

        <span className="hidden text-green-700 md:inline">
          <span className="text-green-400">[1-4]</span> jump &nbsp;·&nbsp;
          <span className="text-green-400">↑↓</span> select &nbsp;·&nbsp;
          <span className="text-green-400">[enter]</span> open &nbsp;·&nbsp;
          <span className="text-green-400">[g]</span> top
        </span>

        <div className="flex items-center gap-3">
          {hasAnalytics && <AnalyticsSettings />}
          <span className="text-green-600">guest@portfolio:~</span>
        </div>
      </div>
    </footer>
  );
}
