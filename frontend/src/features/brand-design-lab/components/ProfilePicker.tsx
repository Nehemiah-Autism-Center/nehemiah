import { PROFILES, type ProfileId } from '@/features/brand-design-lab/lib/tokens';
import { cn } from '@/shared/lib/utils';
import { SECTION_TITLE } from './styles';

/** Colour application profiles: where a palette's colours go, not which colours. */
export function ProfilePicker({
  value,
  disabled,
  onChange,
}: {
  value: ProfileId;
  /** The original design always uses its own colour placement. */
  disabled: boolean;
  onChange: (profile: ProfileId) => void;
}) {
  return (
    <fieldset>
      <legend className={SECTION_TITLE}>Colour application profile</legend>
      <div className="grid gap-1.5">
        {PROFILES.map((profile) => (
          <label
            key={profile.id}
            data-profile-option={profile.id}
            className={cn(
              'flex cursor-pointer gap-2.5 rounded-md border bg-white p-2.5 hover:bg-neutral-50',
              value === profile.id
                ? 'border-neutral-900 ring-2 ring-neutral-900'
                : 'border-neutral-300',
            )}
          >
            <input
              type="radio"
              name="brand-lab-profile"
              value={profile.id}
              checked={value === profile.id}
              onChange={() => onChange(profile.id)}
              className="mt-1 size-4 shrink-0 accent-neutral-900"
            />
            <span>
              <span className="block text-sm font-semibold text-neutral-900">
                {profile.label}
                {value === profile.id && <span className="ms-2 text-xs font-bold">✓ Active</span>}
              </span>
              <span className="block text-[11px] leading-snug text-neutral-700">
                {profile.description}
              </span>
            </span>
          </label>
        ))}
      </div>
      {disabled && (
        <p className="mt-2 text-xs text-neutral-700">
          The original design keeps its own colour placement; profiles apply to the candidate
          palettes.
        </p>
      )}
    </fieldset>
  );
}
