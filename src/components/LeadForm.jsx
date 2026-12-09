import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { emptySketchLead, emptyWebLead, featureOptions, inquiryOptions } from '../data/leadSchema'
import { submitLead } from '../services/api/leadService'
import DrawPad from './DrawPad'
import { Stamp } from './Marks'

/**
 * Conversational multi-step lead form. This component never calls fetch() or knows an endpoint:
 * it builds the normalized lead and calls submitLead(lead) (see services/api/leadService.js).
 */
const STEPS = ['what', 'about', 'when', 'reach']
const MAX_FILES = 3
const MAX_MB = 5
const inputCls = 'w-full border-b-2 border-fg/30 bg-transparent py-3 text-lg outline-none transition-colors placeholder:opacity-40 focus:border-fg'
const lab = 'label mb-1 block'

function Field({ label, children }) {
  return <label className="block"><span className={lab}>{label}</span>{children}</label>
}

export default function LeadForm() {
  const [params] = useSearchParams()
  const initial = useMemo(() => inquiryOptions.find((o) => o.id === params.get('type')) || null, [params])
  const [choice, setChoice] = useState(initial)
  const [step, setStep] = useState(initial ? 1 : 0)
  const [dir, setDir] = useState(1)
  const [status, setStatus] = useState('idle')
  const [fileError, setFileError] = useState('')
  const [drawn, setDrawn] = useState(null)
  const [data, setData] = useState({
    description: '', subjects: '', size: '', style: '', websiteUrl: '', features: [], technology: '',
    timeline: '', budget: '', name: '', email: '', phone: '', company: '', requirements: '', referenceFiles: [],
  })

  useEffect(() => {
    if (initial) { setChoice(initial); setStep((s) => (s === 0 ? 1 : s)) }
  }, [initial])

  const isSketch = choice?.lead === 'sketch'
  const set = (k) => (e) => setData((d) => ({ ...d, [k]: e.target.value }))
  const go = (n) => { setDir(n > step ? 1 : -1); setStep(n) }
  const canContinue = step === 0 ? !!choice : step === 3 ? data.name.trim() && (data.email.trim() || data.phone.trim()) : true

  const files = () => [...data.referenceFiles, ...(drawn ? [drawn] : [])]
  const buildLead = () => {
    const common = { name: data.name, email: data.email, phone: data.phone, company: data.company, description: data.description, budget: data.budget, timeline: data.timeline, requirements: data.requirements, referenceFiles: files() }
    if (isSketch) return { ...emptySketchLead, ...common, subjects: data.subjects, size: data.size, style: data.style }
    return { ...emptyWebLead, ...common, projectType: choice.projectType, websiteUrl: data.websiteUrl, features: data.features, technology: data.technology }
  }
  const send = async () => {
    setStatus('sending')
    try { await submitLead(buildLead()); setStatus('success') } catch { setStatus('error') }
  }
  const onSubmit = (e) => {
    e.preventDefault()
    if (!canContinue) return
    if (step < STEPS.length - 1) go(step + 1)
    else send()
  }
  const onFiles = (e) => {
    const list = Array.from(e.target.files || [])
    if (list.find((f) => f.size > MAX_MB * 1024 * 1024)) return setFileError(`Each image must be under ${MAX_MB}MB.`)
    setFileError('')
    setData((d) => ({ ...d, referenceFiles: list.slice(0, MAX_FILES) }))
  }
  const toggle = (f) => setData((d) => ({ ...d, features: d.features.includes(f) ? d.features.filter((x) => x !== f) : [...d.features, f] }))
  const pill = (on) => `rounded-full border-2 px-5 py-2 font-mono text-xs uppercase tracking-[0.12em] transition-colors ${on ? 'border-fg bg-fg text-bg' : 'border-fg/35 hover:border-fg'}`
  const btn = 'rounded-full border-2 border-fg px-6 py-3 font-mono text-xs uppercase tracking-[0.14em] transition-colors hover:bg-b hover:text-[#1b1b1f] disabled:opacity-40'

  if (status === 'success') {
    return (
      <motion.div role="status" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="py-10">
        <motion.div initial={{ scale: 2.4, rotate: -24, opacity: 0 }} animate={{ scale: 1, rotate: -8, opacity: 1 }} transition={{ type: 'spring', stiffness: 300, damping: 14 }}><Stamp className="!text-2xl">Received</Stamp></motion.div>
        <h2 className="display mt-8 text-6xl font-black italic md:text-8xl">Message received.</h2>
        <p className="mt-4 max-w-md text-lg opacity-80">{isSketch ? 'Your sketch idea has officially left the blank page.' : 'Your idea is now in the system. Let’s build it.'}</p>
      </motion.div>
    )
  }

  return (
    <form onSubmit={onSubmit} noValidate aria-label="Contact form" className="min-h-[26rem]">
      <div className="mb-8 flex gap-2" aria-hidden="true">
        {STEPS.map((s, i) => <span key={s} className={`h-[3px] flex-1 rounded transition-colors duration-500 ${i <= step ? 'bg-b' : 'bg-fg/15'}`} />)}
      </div>
      <AnimatePresence mode="wait" custom={dir}>
        <motion.div key={step} initial={{ opacity: 0, x: 40 * dir }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 * dir }} transition={{ duration: 0.3 }}>
          {step === 0 && (
            <fieldset>
              <legend className="display text-5xl font-black italic md:text-7xl">What are you looking for?</legend>
              <div className="mt-8 flex flex-wrap gap-3">
                {inquiryOptions.map((o) => <button key={o.id} type="button" aria-pressed={choice?.id === o.id} onClick={() => setChoice(o)} className={pill(choice?.id === o.id)}>{o.label}</button>)}
              </div>
            </fieldset>
          )}
          {step === 1 && (
            <div className="space-y-8">
              <h2 className="display text-5xl font-black italic md:text-7xl">Tell me a little about it.</h2>
              <Field label={isSketch ? 'What would you like sketched?' : 'Project description'}>
                <textarea rows={3} value={data.description} onChange={set('description')} className={inputCls} placeholder="A few lines is plenty." />
              </Field>
              {isSketch ? (
                <div className="grid gap-8 md:grid-cols-3">
                  <Field label="Number of subjects"><input value={data.subjects} onChange={set('subjects')} inputMode="numeric" className={inputCls} placeholder="1" /></Field>
                  <Field label="Preferred size"><input value={data.size} onChange={set('size')} className={inputCls} placeholder="e.g. A4" /></Field>
                  <Field label="Preferred style"><input value={data.style} onChange={set('style')} className={inputCls} placeholder="e.g. graphite portrait" /></Field>
                </div>
              ) : (
                <>
                  <div className="grid gap-8 md:grid-cols-2">
                    <Field label="Existing website URL (optional)"><input type="url" value={data.websiteUrl} onChange={set('websiteUrl')} className={inputCls} placeholder="https://" /></Field>
                    <Field label="Preferred technology (optional)"><input value={data.technology} onChange={set('technology')} className={inputCls} /></Field>
                  </div>
                  <div>
                    <span className={lab}>Required features</span>
                    <div className="mt-2 flex flex-wrap gap-2">{featureOptions.map((f) => <button key={f} type="button" aria-pressed={data.features.includes(f)} onClick={() => toggle(f)} className={pill(data.features.includes(f))}>{f}</button>)}</div>
                  </div>
                </>
              )}
              <div>
                <span className={lab}>{isSketch ? 'Reference image (optional)' : 'Reference screenshot (optional)'}</span>
                <input type="file" accept="image/*" multiple onChange={onFiles} className="mt-2 block w-full text-sm file:mr-4 file:rounded-full file:border-2 file:border-current file:bg-transparent file:px-4 file:py-2 file:font-mono file:text-xs file:uppercase file:text-current" />
                {fileError && <p role="alert" className="mt-2 text-sm text-b">{fileError}</p>}
              </div>
              <div>
                <p className="hand text-3xl text-b">…or just draw it ↓</p>
                <div className="mt-2 max-w-xl"><DrawPad onAttach={setDrawn} attached={!!drawn} /></div>
              </div>
            </div>
          )}
          {step === 2 && (
            <div className="space-y-8">
              <h2 className="display text-5xl font-black italic md:text-7xl">When do you need it?</h2>
              <div className="grid gap-8 md:grid-cols-2">
                <Field label={isSketch ? 'Deadline' : 'Expected timeline'}><input value={data.timeline} onChange={set('timeline')} className={inputCls} placeholder="e.g. end of next month" /></Field>
                <Field label="Approximate budget"><input value={data.budget} onChange={set('budget')} className={inputCls} placeholder="Optional" /></Field>
              </div>
              <Field label={isSketch ? 'Additional details' : 'Additional requirements'}><textarea rows={2} value={data.requirements} onChange={set('requirements')} className={inputCls} /></Field>
            </div>
          )}
          {step === 3 && (
            <div className="space-y-8">
              <h2 className="display text-5xl font-black italic md:text-7xl">How can I reach you?</h2>
              <div className="grid gap-8 md:grid-cols-2">
                <Field label="Name *"><input required autoComplete="name" value={data.name} onChange={set('name')} className={inputCls} /></Field>
                {!isSketch && <Field label="Company / Brand"><input autoComplete="organization" value={data.company} onChange={set('company')} className={inputCls} /></Field>}
                <Field label="Email"><input type="email" autoComplete="email" value={data.email} onChange={set('email')} className={inputCls} /></Field>
                <Field label="Phone / WhatsApp"><input type="tel" autoComplete="tel" value={data.phone} onChange={set('phone')} className={inputCls} /></Field>
              </div>
              <p className="label">Name plus email or phone is enough.</p>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {status === 'error' && (
        <div role="alert" className="mt-8 border-2 border-dashed border-b p-4">
          <p className="display text-2xl font-bold">Something went wrong while sending your message.</p>
          <p className="mt-1 opacity-75">Please try again.</p>
          <button type="button" onClick={send} className={`${btn} mt-4`}>Retry</button>
        </div>
      )}

      <div className="mt-10 flex items-center justify-between">
        {step > 0 ? <button type="button" onClick={() => go(step - 1)} className="label u-link !opacity-80">← Back</button> : <span />}
        <button type="submit" disabled={!canContinue || status === 'sending'} className={btn}>{status === 'sending' ? 'Sending…' : step === STEPS.length - 1 ? 'Send' : 'Continue'}</button>
      </div>
    </form>
  )
}
