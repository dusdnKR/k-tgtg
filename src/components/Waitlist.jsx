import { useState } from 'react'
import { content } from '../content.js'

const STORAGE_KEY = 'k-tgto-waitlist'
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function readWaitlist() {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (stored === null) return { emails: [], error: false }

    const parsed = JSON.parse(stored)
    if (!Array.isArray(parsed) || parsed.some((email) => typeof email !== 'string')) {
      throw new TypeError('Stored waitlist must be an array of email addresses.')
    }

    const emails = [...new Set(parsed.map((email) => email.trim().toLowerCase()).filter(Boolean))]
    return { emails, error: false }
  } catch (error) {
    console.error('Could not read the waitlist from localStorage.', error)
    return { emails: [], error: true }
  }
}

function Waitlist() {
  const waitlistCopy = content.waitlist
  const [list, setList] = useState(readWaitlist)
  const [email, setEmail] = useState('')
  const [feedback, setFeedback] = useState(list.error ? 'storageError' : '')

  function handleSubmit(event) {
    event.preventDefault()
    const normalizedEmail = email.trim().toLowerCase()

    if (!EMAIL_PATTERN.test(normalizedEmail)) {
      setFeedback('error')
      return
    }

    const latestList = readWaitlist()
    if (latestList.error) {
      setList(latestList)
      setFeedback('storageError')
      return
    }

    if (latestList.emails.includes(normalizedEmail)) {
      setList(latestList)
      setFeedback('done')
      return
    }

    const nextEmails = [...latestList.emails, normalizedEmail]
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextEmails))
      setList({ emails: nextEmails, error: false })
      setEmail('')
      setFeedback('done')
    } catch (error) {
      console.error('Could not save the waitlist to localStorage.', error)
      setList({ ...latestList, error: true })
      setFeedback('storageError')
    }
  }

  const message = {
    error: waitlistCopy.error,
    done: waitlistCopy.done,
    storageError: waitlistCopy.storageError,
  }[feedback]

  return (
    <section className="waitlist-section section-pad" id={waitlistCopy.id}>
      <div className="page-width">
        <div className="waitlist-card">
          <div className="waitlist-heading">
            <p className="eyebrow">{waitlistCopy.eyebrow}</p>
            <h2>{waitlistCopy.title}</h2>
            <p>{waitlistCopy.description}</p>
          </div>
          <form className="waitlist-form" noValidate onSubmit={handleSubmit}>
            <label className="visually-hidden" htmlFor="waitlist-email">
              {waitlistCopy.emailLabel}
            </label>
            <input
              id="waitlist-email"
              name="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              placeholder={waitlistCopy.placeholder}
              value={email}
              aria-invalid={feedback === 'error'}
              aria-describedby="waitlist-feedback"
              onChange={(event) => setEmail(event.target.value)}
            />
            <button className="button button-primary" type="submit">
              {waitlistCopy.submit}
              <span className="button-arrow" aria-hidden="true">↗</span>
            </button>
          </form>
          {message && (
            <p
              className={`waitlist-feedback waitlist-feedback-${feedback}`}
              id="waitlist-feedback"
              role={feedback === 'error' || feedback === 'storageError' ? 'alert' : 'status'}
            >
              {message}
            </p>
          )}
          <p className="waitlist-count" aria-live="polite">
            {waitlistCopy.count.replace('{count}', list.emails.length)}
          </p>
        </div>
      </div>
    </section>
  )
}

export default Waitlist
