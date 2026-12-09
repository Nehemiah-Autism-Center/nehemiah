import { AlertTriangle, Check, Eye, X } from 'lucide-react';
import { formatRatio } from '@/features/brand-design-lab/lib/color';
import {
  MANUAL_CHECKS,
  type CheckResult,
  type CheckStatus,
} from '@/features/brand-design-lab/lib/checks';
import { cn } from '@/shared/lib/utils';
import { SECTION_TITLE } from './styles';

const STATUS: Record<CheckStatus, { label: string; className: string; Icon: typeof Check }> = {
  pass: { label: 'Pass', className: 'bg-green-100 text-green-900', Icon: Check },
  fail: { label: 'Fail', className: 'bg-red-100 text-red-900', Icon: X },
  advisory: { label: 'Advisory', className: 'bg-amber-100 text-amber-900', Icon: AlertTriangle },
};

export function summarize(results: readonly CheckResult[]) {
  const count = (status: CheckStatus) => results.filter((r) => r.status === status).length;
  return { passed: count('pass'), failed: count('fail'), advisory: count('advisory') };
}

function Chip({ color }: { color: string }) {
  return (
    <span className="inline-flex items-center gap-1 font-mono">
      <span
        aria-hidden="true"
        className="inline-block size-3.5 rounded-sm border border-neutral-500"
        style={{ backgroundColor: color }}
      />
      {color.toUpperCase()}
    </span>
  );
}

export function ContrastInspector({ results }: { results: readonly CheckResult[] }) {
  const { passed, failed, advisory } = summarize(results);
  return (
    <div>
      <h3 className={SECTION_TITLE}>Accessibility inspector</h3>
      <p className="mb-3 text-xs text-neutral-700" aria-live="polite">
        <strong className="text-neutral-900">
          {passed} passed, {failed} failed
        </strong>
        {advisory > 0 && <>, {advisory} advisory</>} · {MANUAL_CHECKS.length} need a manual look.
        WCAG 2.2 AA: 4.5:1 for text, 3:1 for large text and interface parts. Ratios are truncated,
        never rounded up. Passing these checks does not make a palette fully WCAG compliant.
      </p>
      <ul className="divide-y divide-neutral-200 rounded-md border border-neutral-300">
        {results.map((r) => {
          const s = STATUS[r.status];
          return (
            <li key={r.id} data-check={r.id} data-status={r.status} className="px-3 py-2 text-xs">
              <div className="flex items-start justify-between gap-2">
                <span className="font-semibold text-neutral-900">{r.label}</span>
                <span
                  className={cn(
                    'inline-flex shrink-0 items-center gap-1 rounded px-1.5 py-0.5 font-bold',
                    s.className,
                  )}
                >
                  <s.Icon aria-hidden="true" className="size-3.5" />
                  {s.label}
                </span>
              </div>
              <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-neutral-700">
                <span>
                  <span className="sr-only">Foreground </span>
                  <Chip color={r.fg} />
                </span>
                <span aria-hidden="true">on</span>
                <span>
                  <span className="sr-only">Background </span>
                  <Chip color={r.bg} />
                </span>
                <span className="font-semibold text-neutral-900">
                  {formatRatio(r.ratio)}:1{' '}
                  <span className="font-normal text-neutral-700">(needs {r.min}:1)</span>
                </span>
              </div>
            </li>
          );
        })}
      </ul>
      <h4 className="mt-4 mb-2 flex items-center gap-1.5 text-xs font-bold text-neutral-900">
        <Eye aria-hidden="true" className="size-4" /> Needs manual visual inspection
      </h4>
      <ul className="list-disc space-y-1 ps-5 text-xs text-neutral-700">
        {MANUAL_CHECKS.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
