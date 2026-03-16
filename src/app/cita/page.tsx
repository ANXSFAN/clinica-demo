"use client";

import { useState, useMemo } from "react";
import { useLanguage } from "@/lib/LanguageContext";

const SERVICES: Record<string, string[]> = {
  es: ["Ortodoncia", "Implantes Dentales", "Blanqueamiento", "Odontopediatría", "Revisión General"],
  en: ["Orthodontics", "Dental Implants", "Teeth Whitening", "Pediatric Dentistry", "General Check-up"],
  pt: ["Ortodontia", "Implantes Dentários", "Branqueamento", "Odontopediatria", "Revisão Geral"],
  fr: ["Orthodontie", "Implants Dentaires", "Blanchiment", "Odontopédiatrie", "Bilan Général"],
  de: ["Kieferorthopädie", "Zahnimplantate", "Zahnaufhellung", "Kinderzahnheilkunde", "Allgemeine Untersuchung"],
};

const MORNING_SLOTS = ["09:00", "09:30", "10:00", "10:30", "11:00", "11:30", "12:00", "12:30", "13:00", "13:30"];
const AFTERNOON_SLOTS = ["16:00", "16:30", "17:00", "17:30", "18:00", "18:30", "19:00", "19:30"];

// Simulate some slots being booked (deterministic based on date)
function getBookedSlots(dateStr: string): Set<string> {
  const booked = new Set<string>();
  let hash = 0;
  for (let i = 0; i < dateStr.length; i++) {
    hash = ((hash << 5) - hash + dateStr.charCodeAt(i)) | 0;
  }
  const allSlots = [...MORNING_SLOTS, ...AFTERNOON_SLOTS];
  const count = (Math.abs(hash) % 4) + 2;
  for (let i = 0; i < count; i++) {
    const idx = Math.abs((hash * (i + 1) * 7) % allSlots.length);
    booked.add(allSlots[idx]);
  }
  return booked;
}

export default function Cita() {
  const { locale, t } = useLanguage();
  const [step, setStep] = useState(0);
  const [service, setService] = useState("");
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState("");
  const [submitted, setSubmitted] = useState(false);

  // Calendar state
  const today = new Date();
  const [calMonth, setCalMonth] = useState(today.getMonth());
  const [calYear, setCalYear] = useState(today.getFullYear());

  const services = SERVICES[locale] || SERVICES.es;
  const stepLabels = [t.appointment.steps.service, t.appointment.steps.date, t.appointment.steps.time, t.appointment.steps.info];

  // Calendar helpers
  const daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();
  const firstDayOfWeek = (new Date(calYear, calMonth, 1).getDay() + 6) % 7; // Monday = 0

  const bookedSlots = useMemo(() => {
    if (!selectedDate) return new Set<string>();
    return getBookedSlots(selectedDate.toISOString().split("T")[0]);
  }, [selectedDate]);

  const isWeekday = (day: number) => {
    const d = new Date(calYear, calMonth, day);
    const dow = d.getDay();
    return dow !== 0 && dow !== 6;
  };

  const isPast = (day: number) => {
    const d = new Date(calYear, calMonth, day);
    const t = new Date();
    t.setHours(0, 0, 0, 0);
    return d < t;
  };

  const canGoNext = () => {
    if (step === 0) return service !== "";
    if (step === 1) return selectedDate !== null;
    if (step === 2) return selectedTime !== "";
    return true;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const prevMonth = () => {
    if (calMonth === 0) { setCalMonth(11); setCalYear(calYear - 1); }
    else setCalMonth(calMonth - 1);
  };

  const nextMonth = () => {
    if (calMonth === 11) { setCalMonth(0); setCalYear(calYear + 1); }
    else setCalMonth(calMonth + 1);
  };

  if (submitted) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-4">
        <div className="text-center max-w-md">
          <div className="w-20 h-20 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-10 h-10 text-teal-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-3">{t.appointment.success}</h2>
          <p className="text-gray-500">
            {service} — {selectedDate?.toLocaleDateString(({ es: "es-ES", en: "en-US", pt: "pt-PT", fr: "fr-FR", de: "de-DE" }[locale] || "es-ES"), { weekday: "long", year: "numeric", month: "long", day: "numeric" })} — {selectedTime}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      <section className="bg-gradient-to-br from-teal-50 to-white pt-20 pb-10">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            {t.appointment.title}
          </h1>
          <p className="text-gray-500 text-lg">{t.appointment.subtitle}</p>
        </div>
      </section>

      {/* Steps indicator */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-10">
          {stepLabels.map((label, i) => (
            <div key={i} className="flex items-center">
              <div className="flex flex-col items-center">
                <div
                  className={`step-indicator w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold ${
                    i <= step
                      ? "bg-teal-500 text-white"
                      : "bg-gray-100 text-gray-400"
                  }`}
                >
                  {i < step ? (
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  ) : (
                    i + 1
                  )}
                </div>
                <span className={`text-xs mt-2 font-medium hidden sm:block ${i <= step ? "text-teal-600" : "text-gray-400"}`}>
                  {label}
                </span>
              </div>
              {i < 3 && (
                <div className={`h-0.5 w-12 sm:w-20 mx-2 ${i < step ? "bg-teal-500" : "bg-gray-200"}`} />
              )}
            </div>
          ))}
        </div>

        {/* Step Content */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-8 min-h-[400px]">
          {/* Step 0: Service Selection */}
          {step === 0 && (
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-6">{t.appointment.serviceLabel}</h2>
              <div className="space-y-3">
                {services.map((s) => (
                  <button
                    key={s}
                    onClick={() => setService(s)}
                    className={`w-full text-left px-5 py-4 rounded-xl border-2 transition-all ${
                      service === s
                        ? "border-teal-500 bg-teal-50 text-teal-700"
                        : "border-gray-100 hover:border-gray-200 text-gray-700"
                    }`}
                  >
                    <span className="font-medium">{s}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 1: Date Selection (Calendar) */}
          {step === 1 && (
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-6">{t.appointment.dateLabel}</h2>
              <div className="max-w-sm mx-auto">
                {/* Month navigation */}
                <div className="flex items-center justify-between mb-4">
                  <button onClick={prevMonth} className="p-2 hover:bg-gray-100 rounded-lg">
                    <svg className="w-5 h-5 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                    </svg>
                  </button>
                  <h3 className="font-semibold text-gray-900">
                    {t.appointment.months[calMonth]} {calYear}
                  </h3>
                  <button onClick={nextMonth} className="p-2 hover:bg-gray-100 rounded-lg">
                    <svg className="w-5 h-5 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>

                {/* Weekday headers */}
                <div className="grid grid-cols-7 gap-1 mb-2">
                  {t.appointment.weekdays.map((d) => (
                    <div key={d} className="text-center text-xs font-medium text-gray-400 py-2">
                      {d}
                    </div>
                  ))}
                </div>

                {/* Days grid */}
                <div className="grid grid-cols-7 gap-1">
                  {Array.from({ length: firstDayOfWeek }).map((_, i) => (
                    <div key={`empty-${i}`} />
                  ))}
                  {Array.from({ length: daysInMonth }).map((_, i) => {
                    const day = i + 1;
                    const weekday = isWeekday(day);
                    const past = isPast(day);
                    const disabled = !weekday || past;
                    const selected =
                      selectedDate &&
                      selectedDate.getDate() === day &&
                      selectedDate.getMonth() === calMonth &&
                      selectedDate.getFullYear() === calYear;

                    return (
                      <button
                        key={day}
                        disabled={disabled}
                        onClick={() => {
                          setSelectedDate(new Date(calYear, calMonth, day));
                          setSelectedTime("");
                        }}
                        className={`calendar-day h-10 rounded-lg text-sm font-medium ${
                          selected
                            ? "bg-teal-500 text-white"
                            : disabled
                            ? "text-gray-300 cursor-not-allowed"
                            : "text-gray-700 hover:bg-teal-50"
                        }`}
                      >
                        {day}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Time Selection */}
          {step === 2 && (
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-6">{t.appointment.timeLabel}</h2>
              <div className="mb-6">
                <h3 className="text-sm font-medium text-gray-500 mb-3">09:00 – 14:00</h3>
                <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                  {MORNING_SLOTS.map((slot) => {
                    const booked = bookedSlots.has(slot);
                    return (
                      <button
                        key={slot}
                        disabled={booked}
                        onClick={() => setSelectedTime(slot)}
                        className={`py-2.5 rounded-lg text-sm font-medium transition-all ${
                          selectedTime === slot
                            ? "bg-teal-500 text-white"
                            : booked
                            ? "bg-gray-100 text-gray-300 cursor-not-allowed line-through"
                            : "bg-gray-50 text-gray-700 hover:bg-teal-50 hover:text-teal-700"
                        }`}
                      >
                        {slot}
                        {booked && <span className="block text-[10px]">{t.appointment.fullyBooked}</span>}
                      </button>
                    );
                  })}
                </div>
              </div>
              <div>
                <h3 className="text-sm font-medium text-gray-500 mb-3">16:00 – 20:00</h3>
                <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                  {AFTERNOON_SLOTS.map((slot) => {
                    const booked = bookedSlots.has(slot);
                    return (
                      <button
                        key={slot}
                        disabled={booked}
                        onClick={() => setSelectedTime(slot)}
                        className={`py-2.5 rounded-lg text-sm font-medium transition-all ${
                          selectedTime === slot
                            ? "bg-teal-500 text-white"
                            : booked
                            ? "bg-gray-100 text-gray-300 cursor-not-allowed line-through"
                            : "bg-gray-50 text-gray-700 hover:bg-teal-50 hover:text-teal-700"
                        }`}
                      >
                        {slot}
                        {booked && <span className="block text-[10px]">{t.appointment.fullyBooked}</span>}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Patient Info */}
          {step === 3 && (
            <form onSubmit={handleSubmit}>
              <h2 className="text-xl font-bold text-gray-900 mb-6">
                {service} — {selectedDate?.toLocaleDateString(({ es: "es-ES", en: "en-US", pt: "pt-PT", fr: "fr-FR", de: "de-DE" }[locale] || "es-ES"), { day: "numeric", month: "long" })} — {selectedTime}
              </h2>
              <div className="space-y-4">
                <input
                  type="text"
                  required
                  placeholder={t.appointment.namePlaceholder}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none"
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="tel"
                    required
                    placeholder={t.appointment.phonePlaceholder}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none"
                  />
                  <input
                    type="email"
                    required
                    placeholder={t.appointment.emailPlaceholder}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none"
                  />
                </div>
                <textarea
                  rows={4}
                  placeholder={t.appointment.messagePlaceholder}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full mt-6 bg-teal-500 text-white py-3.5 rounded-xl font-medium hover:bg-teal-600 transition-colors text-lg"
              >
                {t.appointment.submit}
              </button>
            </form>
          )}
        </div>

        {/* Navigation Buttons */}
        {step < 3 && (
          <div className="flex justify-between mt-6">
            <button
              onClick={() => setStep(step - 1)}
              disabled={step === 0}
              className={`px-6 py-3 rounded-xl font-medium transition-colors ${
                step === 0
                  ? "text-gray-300 cursor-not-allowed"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              {t.appointment.prev}
            </button>
            <button
              onClick={() => canGoNext() && setStep(step + 1)}
              disabled={!canGoNext()}
              className={`px-6 py-3 rounded-xl font-medium transition-colors ${
                canGoNext()
                  ? "bg-teal-500 text-white hover:bg-teal-600"
                  : "bg-gray-100 text-gray-300 cursor-not-allowed"
              }`}
            >
              {t.appointment.next}
            </button>
          </div>
        )}
        {step === 3 && (
          <div className="mt-6">
            <button
              onClick={() => setStep(step - 1)}
              className="px-6 py-3 rounded-xl font-medium text-gray-600 hover:bg-gray-100 transition-colors"
            >
              {t.appointment.prev}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
