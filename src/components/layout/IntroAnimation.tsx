import { useEffect, useState } from 'react'

const SESSION_KEY = 'greenspace_intro_played'

export default function IntroAnimation() {
  const [visible, setVisible] = useState(() => !sessionStorage.getItem(SESSION_KEY))
  const [exiting, setExiting] = useState(false)

  useEffect(() => {
    if (sessionStorage.getItem(SESSION_KEY)) {
      return
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    document.body.classList.add('intro-active')

    const exitTimer = window.setTimeout(() => {
      setExiting(true)
      document.body.classList.remove('intro-active')
      sessionStorage.setItem(SESSION_KEY, 'true')
      window.setTimeout(() => setVisible(false), 950)
    }, reducedMotion ? 400 : 2000)

    return () => {
      window.clearTimeout(exitTimer)
      document.body.classList.remove('intro-active')
    }
  }, [])

  if (!visible) return null

  return (
    <div className={`intro-preloader${exiting ? ' intro-exit' : ''}`} aria-hidden="true">
      <div className="intro-logo intro-shimmer">
        <svg className="intro-svg" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
          <circle className="intro-ring" cx="50" cy="50" r="46" />
          <path className="intro-leaf" d="M27 72 C24 50, 38 30, 70 28 C72 56, 56 72, 34 68" />
          <path className="intro-vein" d="M28 71 C38 58, 48 48, 56 44" />
        </svg>
      </div>
    </div>
  )
}
