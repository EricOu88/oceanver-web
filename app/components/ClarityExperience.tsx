'use client'

import { useEffect, useState } from 'react'

const key = 'oceanver-clarity-experience-v1'
const domain = 'oceanver.com'
const project = 'zspuut2zha'
const cookiesVerified = process.env.NEXT_PUBLIC_CLARITY_COOKIE_DEFAULTS_VERIFIED === '1'
type Choice = 'granted' | 'denied'
type Clarity = ((...args: unknown[]) => void) & { q?: unknown[][] }
const browser = () => window as Window & { clarity?: Clarity; navigation?: EventTarget }
const gpc = () => (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true

function choice() {
  try { return localStorage.getItem(key) } catch { return null }
}

function clearCookies() {
  for (const name of ['_clck', '_clsk']) {
    const expired = name + '=; Max-Age=0; Path=/'
    document.cookie = expired
    document.cookie = expired + '; Domain=' + domain
  }
}

export function ClarityLoader() {
  useEffect(() => {
    const host = browser()
    if (gpc()) clearCookies()
    if (!cookiesVerified || !host.navigation || gpc() || choice() !== 'granted' || host.clarity) return
    if (!['/'].includes(location.pathname) || location.search || location.hash) return
    const input = 'input, textarea, select, [contenteditable]:not([contenteditable="false"])'
    if (document.activeElement?.closest(input)) return
    if (document.referrer) {
      const referrer = new URL(document.referrer)
      if (referrer.search || referrer.hash || !['/', '/privacy-policy'].includes(referrer.pathname)) return
    }
    const queue: Clarity = (...args) => { (queue.q ??= []).push(args) }
    host.clarity = queue
    queue('consentv2', { analytics_Storage: 'granted', ad_Storage: 'denied' })
    const script = document.createElement('script')
    script.async = true
    script.referrerPolicy = 'no-referrer'
    script.src = 'https://www.clarity.ms/tag/' + project
    document.body.setAttribute('data-clarity-mask', 'true')
    const stop = () => {
      if (host.clarity === queue) {
        queue.q = [['consentv2', { analytics_Storage: 'denied', ad_Storage: 'denied' }], ['stop']]
      } else host.clarity?.('stop')
      script.remove()
    }
    const leave = (event: MouseEvent) => {
      if (event.target instanceof Element && event.target.closest('a[href]')) stop()
    }
    const protectInput = (event: FocusEvent) => {
      if (event.target instanceof Element && event.target.closest(input)) stop()
    }
    const recheck = () => {
      if (gpc() || choice() !== 'granted') {
        stop()
        clearCookies()
      }
    }
    host.navigation.addEventListener('navigate', stop)
    document.addEventListener('click', leave, true)
    document.addEventListener('focusin', protectInput, true)
    document.addEventListener('submit', stop, true)
    window.addEventListener('storage', recheck)
    window.addEventListener('pagehide', stop)
    document.head.append(script)
    return () => {
      stop()
      if (host.clarity === queue) delete host.clarity
      host.navigation?.removeEventListener('navigate', stop)
      document.removeEventListener('click', leave, true)
      document.removeEventListener('focusin', protectInput, true)
      document.removeEventListener('submit', stop, true)
      window.removeEventListener('storage', recheck)
      window.removeEventListener('pagehide', stop)
    }
  }, [])
  return null
}

export function ClarityPreferences({ english = false }: { english?: boolean }) {
  const [status, setStatus] = useState('')
  const [blocked, setBlocked] = useState(false)
  useEffect(() => {
    setBlocked(gpc())
    setStatus(choice() ?? '')
  }, [])
  function save(next: Choice) {
    if (next === 'granted' && gpc()) return
    if (next === 'denied') {
      browser().clarity?.('consentv2', { analytics_Storage: 'denied', ad_Storage: 'denied' })
      browser().clarity?.('stop')
      clearCookies()
    }
    try { localStorage.setItem(key, next) } catch {
      setStatus('unavailable')
      return
    }
    if (next === 'denied' && status === 'granted') location.reload()
    setStatus(next)
  }
  return (
    <div className="space-y-2">
      <div className="flex flex-wrap gap-2">
        <button type="button" className="rounded border px-3 py-2" disabled={blocked} onClick={() => save('granted')}>{english ? 'Allow experience analytics' : '允许网站体验分析'}</button>
        <button type="button" className="rounded border px-3 py-2" onClick={() => save('denied')}>{status === 'granted' ? (english ? 'Withdraw consent' : '撤回同意') : (english ? 'Decline' : '拒绝')}</button>
      </div>
      <p role="status">
        {blocked ? (english ? 'Blocked by Global Privacy Control.' : '已按全局隐私控制信号阻止分析。')
          : status === 'granted' ? (cookiesVerified
            ? (english ? 'Allowed on eligible pages after a full page load.' : '已允许；符合条件的页面完整加载后生效。')
            : (english ? 'Preference saved. Analytics is not active on this preview.' : '偏好已保存。此预览不会启动体验分析。'))
          : status === 'unavailable' ? (english ? 'Could not save your choice.' : '无法保存您的选择。')
          : (english ? 'Experience analytics is off.' : '网站体验分析已关闭。')}
      </p>
      {status === 'granted' && !blocked && <a className="underline" href={english ? '/en' : '/'}>{english ? 'Open homepage' : '打开首页'}</a>}
    </div>
  )
}
