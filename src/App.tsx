import {useEffect, useMemo, useRef, useState} from 'react';
import {ArrowRight, Check, ChevronDown, Copy, MessageCircle} from 'lucide-react';
import {CardBadge} from './components/CardBadge';
import {
  buildStatusHeadline,
  buildWhatsAppMessage,
  CARD_OPTIONS,
  CHAIN_OPTIONS,
  DAY_OPTIONS,
  getDayTopBadge,
  getMatchingDaysCount,
  getNextMatchingDay,
  getSchemesForFilter,
  getStackingTipsForSelection,
  getTodayDayId,
  type CardId,
  type ChainId,
  type DayId,
} from './data/discounts';

function fallbackCopyText(text: string): boolean {
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.left = '-9999px';
  document.body.appendChild(textarea);
  textarea.select();
  let ok = false;
  try {
    ok = document.execCommand('copy');
  } catch {
    ok = false;
  } finally {
    document.body.removeChild(textarea);
  }
  return ok;
}

export default function App() {
  const todayId = useMemo<DayId>(() => getTodayDayId(), []);
  const [selectedCard, setSelectedCard] = useState<CardId>('all');
  const [selectedChain, setSelectedChain] = useState<ChainId>('all');
  const [selectedDay, setSelectedDay] = useState<DayId>(todayId);
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const selectedCardObj =
    CARD_OPTIONS.find((c) => c.id === selectedCard) ?? CARD_OPTIONS[0];
  const selectedChainObj =
    CHAIN_OPTIONS.find((c) => c.id === selectedChain) ?? CHAIN_OPTIONS[0];
  const selectedDayObj =
    DAY_OPTIONS.find((d) => d.id === selectedDay) ?? DAY_OPTIONS[0];

  const activeSchemes = useMemo(
    () => getSchemesForFilter(selectedDay, selectedCard, selectedChain),
    [selectedDay, selectedCard, selectedChain],
  );

  const matchingDaysCount = useMemo(
    () => getMatchingDaysCount(selectedCard, selectedChain),
    [selectedCard, selectedChain],
  );

  const nextMatchingDay = useMemo(
    () =>
      activeSchemes.length === 0
        ? getNextMatchingDay(selectedDay, selectedCard, selectedChain)
        : null,
    [activeSchemes.length, selectedDay, selectedCard, selectedChain],
  );

  const stackingTips = useMemo(
    () => getStackingTipsForSelection(selectedChain, activeSchemes),
    [selectedChain, activeSchemes],
  );

  const status = useMemo(
    () => buildStatusHeadline(activeSchemes, selectedCardObj, selectedDayObj),
    [activeSchemes, selectedCardObj, selectedDayObj],
  );

  const whatsappText = useMemo(
    () =>
      buildWhatsAppMessage(
        selectedDayObj,
        selectedCardObj,
        selectedChainObj,
        activeSchemes,
        stackingTips,
      ),
    [selectedDayObj, selectedCardObj, selectedChainObj, activeSchemes, stackingTips],
  );

  async function handleCopy() {
    let success = false;
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      try {
        await navigator.clipboard.writeText(whatsappText);
        success = true;
      } catch {
        success = fallbackCopyText(whatsappText);
      }
    } else {
      success = fallbackCopyText(whatsappText);
    }

    if (success) {
      setCopied(true);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopied(false);
      }, 2000);
    }
  }

  function handleResetCopy() {
    if (copied) {
      setCopied(false);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
        copyTimerRef.current = null;
      }
    }
  }

  return (
    <div className="min-h-screen bg-[#f3f5f4] px-3 py-6 sm:px-6 sm:py-10">
      <main
        aria-label="Singapore supermarket discount generator"
        className="mx-auto w-full max-w-[540px] rounded-[24px] bg-white p-5 shadow-[0_14px_42px_-18px_rgba(15,28,22,0.12)] sm:p-7"
      >
        {/* Top day & card label + status headline + pill + large sample card */}
        <header className="pb-5">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] font-medium text-[#526059]">
                <span>
                  {selectedDayObj.fullLabel}
                  {selectedDay === todayId ? ' (Today)' : ''}
                </span>
                <span aria-hidden="true">·</span>
                <span>{selectedCardObj.label}</span>
                {selectedChain !== 'all' && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>{selectedChainObj.shortLabel}</span>
                  </>
                )}
              </div>

              <h1 className="mt-2 text-[24px] font-bold leading-tight tracking-tight text-[#141a17] text-balance sm:text-[26px]">
                {status.headline}
              </h1>

              <div className="mt-2.5">
                <span
                  className={`inline-flex shrink-0 items-center whitespace-nowrap rounded-full px-3 py-1 text-[12px] font-semibold leading-none ${
                    status.isActive
                      ? 'bg-[#e7f4ee] text-[#0b5d3e]'
                      : 'bg-[#eef1ef] text-[#4c5852]'
                  }`}
                >
                  {status.pill}
                </span>
              </div>
            </div>

            <div className="flex flex-col items-start sm:items-end">
              <CardBadge cardId={selectedCard} size="preview" />
              <span className="mt-1.5 text-[11px] font-medium text-[#6b7872]">
                {selectedCard === 'all'
                  ? 'Eligible SG card styles'
                  : selectedCard === 'none'
                    ? 'No discount card needed'
                    : `Sample ${selectedCardObj.shortLabel} card`}
              </span>
            </div>
          </div>
        </header>

        <div className="h-px bg-[#e6ebe8]" />

        {/* My card radio rows */}
        <section aria-labelledby="card-section-heading" className="py-5">
          <fieldset>
            <legend
              id="card-section-heading"
              className="mb-3 text-[13px] font-semibold text-[#1d2621]"
            >
              My card
            </legend>
            <div className="grid gap-2">
              {CARD_OPTIONS.map((card) => {
                const isSelected = selectedCard === card.id;
                return (
                  <label
                    key={card.id}
                    className={`group flex min-h-[66px] cursor-pointer items-center gap-3.5 rounded-xl border px-3 py-2.5 transition-colors duration-150 ${
                      isSelected
                        ? 'border-[#0b5d3e]/45 bg-[#eef7f2]'
                        : 'border-transparent bg-[#f8faf9] hover:border-[#d5dfd9] hover:bg-[#f2f6f4]'
                    }`}
                  >
                    <input
                      type="radio"
                      name="my-card"
                      value={card.id}
                      checked={isSelected}
                      onChange={() => {
                        setSelectedCard(card.id);
                        handleResetCopy();
                      }}
                      className="sr-only"
                    />
                    <CardBadge cardId={card.id} size="row" />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[14px] font-semibold leading-snug text-[#141a17]">
                        {card.label}
                      </span>
                      <span className="block truncate text-[12px] leading-snug text-[#5b6962]">
                        {card.detail}
                      </span>
                    </span>
                    <span
                      aria-hidden="true"
                      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors duration-150 ${
                        isSelected
                          ? 'border-[#0b5d3e] bg-[#0b5d3e]'
                          : 'border-[#b9c5be] bg-white group-hover:border-[#8fa096]'
                      }`}
                    >
                      {isSelected && (
                        <span className="h-2 w-2 rounded-full bg-white" />
                      )}
                    </span>
                  </label>
                );
              })}
            </div>
          </fieldset>
        </section>

        {/* Supermarket chain dropdown */}
        <section className="pb-5">
          <label
            htmlFor="chain-select"
            className="mb-2 block text-[13px] font-semibold text-[#1d2621]"
          >
            Supermarket chain
          </label>
          <div className="relative">
            <select
              id="chain-select"
              value={selectedChain}
              onChange={(e) => {
                setSelectedChain(e.target.value as ChainId);
                handleResetCopy();
              }}
              className="h-11 w-full appearance-none rounded-xl border border-[#d5ddd8] bg-white pl-3.5 pr-10 text-[14px] font-medium text-[#141a17] transition-colors duration-150 hover:border-[#aebcb4] focus-visible:border-[#0b5d3e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0b5d3e]/20"
            >
              {CHAIN_OPTIONS.map((chain) => (
                <option key={chain.id} value={chain.id}>
                  {chain.label}
                </option>
              ))}
            </select>
            <ChevronDown
              aria-hidden="true"
              className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#526059]"
            />
          </div>
        </section>

        {/* Mon to Sun pill buttons + matching days count */}
        <section aria-labelledby="day-section-heading" className="pb-5">
          <div className="mb-2.5 flex items-baseline justify-between gap-2">
            <h2
              id="day-section-heading"
              className="text-[13px] font-semibold text-[#1d2621]"
            >
              Day of week
            </h2>
            <span className="text-[12px] font-medium text-[#526059] tabular-nums">
              {matchingDaysCount}{' '}
              {matchingDaysCount === 1 ? 'matching day' : 'matching days'}
            </span>
          </div>

          <div
            role="group"
            aria-label="Choose day of week"
            className="grid grid-cols-7 gap-1 sm:gap-1.5"
          >
            {DAY_OPTIONS.map((day) => {
              const badge = getDayTopBadge(day.id, selectedCard, selectedChain);
              const compactBadge = badge ? badge.replace('%–', '–') : '—';
              const isSelected = selectedDay === day.id;
              const isToday = day.id === todayId;

              return (
                <button
                  key={day.id}
                  type="button"
                  onClick={() => {
                    setSelectedDay(day.id);
                    handleResetCopy();
                  }}
                  aria-pressed={isSelected}
                  aria-label={`${day.fullLabel}${isToday ? ' (today)' : ''}: ${
                    badge ? `top discount ${badge}` : 'no matching scheme'
                  }`}
                  className={`flex min-h-[58px] cursor-pointer flex-col items-center justify-center rounded-full px-0.5 py-2 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0b5d3e] focus-visible:ring-offset-1 ${
                    isSelected
                      ? 'bg-[#0b5d3e] text-white'
                      : badge
                        ? 'bg-[#edf5f0] text-[#143929] hover:bg-[#dfeee6]'
                        : 'bg-[#f4f6f5] text-[#66736c] hover:bg-[#eaeeec]'
                  }`}
                >
                  <span
                    className={`whitespace-nowrap text-[11px] font-semibold leading-none ${
                      isToday && !isSelected ? 'underline decoration-[#0b5d3e] underline-offset-2' : ''
                    }`}
                  >
                    {day.shortLabel}
                  </span>
                  <span
                    className={`mt-1.5 whitespace-nowrap text-[10px] font-semibold leading-none tabular-nums sm:text-[11px] ${
                      isSelected
                        ? 'text-white/95'
                        : badge
                          ? 'text-[#0b5d3e]'
                          : 'text-[#84918a]'
                    }`}
                  >
                    {compactBadge}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Selected day scheme box */}
        <section
          aria-labelledby="scheme-box-heading"
          className="rounded-2xl bg-[#f7f9f8] p-4 sm:p-5"
        >
          <div className="mb-3 flex items-center justify-between gap-2">
            <h2
              id="scheme-box-heading"
              className="text-[14px] font-semibold text-[#141a17]"
            >
              {selectedDayObj.fullLabel} schemes
            </h2>
            {activeSchemes.length > 0 && (
              <span className="text-[12px] font-medium text-[#55635c] tabular-nums">
                {activeSchemes.length}{' '}
                {activeSchemes.length === 1 ? 'outlet' : 'outlets'}
              </span>
            )}
          </div>

          {activeSchemes.length > 0 ? (
            <div className="divide-y divide-[#e3eae6]">
              {activeSchemes.map((scheme) => (
                <div
                  key={scheme.id}
                  className="flex items-start gap-3.5 py-3.5 first:pt-0 last:pb-0"
                >
                  <span className="inline-flex min-w-[60px] shrink-0 items-center justify-center whitespace-nowrap rounded-xl bg-[#0b5d3e] px-2.5 py-2 text-[15px] font-bold leading-none text-white tabular-nums">
                    {scheme.discountBadge}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                      <span className="text-[15px] font-semibold text-[#141a17]">
                        {scheme.chainLabel}
                      </span>
                      <span className="text-[12px] font-medium text-[#0b5d3e]">
                        {scheme.cardGroupLabel}
                      </span>
                    </div>
                    <div className="mt-0.5 flex flex-wrap items-center gap-x-1.5 text-[12px] font-medium text-[#4a5851] tabular-nums">
                      <span>{scheme.capLabel}</span>
                      {scheme.validityLabel && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>{scheme.validityLabel}</span>
                        </>
                      )}
                    </div>
                    <p className="mt-1 text-[12.5px] leading-relaxed text-[#5c6a63]">
                      {scheme.note}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="py-1">
              <p className="text-[14px] font-medium text-[#1e2722]">
                {selectedCard === 'none'
                  ? 'No standing card discount selected.'
                  : selectedDay === 'sat' || selectedDay === 'sun'
                    ? 'No standing supermarket card discount on weekends.'
                    : `No standing ${selectedCardObj.label} scheme at ${selectedChainObj.label} on ${selectedDayObj.fullLabel}.`}
              </p>
              <p className="mt-1 text-[13px] leading-relaxed text-[#5b6962]">
                You can still stack payment app perks and CDC Supermarket
                Vouchers listed below.
              </p>
              {nextMatchingDay && (
                <button
                  type="button"
                  onClick={() => {
                    setSelectedDay(nextMatchingDay.id);
                    handleResetCopy();
                  }}
                  className="mt-3 inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-xl bg-white px-3.5 py-2 text-[13px] font-semibold text-[#0b5d3e] shadow-[0_1px_2px_rgba(15,28,22,0.06)] transition-colors duration-150 hover:bg-[#ebf4ef] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0b5d3e]"
                >
                  <span>Jump to {nextMatchingDay.fullLabel}</span>
                  <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          )}

          {/* Payment stacking tip */}
          <div className="mt-4 border-t border-[#e3eae6] pt-4">
            <h3 className="text-[12.5px] font-semibold text-[#1d2621]">
              Payment stacking tip
            </h3>
            <ul className="mt-2 space-y-2">
              {stackingTips.map((tip) => (
                <li
                  key={tip.id}
                  className="text-[12.5px] leading-relaxed text-[#4b5851]"
                >
                  <span className="font-semibold text-[#141a17]">
                    {tip.title}:
                  </span>{' '}
                  {tip.detail}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Plain-word WhatsApp message preview + Copy text button */}
        <section
          aria-labelledby="whatsapp-heading"
          className="mt-5 rounded-2xl bg-[#edf7f0] p-4 sm:p-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <MessageCircle
                aria-hidden="true"
                className="h-4 w-4 text-[#146c3e]"
              />
              <h2
                id="whatsapp-heading"
                className="text-[13px] font-semibold text-[#163a27]"
              >
                WhatsApp message preview
              </h2>
            </div>

            <button
              type="button"
              onClick={handleCopy}
              className={`inline-flex min-h-[38px] shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-xl px-3.5 py-2 text-[13px] font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0b5d3e] focus-visible:ring-offset-1 ${
                copied
                  ? 'bg-[#0b5d3e] text-white'
                  : 'bg-[#146c3e] text-white hover:bg-[#0e5630]'
              }`}
            >
              {copied ? (
                <>
                  <Check aria-hidden="true" className="h-3.5 w-3.5" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy aria-hidden="true" className="h-3.5 w-3.5" />
                  <span>Copy text</span>
                </>
              )}
            </button>
          </div>

          <pre className="mt-3 whitespace-pre-wrap break-words rounded-xl bg-white/80 p-3.5 font-sans text-[13px] leading-relaxed text-[#1b2e23]">
            {whatsappText}
          </pre>
        </section>

        <footer className="mt-4 text-center text-[11.5px] leading-relaxed text-[#6b7872]">
          In-store standing schemes. Standard exclusions apply (tobacco,
          alcohol, infant milk powder, vouchers). Verify latest terms at the
          counter.
        </footer>
      </main>
    </div>
  );
}
