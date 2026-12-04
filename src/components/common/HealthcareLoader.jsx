import {
  HeartPulse,
  Stethoscope,
  UserPlus,
  Activity,
  FlaskConical,
  Pill,
  Receipt,
  Shield,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const PORTAL_META = {
  owner: {
    label: 'Admin Portal',
    icon: Shield,
    gradient: 'from-blue-600 to-indigo-600',
    ring: 'border-blue-500/30',
    glow: 'bg-blue-500/15',
    stroke: 'text-blue-600 dark:text-blue-400',
  },
  admin: {
    label: 'Admin Portal',
    icon: Shield,
    gradient: 'from-blue-600 to-indigo-600',
    ring: 'border-blue-500/30',
    glow: 'bg-blue-500/15',
    stroke: 'text-blue-600 dark:text-blue-400',
  },
  receptionist: {
    label: 'Reception Portal',
    icon: UserPlus,
    gradient: 'from-teal-500 to-emerald-600',
    ring: 'border-teal-500/30',
    glow: 'bg-teal-500/15',
    stroke: 'text-teal-600 dark:text-teal-400',
  },
  doctor: {
    label: 'Doctor Portal',
    icon: Stethoscope,
    gradient: 'from-indigo-600 to-violet-600',
    ring: 'border-indigo-500/30',
    glow: 'bg-indigo-500/15',
    stroke: 'text-indigo-600 dark:text-indigo-400',
  },
  nurse: {
    label: 'Nurse Portal',
    icon: Activity,
    gradient: 'from-pink-500 to-rose-600',
    ring: 'border-pink-500/30',
    glow: 'bg-pink-500/15',
    stroke: 'text-pink-600 dark:text-pink-400',
  },
  lab_technician: {
    label: 'Laboratory Portal',
    icon: FlaskConical,
    gradient: 'from-purple-600 to-fuchsia-600',
    ring: 'border-purple-500/30',
    glow: 'bg-purple-500/15',
    stroke: 'text-purple-600 dark:text-purple-400',
  },
  pharmacist: {
    label: 'Pharmacy Portal',
    icon: Pill,
    gradient: 'from-emerald-500 to-green-600',
    ring: 'border-emerald-500/30',
    glow: 'bg-emerald-500/15',
    stroke: 'text-emerald-600 dark:text-emerald-400',
  },
  accountant: {
    label: 'Billing Portal',
    icon: Receipt,
    gradient: 'from-amber-500 to-orange-600',
    ring: 'border-amber-500/30',
    glow: 'bg-amber-500/15',
    stroke: 'text-amber-600 dark:text-amber-400',
  },
  default: {
    label: 'EthioCare HMS',
    icon: HeartPulse,
    gradient: 'from-primary to-blue-600',
    ring: 'border-primary/30',
    glow: 'bg-primary/15',
    stroke: 'text-primary',
  },
};

function inferRoleFromPath() {
  if (typeof window === 'undefined') return 'default';
  const path = window.location.pathname.toLowerCase();
  if (path.startsWith('/admin') || path.startsWith('/owner')) return 'owner';
  if (path.startsWith('/reception')) return 'receptionist';
  if (path.startsWith('/doctor')) return 'doctor';
  if (path.startsWith('/nurse')) return 'nurse';
  if (path.startsWith('/lab') || path.startsWith('/laboratory')) return 'lab_technician';
  if (path.startsWith('/pharmacy')) return 'pharmacist';
  if (path.startsWith('/billing')) return 'accountant';
  return 'default';
}

/**
 * Animated healthcare loading screen shared across all hospital portals.
 */
export default function HealthcareLoader({ role, label, fullScreen = true, className }) {
  const resolvedRole = role || inferRoleFromPath();
  const meta = PORTAL_META[resolvedRole] || PORTAL_META.default;
  const Icon = meta.icon;
  const displayLabel = label || `Loading ${meta.label}...`;

  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center bg-background/95 backdrop-blur-sm select-none',
        fullScreen ? 'fixed inset-0 z-50' : 'flex-1 min-h-[55vh] w-full p-8',
        className
      )}
    >
      {/* Animated concentric rings + central healthcare icon */}
      <div className="relative flex items-center justify-center w-28 h-28">
        {/* Soft expanding pulse ring */}
        <span
          className={cn(
            'absolute inset-2 rounded-full animate-ping opacity-30',
            meta.glow
          )}
          style={{ animationDuration: '2s' }}
        />

        {/* Rotating gradient halo */}
        <span
          className={cn(
            'absolute inset-0 rounded-full border-2 border-dashed animate-spin',
            meta.ring
          )}
          style={{ animationDuration: '6s' }}
        />

        {/* Inner counter-rotating arc */}
        <span
          className={cn(
            'absolute inset-2.5 rounded-full border-2 border-transparent border-t-primary border-r-primary/40 animate-spin'
          )}
          style={{ animationDuration: '1.2s' }}
        />

        {/* Glowing healthcare badge */}
        <div
          className={cn(
            'relative w-14 h-14 rounded-2xl bg-gradient-to-br flex items-center justify-center shadow-lg animate-healthcare-breathe',
            meta.gradient
          )}
        >
          <Icon className="w-7 h-7 text-white drop-shadow-sm" />
        </div>
      </div>

      {/* Animated ECG heartbeat trace */}
      <svg
        viewBox="0 0 120 28"
        className={cn('w-32 h-7 mt-3 overflow-visible', meta.stroke)}
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M 2 14 L 28 14 L 36 14 L 42 5 L 50 24 L 58 2 L 65 20 L 71 14 L 118 14"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="animate-ecg-trace"
        />
      </svg>

      {/* Portal title & subtle animated dots */}
      <div className="mt-1.5 text-center space-y-1">
        <p className="text-sm font-semibold tracking-tight text-foreground">
          {displayLabel}
        </p>
        <div className="flex items-center justify-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-primary/70 animate-bounce" style={{ animationDelay: '0ms' }} />
          <span className="w-1.5 h-1.5 rounded-full bg-primary/70 animate-bounce" style={{ animationDelay: '150ms' }} />
          <span className="w-1.5 h-1.5 rounded-full bg-primary/70 animate-bounce" style={{ animationDelay: '300ms' }} />
        </div>
      </div>
    </div>
  );
}
