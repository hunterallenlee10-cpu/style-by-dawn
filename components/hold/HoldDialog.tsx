'use client';

import { useLayoutEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, Check, Copy, Mail, MessageCircle, X } from 'lucide-react';
import { Print } from '@/components/Print';
import { business } from '@/content/facts';
import { photos } from '@/content/photos';
import { askLink, buildMessage, mailLink, nextSevenDays, pickerItems, SIZES, smsLink, type Day, type HoldItem, type Size } from '@/lib/hold';

type Step = 1 | 2 | 3 | 4; // 4 = the message, still inside the same frame
type Sent = null | 'sms' | 'email' | 'copy';

const icon = { 'aria-hidden': true, className: 'size-4 shrink-0', strokeWidth: 1.5 } as const;

function ItemSummary({ item }: { item: HoldItem }) {
  const ph = item.photo ? photos[item.photo] : null;
  return (
    <div className="flex items-center gap-4 rounded-card border border-line bg-paper-deep p-3">
      {ph ? (
        <div className="w-20 shrink-0">
          <Print photo={ph} width={64} sizes="64px" alt="" className="p-1! shadow-none" />
        </div>
      ) : null}
      <div className="min-w-0">
        <p className="font-semibold leading-snug">{item.label}</p>
        {ph ? (
          <a href={askLink(ph.phrase)} className="link tap type-small">
            Text Dawn about this
          </a>
        ) : null}
      </div>
    </div>
  );
}

// Native <dialog> with showModal(): focus trapped, page behind inert, Escape closes.
// Fixed frame: header and footer stay put, only the step body scrolls, so the size never jumps.
export default function HoldDialog({ open, item: initial, onClose }: { open: boolean; item: HoldItem | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const firstDay = useRef<HTMLButtonElement>(null);
  const [item, setItem] = useState<HoldItem | null>(initial);
  const [size, setSize] = useState<Size | null>(null);
  const [day, setDay] = useState<Day | 'unsure' | null>(null);
  const [name, setName] = useState('');
  const [step, setStep] = useState<Step>(initial ? (initial.sized ? 2 : 3) : 1);
  const [dayError, setDayError] = useState(false);
  const [sent, setSent] = useState<Sent>(null);
  const [touch] = useState(() => typeof window !== 'undefined' && window.matchMedia('(hover: none) and (pointer: coarse)').matches);
  const [days] = useState(() => nextSevenDays());
  const moved = useRef(false);

  useLayoutEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
    document.documentElement.toggleAttribute('data-overlay', open);
    document.documentElement.style.overflow = open ? 'hidden' : '';
    if (open) heading.current?.focus({ preventScroll: true });
    return () => {
      document.documentElement.removeAttribute('data-overlay');
      document.documentElement.style.overflow = '';
    };
  }, [open]);

  // After each step change, put focus on the new step's question
  useLayoutEffect(() => {
    if (!moved.current) return;
    if (body.current) body.current.scrollTop = 0;
    heading.current?.focus({ preventScroll: true });
  }, [step]);

  const go = (s: Step) => {
    moved.current = true;
    setStep(s);
  };
  const back = () => {
    if (step === 4) return go(3);
    if (step === 3) return go(item?.sized === false ? (initial ? 3 : 1) : 2);
    if (step === 2 && !initial) return go(1);
  };
  const canGoBack = (step === 2 && !initial) || (step === 3 && (item?.sized !== false || !initial)) || step === 4;

  const message = useMemo(() => buildMessage({ item, size, day, name }), [item, size, day, name]);
  const counter = Math.min(step, 3);

  const proceedFromDay = () => {
    if (!day) {
      setDayError(true);
      firstDay.current?.focus();
      return;
    }
    go(4);
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setSent('copy');
    } catch {
      setSent(null);
    }
  };

  const after: Record<Exclude<Sent, null>, string> = {
    sms: 'Almost done. Send the text that just opened. Your hold is confirmed when Dawn replies.',
    email: 'Almost done. Send the email that just opened. Your hold is confirmed when Dawn replies.',
    copy: `Copied. Paste it into a text to ${business.phoneDisplay}. Your hold is confirmed when Dawn replies.`,
  };

  const firstEnabled = days.findIndex((d) => !d.closed);

  return (
    <dialog
      ref={ref}
      aria-labelledby="hold-title"
      className="hold-dialog"
      onClose={onClose}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === ref.current) onClose(); // the backdrop
      }}
    >
      <div className="flex h-full flex-col">
        <header className="shrink-0 border-b border-line px-5 pt-4 pb-4 sm:px-7 sm:pt-6">
          <div className="flex items-start justify-between gap-4">
            <h2 id="hold-title" className="font-display text-[1.75rem] leading-tight">
              Ask Dawn to hold it
            </h2>
            <button type="button" onClick={onClose} aria-label="Close" className="-mt-1 -mr-2 inline-flex size-11 shrink-0 items-center justify-center rounded-pill hover:bg-paper-deep">
              <X aria-hidden="true" className="size-5" strokeWidth={1.5} />
            </button>
          </div>
          <div className="mt-2 flex min-h-11 items-center justify-between gap-4">
            <p className="caps text-sage-ink" aria-live="polite">
              {step === 4 ? 'Ready to send' : `Step ${counter} of 3`}
            </p>
            {canGoBack && !sent ? (
              <button type="button" onClick={back} className="tap gap-1.5 font-medium text-ink hover:text-berry">
                <ArrowLeft {...icon} /> Back
              </button>
            ) : null}
          </div>
          <div className="mt-1 grid grid-cols-3 gap-1.5" aria-hidden="true">
            {[1, 2, 3].map((n) => (
              <span key={n} className={`h-1 rounded-pill transition-colors duration-[420ms] ${n <= counter ? 'bg-berry' : 'bg-line'}`} />
            ))}
          </div>
        </header>

        <div ref={body} className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 pt-6 sm:px-7">
          <div key={step} className={step === 3 ? 'hold-step' : 'hold-step pb-6'}>
            {step === 1 && (
              <fieldset>
                <legend className="contents">
                  <h3 ref={heading} tabIndex={-1} className="type-h3 outline-none">What caught your eye?</h3>
                </legend>
                <div className="mt-5 flex flex-wrap gap-2">
                  {pickerItems.map((it) => (
                    <button
                      key={it.id}
                      type="button"
                      className="chip"
                      aria-pressed={item?.id === it.id}
                      onClick={() => {
                        setItem(it);
                        go(it.sized ? 2 : 3);
                      }}
                    >
                      {it.label}
                    </button>
                  ))}
                </div>
              </fieldset>
            )}

            {step === 2 && (
              <fieldset>
                <legend className="contents">
                  <h3 ref={heading} tabIndex={-1} className="type-h3 outline-none">Your size</h3>
                </legend>
                {initial ? <div className="mt-4"><ItemSummary item={initial} /></div> : null}
                <div className="mt-5 flex flex-wrap gap-2">
                  {SIZES.map((s) => (
                    <button
                      key={s}
                      type="button"
                      className="chip min-w-14"
                      aria-pressed={size === s}
                      onClick={() => {
                        setSize(s);
                        go(3);
                      }}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </fieldset>
            )}

            {step === 3 && (
              <div>
                <fieldset>
                  <legend className="contents">
                    <h3 ref={heading} tabIndex={-1} className="type-h3 outline-none">When can you stop in?</h3>
                  </legend>
                  {initial && !initial.sized ? <div className="mt-4"><ItemSummary item={initial} /></div> : null}
                  <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {days.map((d, i) => (
                      <button
                        key={d.key}
                        ref={i === firstEnabled ? firstDay : undefined}
                        type="button"
                        disabled={d.closed}
                        className="chip h-auto min-h-14 flex-col gap-0.5 px-2 py-1.5 whitespace-normal"
                        aria-pressed={day !== 'unsure' && day?.key === d.key}
                        aria-describedby={dayError ? 'day-error' : undefined}
                        onClick={() => {
                          setDay(d);
                          setDayError(false);
                        }}
                      >
                        <span className="text-[0.9375rem] leading-tight">{d.label}</span>
                        <span className="text-[0.8125rem] leading-tight font-medium opacity-90">{d.sub}</span>
                      </button>
                    ))}
                    <button
                      type="button"
                      className="chip h-auto min-h-14 px-2 text-[0.9375rem] whitespace-normal"
                      aria-pressed={day === 'unsure'}
                      onClick={() => {
                        setDay('unsure');
                        setDayError(false);
                      }}
                    >
                      Not sure yet
                    </button>
                  </div>
                </fieldset>
                <label className="mt-5 block">
                  <span className="font-semibold">Your first name</span> <span className="type-small text-ink-soft">(optional)</span>
                  <input
                    type="text"
                    autoComplete="given-name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="mt-2 block min-h-12 w-full rounded-card border border-line-strong bg-paper px-4 text-ink"
                  />
                </label>
                <div className="sticky bottom-0 mt-4 bg-paper pt-3 pb-6">
                  {/* The error sits with the button, so it is in view wherever the list is scrolled */}
                  <p id="day-error" role="alert" className="font-semibold text-berry [&:not(:empty)]:pb-2">
                    {dayError ? 'Pick a day first' : ''}
                  </p>
                  <button type="button" data-next onClick={proceedFromDay} className="btn btn-primary w-full">
                    See my message
                  </button>
                </div>
              </div>
            )}

            {step === 4 && (
              <div>
                <h3 ref={heading} tabIndex={-1} className="type-h3 outline-none">Your message to Dawn</h3>
                <p className="mt-2 text-ink-soft">The site sends nothing on its own. Send this from your phone or email.</p>
                <div role="textbox" aria-readonly="true" aria-label="Your message" tabIndex={0} className="mt-4 rounded-card border border-line-strong bg-paper-deep p-4 select-all">
                  {message}
                </div>

                {touch ? (
                  <div className="mt-5 flex flex-col gap-3">
                    <a href={smsLink(message)} onClick={() => setSent('sms')} className="btn btn-primary w-full">
                      <MessageCircle {...icon} /> Text my request to Dawn
                    </a>
                    <div className="grid grid-cols-2 gap-3">
                      <button type="button" onClick={copy} className="btn btn-outline btn-sm">
                        {sent === 'copy' ? <Check {...icon} /> : <Copy {...icon} />} {sent === 'copy' ? 'Copied' : 'Copy message'}
                      </button>
                      <a href={mailLink(message)} onClick={() => setSent('email')} className="btn btn-outline btn-sm">
                        <Mail {...icon} /> Email instead
                      </a>
                    </div>
                  </div>
                ) : (
                  <div className="mt-5 flex flex-col gap-3">
                    <button type="button" onClick={copy} className="btn btn-primary w-full">
                      {sent === 'copy' ? <Check {...icon} /> : <Copy {...icon} />} {sent === 'copy' ? 'Copied' : 'Copy message'}
                    </button>
                    <a href={mailLink(message)} onClick={() => setSent('email')} className="btn btn-outline w-full">
                      <Mail {...icon} /> Email Dawn
                    </a>
                    <p className="type-small text-center text-ink-soft">
                      Or text it from your phone to <span className="font-semibold text-ink">{business.phoneDisplay}</span>
                    </p>
                  </div>
                )}
                <p role="status" className="mt-4 min-h-12 font-semibold text-sage-ink">
                  {sent ? after[sent] : ''}
                </p>
              </div>
            )}
          </div>
        </div>

        <footer hidden={step === 4 && !touch} className="shrink-0 border-t border-line px-5 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] type-small text-ink-soft sm:px-7">
          Rather talk? Call or text{' '}
          <a href={business.phoneHref} className="link tap">
            {business.phoneDisplay}
          </a>
        </footer>
      </div>
    </dialog>
  );
}
