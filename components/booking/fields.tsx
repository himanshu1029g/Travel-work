"use client";

import { AlertCircle, CalendarDays, Check, ChevronDown, ChevronLeft, ChevronRight, Clock3, MapPin } from "lucide-react";
import { createPortal } from "react-dom";
import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ChangeEvent,
  type Dispatch,
  type KeyboardEvent,
  type ReactNode,
  type SetStateAction,
} from "react";

export const inputClass =
  "block w-full min-h-12 rounded-xl border-[1.5px] border-paper-2 bg-milestone px-3.5 py-2.5 text-base text-asphalt placeholder:text-ink-muted/70 transition-[border-color,box-shadow] duration-150 hover:border-asphalt-3/40 focus:border-asphalt focus:outline-hidden focus:ring-4 focus:ring-sarson/40 aria-[invalid=true]:border-danger aria-[invalid=true]:focus:ring-danger/20";

/** Height in px of the fixed Call / WhatsApp / Book bar shown under 768px. */
export const MOBILE_BAR = 64;
/** Sticky header plus a field label, in px: the least room to keep above a field. */
const FIELD_TOP = 104;

/** Enter on a phone keyboard puts the keyboard away instead of submitting a half-filled form. */
export function dismissKeyboardOnEnter(event: KeyboardEvent<HTMLInputElement>) {
  if (event.key !== "Enter" || event.defaultPrevented || event.nativeEvent.isComposing) return;
  if (!window.matchMedia("(pointer: coarse)").matches) return;
  event.preventDefault();
  event.currentTarget.blur();
}

/** Focuses a field with an error and brings it clear of the sticky header and the phone action bar. */
export function focusField(control: HTMLElement | null) {
  if (!control) return;
  control.focus({ preventScroll: true });
  const { top, bottom } = control.getBoundingClientRect();
  const floor = window.innerHeight - (window.innerWidth < 768 ? MOBILE_BAR : 0);
  // 32px leaves room for the error message under the field
  if (top < FIELD_TOP || bottom + 32 > floor) control.scrollIntoView({ block: "center" });
}

/**
 * Below 1024px, scrolls the page so an open list under a field is not behind the action bar or the
 * on-screen keyboard, and shortens the list when it still does not fit. The field stays in view.
 */
function useRevealPopup(
  rootRef: { current: HTMLElement | null },
  popupRef: { current: HTMLElement | null },
  open: boolean,
) {
  useEffect(() => {
    if (!open) return;
    const viewport = window.visualViewport;
    const popup = popupRef.current;
    const reveal = () => {
      const root = rootRef.current;
      if (!root || !popup) return;
      popup.style.maxHeight = "";
      if (window.innerWidth >= 1024) return;
      const barTop = window.innerHeight - (window.innerWidth < 768 ? MOBILE_BAR : 0);
      const floor = (viewport ? Math.min(viewport.offsetTop + viewport.height, barTop) : barTop) - 8;
      const box = popup.getBoundingClientRect();
      const canScroll = Math.max(0, root.getBoundingClientRect().top - FIELD_TOP);
      const scroll = Math.min(Math.max(0, box.bottom - floor), canScroll);
      const room = floor - (box.top - scroll);
      if (room < box.height) popup.style.maxHeight = `${Math.max(88, room)}px`;
      if (scroll > 0) window.scrollBy({ top: scroll });
    };
    reveal();
    viewport?.addEventListener("resize", reveal);
    return () => {
      viewport?.removeEventListener("resize", reveal);
      if (popup) popup.style.maxHeight = "";
    };
  }, [rootRef, popupRef, open]);
}

/** Label + control + error message, wired for screen readers. */
export function Field({
  id,
  label,
  error,
  hint,
  optional,
  className = "",
  children,
}: {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  optional?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 flex items-baseline justify-between gap-2 text-sm font-semibold text-asphalt">
        <span>{label}</span>{" "}
        {optional && <span className="text-xs font-medium text-ink-muted">(optional)</span>}
      </label>
      {children}
      {hint && !error && (
        <p id={`${id}-hint`} className="mt-1.5 text-sm text-ink-muted">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 flex items-start gap-1.5 text-sm font-medium text-danger">
          <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          {error}
        </p>
      )}
    </div>
  );
}

/** aria props for a control inside <Field>. */
export const fieldAria = (id: string, error?: string, hint?: string) => ({
  id,
  name: id,
  "aria-invalid": error ? true : undefined,
  "aria-describedby": error ? `${id}-error` : hint ? `${id}-hint` : undefined,
});

/** Today's date (yyyy-mm-dd, local time). Empty on the server so prerendered HTML stays stable. */
export function todayISO() {
  const d = new Date();
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

const noop = () => () => {};
export function useToday() {
  return useSyncExternalStore(noop, todayISO, () => "");
}

/** Normalises an Indian mobile number; returns the 10-digit number or null if invalid. */
export function normaliseIndianMobile(raw: string) {
  let d = raw.replace(/\D/g, "");
  if (d.length === 12 && d.startsWith("91")) d = d.slice(2);
  else if (d.length === 11 && d.startsWith("0")) d = d.slice(1);
  return /^[6-9]\d{9}$/.test(d) ? d : null;
}

export function sanitizePersonName(value: string) {
  return value.replace(/[^\p{L}\p{M}\s'.-]/gu, "").replace(/\s{2,}/g, " ").slice(0, 80);
}

export function isValidPersonName(value: string) {
  return /^[\p{L}\p{M}][\p{L}\p{M}\s'.-]{0,79}$/u.test(value.trim());
}

export function sanitizePhoneNumber(value: string) {
  return value.replace(/\D/g, "").slice(0, 12);
}

function useDismissOnOutside<T extends HTMLElement>(
  ref: { current: T | null } | Array<{ current: T | null }>,
  open: boolean,
  setOpen: Dispatch<SetStateAction<boolean>>,
) {
  useEffect(() => {
    if (!open) return;
    const handlePointerDown = (event: PointerEvent) => {
      const refs = Array.isArray(ref) ? ref : [ref];
      if (event.target instanceof Node && !refs.some((item) => item.current?.contains(event.target as Node))) {
        setOpen(false);
      }
    };
    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [open, ref, setOpen]);
}

type DropdownOption = { value: string; label: string };

/** Custom app-styled dropdown shared by booking and fare controls. */
export function Dropdown({
  id,
  name = id,
  value,
  options,
  placeholder,
  error,
  hint,
  onChange,
}: {
  id: string;
  name?: string;
  value: string;
  options: DropdownOption[];
  placeholder: string;
  error?: string;
  hint?: string;
  onChange: (value: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const optionRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const popupRef = useRef<HTMLDivElement>(null);
  const selected = options.find((option) => option.value === value);
  useDismissOnOutside(rootRef, open, setOpen);
  useRevealPopup(rootRef, popupRef, open);
  const moveFocus = (index: number) => {
    const next = Math.max(0, Math.min(options.length - 1, index));
    optionRefs.current[next]?.focus();
  };

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (event.key === "Escape") {
      setOpen(false);
      triggerRef.current?.focus();
    } else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const current = options.findIndex((option) => option.value === value);
      if (!open) setOpen(true);
      window.requestAnimationFrame(() => moveFocus(current < 0 ? 0 : current + (event.key === "ArrowDown" ? 1 : -1)));
    }
  }

  return (
    <div ref={rootRef} className="relative">
      <button
        ref={triggerRef}
        id={id}
        name={name}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={`${id}-options`}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : hint ? `${id}-hint` : undefined}
        onClick={() => setOpen((current) => !current)}
        onKeyDown={onKeyDown}
        className={`${inputClass} flex items-center justify-between gap-3 text-left`}
      >
        <span className={`min-w-0 lg:truncate ${selected ? "" : "text-ink-muted"}`}>{selected?.label ?? placeholder}</span>
        <ChevronDown className={`size-4 shrink-0 text-ink-muted transition-transform ${open ? "rotate-180" : ""}`} aria-hidden="true" />
      </button>
      <div
        ref={popupRef}
        id={`${id}-options`}
        role="listbox"
        aria-labelledby={id}
        hidden={!open}
        className="absolute z-50 mt-2 max-h-60 w-full overflow-y-auto rounded-xl border border-paper-2 bg-milestone p-1.5 shadow-[var(--shadow-lift)]"
        onKeyDown={(event: KeyboardEvent<HTMLDivElement>) => {
          if (event.key === "Escape") {
            setOpen(false);
            triggerRef.current?.focus();
          } else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
            event.preventDefault();
            const current = optionRefs.current.findIndex((option) => option === document.activeElement);
            moveFocus(current + (event.key === "ArrowDown" ? 1 : -1));
          }
        }}
      >
        {options.map((option, index) => (
          <button
            key={option.value}
            ref={(element) => {
              optionRefs.current[index] = element;
            }}
            type="button"
            role="option"
            aria-selected={value === option.value}
            className="flex min-h-11 w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-sm hover:bg-paper focus-visible:bg-paper"
            onClick={() => {
              onChange(option.value);
              setOpen(false);
              triggerRef.current?.focus();
            }}
          >
            {option.label}
            {value === option.value && <Check className="size-4 shrink-0 text-sign" aria-hidden="true" />}
          </button>
        ))}
      </div>
    </div>
  );
}

function isoDate(date: Date) {
  const pad = (part: number) => String(part).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

function parseISODate(value: string) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return undefined;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const date = new Date(year, month - 1, day);
  return year >= 1000 && date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day
    ? date
    : undefined;
}

export function isValidISODate(value: string) {
  return Boolean(parseISODate(value));
}

/** Calendar picker that keeps the form value in YYYY-MM-DD format. */
export function DatePicker({
  id,
  value,
  min,
  error,
  onChange,
}: {
  id: string;
  value: string;
  min?: string;
  error?: string;
  onChange: (value: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const today = useToday();
  const calendarRef = useRef<HTMLDivElement>(null);
  useDismissOnOutside([rootRef, calendarRef], open, setOpen);
  const [month, setMonth] = useState(() => new Date(2000, 0, 1));
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [calendarPosition, setCalendarPosition] = useState({ top: 0, left: 0 });
  const monthStart = new Date(month.getFullYear(), month.getMonth(), 1);
  const daysInMonth = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
  const firstWeekday = monthStart.getDay();
  const selectedDate = parseISODate(value);
  const minimumDate = parseISODate(min ?? today);
  const displayedDate = selectedDate
    ? new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "numeric" }).format(selectedDate)
    : "";

  useEffect(() => {
    if (!open) return;
    const positionCalendar = () => {
      const trigger = triggerRef.current;
      const calendar = calendarRef.current;
      if (!trigger || !calendar) return;
      const triggerBounds = trigger.getBoundingClientRect();
      const calendarBounds = calendar.getBoundingClientRect();
      const gap = 8;
      const top =
        triggerBounds.bottom + calendarBounds.height + gap <= window.innerHeight
          ? triggerBounds.bottom + gap
          : Math.max(gap, triggerBounds.top - calendarBounds.height - gap);
      const left = Math.min(
        Math.max(gap, triggerBounds.left),
        Math.max(gap, window.innerWidth - calendarBounds.width - gap),
      );
      setCalendarPosition({ top, left });
    };
    positionCalendar();
    window.addEventListener("resize", positionCalendar);
    window.addEventListener("scroll", positionCalendar, true);
    return () => {
      window.removeEventListener("resize", positionCalendar);
      window.removeEventListener("scroll", positionCalendar, true);
    };
  }, [open, month]);

  return (
    <div ref={rootRef} className="relative">
      <button
        ref={triggerRef}
        id={id}
        name={id}
        type="button"
        role="combobox"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={`${id}-calendar`}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        onClick={() => {
          if (!open) {
            const initial = selectedDate ?? parseISODate(today) ?? new Date();
            setMonth(new Date(initial.getFullYear(), initial.getMonth(), 1));
          }
          setOpen((current) => !current);
        }}
        className={`${inputClass} flex items-center justify-between gap-3 text-left`}
      >
        <span className={displayedDate ? "" : "text-ink-muted"}>{displayedDate || "Choose a date"}</span>
        <CalendarDays className="size-5 shrink-0 text-sign" aria-hidden="true" />
      </button>
      {open &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            ref={calendarRef}
            id={`${id}-calendar`}
            role="dialog"
            aria-label="Choose travel date"
            className="fixed z-[1000] max-h-[calc(100dvh-1rem)] w-[min(22rem,calc(100vw-1rem))] overflow-y-auto rounded-2xl border border-paper-2 bg-milestone p-2 shadow-[var(--shadow-lift)] sm:p-4"
            style={{ top: calendarPosition.top, left: calendarPosition.left }}
          >
            <div className="mb-3 flex items-center justify-between">
              <button
                type="button"
                aria-label="Previous month"
                onClick={() => setMonth((current) => new Date(current.getFullYear(), current.getMonth() - 1, 1))}
                className="grid size-11 place-items-center rounded-lg hover:bg-paper"
              >
                <ChevronLeft className="size-5" aria-hidden="true" />
              </button>
              <p className="font-bold">
                {new Intl.DateTimeFormat("en-IN", { month: "long", year: "numeric" }).format(month)}
              </p>
              <button
                type="button"
                aria-label="Next month"
                onClick={() => setMonth((current) => new Date(current.getFullYear(), current.getMonth() + 1, 1))}
                className="grid size-11 place-items-center rounded-lg hover:bg-paper"
              >
                <ChevronRight className="size-5" aria-hidden="true" />
              </button>
            </div>
            <div className="grid grid-cols-7 gap-1 text-center text-xs max-sm:gap-x-0 font-semibold text-ink-muted" aria-hidden="true">
              {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((day) => (
                <span key={day} className="py-1">{day}</span>
              ))}
            </div>
            <div className="grid grid-cols-7 gap-0.5 max-sm:gap-x-0" role="grid" aria-label="Days">
              {Array.from({ length: firstWeekday }, (_, index) => (
                <span key={`empty-${index}`} aria-hidden="true" />
              ))}
              {Array.from({ length: daysInMonth }, (_, index) => {
                const day = index + 1;
                const date = new Date(month.getFullYear(), month.getMonth(), day);
                const dateValue = isoDate(date);
                const disabled = Boolean(minimumDate && date < minimumDate);
                return (
                  <button
                    key={dateValue}
                    type="button"
                    role="gridcell"
                    aria-label={new Intl.DateTimeFormat("en-IN", { dateStyle: "full" }).format(date)}
                    aria-selected={value === dateValue}
                    disabled={disabled}
                    onClick={() => {
                      onChange(dateValue);
                      setOpen(false);
                      triggerRef.current?.focus();
                    }}
                    className={`grid h-11 w-full place-items-center rounded-full text-sm font-medium disabled:cursor-not-allowed disabled:opacity-30 ${
                      value === dateValue ? "bg-sarson text-asphalt" : "hover:bg-paper"
                    }`}
                  >
                    {day}
                  </button>
                );
              })}
            </div>
          </div>,
          document.body,
        )}
    </div>
  );
}

function formatTime(value: string) {
  const match = /^(\d{2}):(\d{2})$/.exec(value);
  if (!match) return value;
  const hour = Number(match[1]);
  return `${hour % 12 || 12}:${match[2]} ${hour < 12 ? "AM" : "PM"}`;
}

export function isValidTime(value: string) {
  const match = /^([01]\d|2[0-3]):([0-5]\d)$/.exec(value);
  return Boolean(match);
}

/** Editable time input with an app-owned list of common pickup times. */
export function TimePicker({
  id,
  value,
  error,
  hint,
  onChange,
}: {
  id: string;
  value: string;
  error?: string;
  hint?: string;
  onChange: (value: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const popupRef = useRef<HTMLDivElement>(null);
  useDismissOnOutside(rootRef, open, setOpen);
  useRevealPopup(rootRef, popupRef, open);
  const options = Array.from({ length: 96 }, (_, index) => {
    const hour = Math.floor(index / 4);
    const minute = (index % 4) * 15;
    const time = `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;
    return time;
  });

  function updateTime(event: ChangeEvent<HTMLInputElement>) {
    const digits = event.target.value.replace(/\D/g, "").slice(0, 4);
    onChange(digits.length > 2 ? `${digits.slice(0, 2)}:${digits.slice(2)}` : digits);
  }

  return (
    <div ref={rootRef} className="relative">
      <div className="relative">
        <input
          {...fieldAria(id, error, hint ? "hint" : undefined)}
          type="text"
          inputMode="numeric"
          autoComplete="off"
          enterKeyHint="done"
          placeholder="HH:MM"
          maxLength={5}
          className={`${inputClass} pr-12`}
          value={value}
          onChange={updateTime}
          onKeyDown={dismissKeyboardOnEnter}
        />
        <button
          type="button"
          aria-label="Show pickup time suggestions"
          aria-expanded={open}
          aria-controls={`${id}-times`}
          onClick={() => setOpen((current) => !current)}
          className="absolute right-0.5 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-lg text-sign hover:bg-paper"
        >
          <Clock3 className="size-5" aria-hidden="true" />
        </button>
      </div>
      <div
        ref={popupRef}
        id={`${id}-times`}
        role="listbox"
        aria-label="Common pickup times"
        hidden={!open}
        className="absolute z-50 mt-2 grid max-h-56 w-full grid-cols-2 gap-1 overflow-y-auto rounded-xl border border-paper-2 bg-milestone p-2 shadow-[var(--shadow-lift)] sm:grid-cols-3"
      >
        {options.map((option) => (
          <button
            key={option}
            type="button"
            role="option"
            aria-selected={value === option}
            onClick={() => {
              onChange(option);
              setOpen(false);
            }}
            className={`min-h-11 rounded-lg px-2 text-sm ${
              value === option ? "bg-sarson font-semibold text-asphalt" : "hover:bg-paper focus-visible:bg-paper"
            }`}
          >
            {formatTime(option)}
          </button>
        ))}
      </div>
    </div>
  );
}

/** City suggestions from the India city dataset; free text remains available for localities and addresses. */
export function PlaceAutocomplete({
  id,
  value,
  suggestions,
  placeholder,
  error,
  onChange,
}: {
  id: string;
  value: string;
  suggestions: string[];
  placeholder?: string;
  error?: string;
  onChange: (value: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const rootRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const popupRef = useRef<HTMLDivElement>(null);
  useDismissOnOutside(rootRef, open, setOpen);
  useRevealPopup(rootRef, popupRef, open);
  const matches = value.trim()
    ? suggestions.filter((place) => place.toLocaleLowerCase().includes(value.trim().toLocaleLowerCase())).slice(0, 8)
    : suggestions.slice(0, 8);

  function choose(place: string) {
    onChange(place);
    setOpen(false);
    setActive(-1);
    // On phones, put the keyboard away so the next field is visible.
    if (window.matchMedia("(pointer: coarse)").matches) inputRef.current?.blur();
  }

  return (
    <div ref={rootRef} className="relative">
      <div className="relative">
        <input
          ref={inputRef}
          {...fieldAria(id, error)}
          type="text"
          role="combobox"
          aria-autocomplete="list"
          aria-expanded={open && matches.length > 0}
          aria-controls={`${id}-suggestions`}
          aria-activedescendant={active >= 0 ? `${id}-suggestion-${active}` : undefined}
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="words"
          spellCheck={false}
          enterKeyHint="done"
          placeholder={placeholder}
          className={`${inputClass} pr-11`}
          value={value}
          onFocus={() => setOpen(true)}
          onChange={(event) => {
            onChange(event.target.value);
            setOpen(true);
            setActive(-1);
          }}
          onKeyDown={(event) => {
            if (event.key === "ArrowDown" && matches.length) {
              event.preventDefault();
              setOpen(true);
              setActive((current) => (current + 1) % matches.length);
            } else if (event.key === "ArrowUp" && matches.length) {
              event.preventDefault();
              setActive((current) => (current <= 0 ? matches.length - 1 : current - 1));
            } else if (event.key === "Enter" && open && active >= 0) {
              event.preventDefault();
              choose(matches[active]);
            } else if (event.key === "Escape") {
              setOpen(false);
              setActive(-1);
            } else {
              dismissKeyboardOnEnter(event);
            }
          }}
          onBlur={(event) => {
            if (!event.currentTarget.parentElement?.parentElement?.contains(event.relatedTarget)) setOpen(false);
          }}
        />
        <MapPin className="pointer-events-none absolute right-3.5 top-1/2 size-5 -translate-y-1/2 text-sign" aria-hidden="true" />
      </div>
      <div
        ref={popupRef}
        id={`${id}-suggestions`}
        role="listbox"
        aria-label="City suggestions"
        hidden={!open || matches.length === 0}
        className="absolute z-50 mt-2 max-h-56 w-full overflow-y-auto rounded-xl border border-paper-2 bg-milestone p-1.5 shadow-[var(--shadow-lift)]"
      >
        {matches.map((place, index) => (
          <button
            key={place}
            id={`${id}-suggestion-${index}`}
            type="button"
            role="option"
            aria-selected={active === index}
            onMouseDown={(event) => event.preventDefault()}
            onClick={() => choose(place)}
            className={`min-h-11 w-full rounded-lg px-3 py-2 text-left text-sm ${
              active === index ? "bg-paper" : "hover:bg-paper"
            }`}
          >
            {place}
          </button>
        ))}
      </div>
    </div>
  );
}

/** Reads ?key=value prefill params once on the client (keeps pages fully prerendered). */
export function readPrefill(keys: string[]) {
  if (typeof window === "undefined") return {} as Record<string, string>;
  const sp = new URLSearchParams(window.location.search);
  const out: Record<string, string> = {};
  for (const k of keys) {
    const v = sp.get(k);
    if (v) out[k] = v.slice(0, 200);
  }
  return out;
}
