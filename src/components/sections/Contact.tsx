import React, { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { MapPin, Phone, Mail, Clock, Lock, CheckCircle } from 'lucide-react'
import { SectionWrapper } from '@/components/ui/SectionWrapper'
import { EyebrowLabel } from '@/components/ui/EyebrowLabel'
import { Button } from '@/components/ui/Button'
import { CONTACT } from '@/data/content'
import { fadeUp, slideLeft, stagger } from '@/lib/motion'
import { useInView } from '@/hooks/useInView'
import { cn } from '@/lib/utils'

interface FormState {
  name: string
  email: string
  date: string
  time: string
  partySize: string
  message: string
}

type SubmitStatus = 'idle' | 'submitting' | 'success'

const FIELD_STYLE = cn(
  'w-full bg-transparent border-b border-brd text-body text-txt font-body h-12',
  'focus:outline-none focus:border-acc transition-colors duration-150',
  'placeholder:text-mut/60'
)

const LABEL_STYLE = 'block font-body text-small font-500 text-txt mb-1'

function Field({
  label,
  id,
  type = 'text',
  placeholder,
  value,
  onChange,
  required,
}: {
  label: string
  id: string
  type?: string
  placeholder?: string
  value: string
  onChange: (v: string) => void
  required?: boolean
}) {
  return (
    <div>
      <label htmlFor={id} className={LABEL_STYLE}>
        {label}
        {required && <span className="text-acc ml-1" aria-hidden="true">*</span>}
      </label>
      <input
        id={id}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        className={FIELD_STYLE}
        autoComplete={type === 'email' ? 'email' : type === 'tel' ? 'tel' : 'off'}
      />
    </div>
  )
}

export function Contact() {
  const { ref, inView } = useInView()
  const prefersReduced = useReducedMotion()

  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    date: '',
    time: '',
    partySize: '',
    message: '',
  })
  const [status, setStatus] = useState<SubmitStatus>('idle')

  function setField(field: keyof FormState) {
    return (value: string) => setForm((prev) => ({ ...prev, [field]: value }))
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setStatus('submitting')
    await new Promise((r) => setTimeout(r, 1400))
    setStatus('success')
  }

  return (
    <SectionWrapper id="kontakt" className="bg-surf">
      <div
        ref={ref as React.RefObject<HTMLDivElement>}
        className="grid lg:grid-cols-[44%_1fr] gap-0 rounded-card overflow-hidden border border-brd"
      >
        {/* Left panel */}
        <motion.div
          variants={prefersReduced ? undefined : slideLeft}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="relative bg-txt p-10 lg:p-14 flex flex-col justify-between overflow-hidden"
        >
          {/* Watermark */}
          <span
            className="absolute -bottom-8 -right-6 font-display text-[8rem] lg:text-[10rem] leading-none text-bg/[0.04] select-none pointer-events-none whitespace-nowrap"
            aria-hidden="true"
          >
            Toskania
          </span>

          <div className="relative z-10">
            <EyebrowLabel className="text-bg/50">05 — Znajdź nas</EyebrowLabel>
            <h2 className="font-display text-display text-bg tracking-[-0.01em] mt-4 mb-10">
              Zarezerwuj <em className="italic">stolik</em>
            </h2>

            <div className="space-y-6">
              <a
                href={`tel:${CONTACT.phone}`}
                className="flex items-start gap-4 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-acc rounded-sm"
              >
                <Phone size={16} className="mt-1 text-acc flex-shrink-0" />
                <div>
                  <p className="font-body text-micro uppercase tracking-[0.1em] text-bg/50 mb-0.5">Telefon</p>
                  <p className="font-body text-body text-bg group-hover:text-acc transition-colors duration-150">{CONTACT.phone}</p>
                </div>
              </a>

              <a
                href={`mailto:${CONTACT.email}`}
                className="flex items-start gap-4 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-acc rounded-sm"
              >
                <Mail size={16} className="mt-1 text-acc flex-shrink-0" />
                <div>
                  <p className="font-body text-micro uppercase tracking-[0.1em] text-bg/50 mb-0.5">E-mail</p>
                  <p className="font-body text-body text-bg group-hover:text-acc transition-colors duration-150">{CONTACT.email}</p>
                </div>
              </a>

              <div className="flex items-start gap-4">
                <MapPin size={16} className="mt-1 text-acc flex-shrink-0" />
                <div>
                  <p className="font-body text-micro uppercase tracking-[0.1em] text-bg/50 mb-0.5">Adres</p>
                  <p className="font-body text-body text-bg">{CONTACT.address}</p>
                  <p className="font-body text-body text-bg">{CONTACT.city}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Clock size={16} className="mt-1 text-acc flex-shrink-0" />
                <div>
                  <p className="font-body text-micro uppercase tracking-[0.1em] text-bg/50 mb-2">Godziny otwarcia</p>
                  <div className="space-y-1">
                    {CONTACT.hours.map((h) => (
                      <div key={h.day} className="flex gap-6 justify-between">
                        <span className="font-body text-small text-bg/70">{h.day}</span>
                        <span className="font-body text-small text-bg font-500">{h.time}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Social row */}
          <div className="relative z-10 flex gap-5 mt-12">
            <a href="#" aria-label="Facebook" className="text-bg/40 hover:text-acc transition-colors duration-150 min-w-[44px] min-h-[44px] flex items-center">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
            </a>
            <a href="#" aria-label="Instagram" className="text-bg/40 hover:text-acc transition-colors duration-150 min-w-[44px] min-h-[44px] flex items-center">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none" />
              </svg>
            </a>
          </div>
        </motion.div>

        {/* Right — form */}
        <motion.div
          variants={prefersReduced ? undefined : fadeUp}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          transition={{ delay: 0.15 }}
          className="bg-bg p-10 lg:p-14"
        >
          {status === 'success' ? (
            <motion.div
              className="h-full flex flex-col items-center justify-center text-center py-12"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
            >
              <motion.div
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                <svg width="64" height="64" viewBox="0 0 64 64" fill="none" className="mb-6">
                  <circle cx="32" cy="32" r="30" stroke="#B85C30" strokeWidth="2" />
                  <motion.path
                    d="M20 33l9 9 15-17"
                    stroke="#B85C30"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ delay: 0.2, duration: 0.6, ease: 'easeOut' }}
                  />
                </svg>
              </motion.div>
              <h3 className="font-display text-title text-txt mb-3">Dziękujemy, {form.name.split(' ')[0]}!</h3>
              <p className="font-body text-body text-mut max-w-xs">
                Twoja rezerwacja została przyjęta. Skontaktujemy się z Tobą w ciągu 24 godzin.
              </p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-7" noValidate>
              <div className="grid sm:grid-cols-2 gap-7">
                <Field
                  label="Imię i nazwisko"
                  id="name"
                  placeholder="Jan Kowalski"
                  value={form.name}
                  onChange={setField('name')}
                  required
                />
                <Field
                  label="Adres e-mail"
                  id="email"
                  type="email"
                  placeholder="jan@przykład.pl"
                  value={form.email}
                  onChange={setField('email')}
                  required
                />
              </div>

              <div className="grid sm:grid-cols-3 gap-7">
                <Field
                  label="Data"
                  id="date"
                  type="date"
                  value={form.date}
                  onChange={setField('date')}
                  required
                />
                <Field
                  label="Godzina"
                  id="time"
                  type="time"
                  value={form.time}
                  onChange={setField('time')}
                  required
                />
                <div>
                  <label htmlFor="partySize" className={LABEL_STYLE}>
                    Liczba osób <span className="text-acc ml-1" aria-hidden="true">*</span>
                  </label>
                  <select
                    id="partySize"
                    value={form.partySize}
                    onChange={(e) => setField('partySize')(e.target.value)}
                    required
                    className={cn(FIELD_STYLE, 'cursor-pointer')}
                  >
                    <option value="">Wybierz</option>
                    {[1, 2, 3, 4, 5, 6, 7, 8, 10, 12, 15, 20].map((n) => (
                      <option key={n} value={n}>{n} {n === 1 ? 'osoba' : n < 5 ? 'osoby' : 'osób'}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="message" className={LABEL_STYLE}>
                  Specjalne życzenia
                </label>
                <textarea
                  id="message"
                  rows={4}
                  placeholder="Urodziny, alergie pokarmowe, stolik przy oknie..."
                  value={form.message}
                  onChange={(e) => setField('message')(e.target.value)}
                  className={cn(FIELD_STYLE, 'h-auto resize-none pt-3')}
                />
              </div>

              <Button
                type="submit"
                variant="primary"
                size="lg"
                loading={status === 'submitting'}
                className="w-full justify-center h-[52px] font-display text-[1rem]"
              >
                {status === 'submitting' ? 'Wysyłam...' : 'Zarezerwuj stolik'}
              </Button>

              <div className="flex flex-wrap justify-center gap-6 pt-2">
                <span className="flex items-center gap-1.5 font-body text-micro text-mut">
                  <Clock size={12} className="text-acc" />
                  Odpowiadamy w ciągu 24 godzin
                </span>
                <span className="flex items-center gap-1.5 font-body text-micro text-mut">
                  <Lock size={12} className="text-acc" />
                  Twoje dane są bezpieczne
                </span>
              </div>
            </form>
          )}
        </motion.div>
      </div>
    </SectionWrapper>
  )
}
