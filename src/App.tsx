import { useEffect, useMemo, useState } from 'react'

type Plan = 'free' | 'premium'
type Template = {
  id: string
  name: string
  category: string
  plan: Plan
  price: number
  rating: number
  uses: string
  hue: number
  tagline: string
  features: string[]
}
type User = { id: string; name: string; email: string; role: 'user' | 'admin'; access: string[] }

const TEMPLATES: Template[] = [
  { id: 'nebula-agency', name: 'Nebula Agency', category: 'Agency', plan: 'premium', price: 49, rating: 4.9, uses: '12.4k', hue: 262, tagline: 'Floating 3D hero, case-study orbits, client logos in depth.', features: ['3D hero', 'Portfolio', 'Booking form'] },
  { id: 'orbit-shop', name: 'Orbit Shop', category: 'E-commerce', plan: 'premium', price: 59, rating: 4.8, uses: '9.1k', hue: 190, tagline: 'Products rotate in space. Cart, checkout and offers built in.', features: ['Product 3D', 'Cart', 'Offers'] },
  { id: 'acadivo-school', name: 'Academy Pro', category: 'Academy', plan: 'free', price: 0, rating: 4.9, uses: '18k', hue: 160, tagline: 'Courses, fees, attendance and admissions for academies.', features: ['Courses', 'Fees', 'Admissions'] },
  { id: 'folio-x', name: 'Folio X', category: 'Portfolio', plan: 'free', price: 0, rating: 4.7, uses: '22k', hue: 24, tagline: 'A personal brand stage with tilting project cards.', features: ['Projects', 'Resume', 'Contact'] },
  { id: 'saffron-dine', name: 'Saffron Dine', category: 'Restaurant', plan: 'premium', price: 39, rating: 4.8, uses: '7.6k', hue: 36, tagline: 'Menu in 3D layers, table booking and chef stories.', features: ['Menu', 'Booking', 'Gallery'] },
  { id: 'clinic-care', name: 'Clinic Care', category: 'Business', plan: 'free', price: 0, rating: 4.6, uses: '6.2k', hue: 205, tagline: 'Doctors, appointments and services with calm depth.', features: ['Doctors', 'Appointments', 'Services'] },
  { id: 'estate-3d', name: 'Estate 3D', category: 'Business', plan: 'premium', price: 69, rating: 5.0, uses: '5.4k', hue: 330, tagline: 'Property tours, floor cards and agent profiles in 3D.', features: ['Listings', 'Tours', 'Agents'] },
  { id: 'startup-launch', name: 'Startup Launch', category: 'Agency', plan: 'free', price: 0, rating: 4.7, uses: '15k', hue: 280, tagline: 'Landing page that looks funded from day one.', features: ['Landing', 'Pricing', 'Waitlist'] },
]

const SEED_USERS: User[] = [
  { id: 'u1', name: 'Humayoon (Admin)', email: 'shwebstudio1@gmail.com', role: 'admin', access: TEMPLATES.map((t) => t.id) },
  { id: 'u2', name: 'Ayesha Khan', email: 'ayesha@example.com', role: 'user', access: ['nebula-agency'] },
  { id: 'u3', name: 'Ali Raza', email: 'ali@example.com', role: 'user', access: [] },
  { id: 'u4', name: 'Sara Malik', email: 'sara@example.com', role: 'user', access: ['orbit-shop', 'estate-3d'] },
]

const CATEGORIES = ['All', 'Agency', 'E-commerce', 'Academy', 'Portfolio', 'Restaurant', 'Business']

function load<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

function Preview3D({ t, big = false }: { t: Template; big?: boolean }) {
  return (
    <div className={`preview ${big ? 'preview-big' : ''}`} style={{ ['--hue' as string]: t.hue }} aria-hidden="true">
      <div className="preview-glow" />
      <div className="browser3d">
        <div className="browser-bar"><i /><i /><i /><span>{t.id}.pressora.site</span></div>
        <div className="browser-hero">
          <div className="hero-line wide" />
          <div className="hero-line" />
          <div className="hero-btn" />
          <div className="orb orb-a" />
          <div className="orb orb-b" />
          <div className="float-card fc-a" />
          <div className="float-card fc-b" />
          <div className="float-card fc-c" />
        </div>
      </div>
      <div className="preview-shadow" />
    </div>
  )
}

export default function App() {
  const [view, setView] = useState<'home' | 'admin' | 'mine'>(() =>
    location.hash === '#/admin' ? 'admin' : location.hash === '#/mine' ? 'mine' : 'home',
  )
  const [users, setUsers] = useState<User[]>(() => load('pressora_users', SEED_USERS))
  const [templates, setTemplates] = useState<Template[]>(() => load('pressora_templates', TEMPLATES))
  const [currentId, setCurrentId] = useState<string | null>(() => load('pressora_current', null))
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const [planFilter, setPlanFilter] = useState<'all' | Plan>('all')
  const [selected, setSelected] = useState<Template | null>(null)
  const [loginOpen, setLoginOpen] = useState(false)
  const [toast, setToast] = useState('')
  const [adminUser, setAdminUser] = useState('u2')

  const current = users.find((u) => u.id === currentId) ?? null

  useEffect(() => { localStorage.setItem('pressora_users', JSON.stringify(users)) }, [users])
  useEffect(() => { localStorage.setItem('pressora_templates', JSON.stringify(templates)) }, [templates])
  useEffect(() => { localStorage.setItem('pressora_current', JSON.stringify(currentId)) }, [currentId])
  useEffect(() => {
    location.hash = view === 'home' ? '/' : `/${view}`
  }, [view])

  const filtered = useMemo(
    () =>
      templates.filter(
        (t) =>
          (category === 'All' || t.category === category) &&
          (planFilter === 'all' || t.plan === planFilter) &&
          (t.name + t.category + t.tagline).toLowerCase().includes(query.toLowerCase()),
      ),
    [templates, category, planFilter, query],
  )

  const canUse = (t: Template) =>
    !!current && (t.plan === 'free' || current.role === 'admin' || current.access.includes(t.id))

  const notify = (msg: string) => {
    setToast(msg)
    window.setTimeout(() => setToast(''), 3600)
  }

  const useTemplate = (t: Template) => {
    if (!current) { setLoginOpen(true); return }
    if (!canUse(t)) { notify(`"${t.name}" premium hai — admin access de to unlock hoga.`); return }
    notify(`"${t.name}" tumhari site par lag gaya (demo). Customize shuru karo!`)
    setSelected(null)
  }

  const googleLogin = (asAdmin = false) => {
    // DEMO ONLY: real Google OAuth needs a Google Client ID + backend session.
    setCurrentId(asAdmin ? 'u1' : 'u2')
    setLoginOpen(false)
    notify(asAdmin ? 'Admin Google account se login ho gaya (demo).' : 'Google se login ho gaya (demo).')
    if (asAdmin) setView('admin')
  }

  const toggleAccess = (userId: string, templateId: string) =>
    setUsers((prev) =>
      prev.map((u) =>
        u.id !== userId
          ? u
          : { ...u, access: u.access.includes(templateId) ? u.access.filter((a) => a !== templateId) : [...u.access, templateId] },
      ),
    )

  const togglePlan = (id: string) =>
    setTemplates((prev) =>
      prev.map((t) =>
        t.id === id
          ? { ...t, plan: t.plan === 'free' ? 'premium' : 'free', price: t.plan === 'free' ? 49 : 0 }
          : t,
      ),
    )

  const adminTarget = users.find((u) => u.id === adminUser) ?? users[1]

  return (
    <div className="page">
      <div className="bg-orbs" aria-hidden="true"><i /><i /><i /></div>

      <header className="nav">
        <a className="logo" href="#/" onClick={() => setView('home')}>
          <span className="logo-mark">P</span> Pressora
        </a>
        <nav>
          <button className={view === 'home' ? 'on' : ''} onClick={() => setView('home')}>Templates</button>
          <button className={view === 'mine' ? 'on' : ''} onClick={() => (current ? setView('mine') : setLoginOpen(true))}>My Templates</button>
          <button className={view === 'admin' ? 'on' : ''} onClick={() => setView('admin')}>Admin Panel</button>
        </nav>
        {current ? (
          <div className="user-chip">
            <span className="avatar">{current.name[0]}</span>
            <span>{current.name}</span>
            <button onClick={() => { setCurrentId(null); setView('home') }}>Logout</button>
          </div>
        ) : (
          <button className="btn btn-google" onClick={() => setLoginOpen(true)}>
            <span className="g">G</span> Sign in with Google
          </button>
        )}
      </header>

      {view === 'home' && (
        <main>
          <section className="hero">
            <p className="eyebrow">Free &amp; Premium 3D Themes</p>
            <h1>
              Websites that <span className="grad">float off</span> the screen.
            </h1>
            <p className="sub">
              Pressora is the template platform for iconic 3D websites. Pick a theme, sign in with
              Google, and launch — free templates for everyone, premium unlocked by admin access.
            </p>
            <div className="hero-cta">
              <a className="btn btn-primary" href="#templates">Browse Templates</a>
              <button className="btn btn-ghost" onClick={() => setLoginOpen(true)}>Start with Google</button>
            </div>
            <div className="hero-stage">
              <Preview3D t={templates[0]} big />
            </div>
            <div className="stats">
              <div><strong>{templates.length}</strong><span>3D templates</span></div>
              <div><strong>{templates.filter((t) => t.plan === 'free').length} free</strong><span>no card needed</span></div>
              <div><strong>{templates.filter((t) => t.plan === 'premium').length} premium</strong><span>admin unlocked</span></div>
            </div>
          </section>

          <section id="templates" className="section">
            <h2>Template Library</h2>
            <div className="toolbar">
              <input
                aria-label="Search templates"
                placeholder="Search templates…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              <div className="chips">
                {CATEGORIES.map((c) => (
                  <button key={c} className={category === c ? 'chip on' : 'chip'} onClick={() => setCategory(c)}>{c}</button>
                ))}
              </div>
              <div className="chips">
                {(['all', 'free', 'premium'] as const).map((p) => (
                  <button key={p} className={planFilter === p ? 'chip on' : 'chip'} onClick={() => setPlanFilter(p)}>
                    {p === 'all' ? 'All plans' : p === 'free' ? 'Free' : 'Premium'}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid">
              {filtered.map((t) => (
                <article className="card" key={t.id}>
                  <Preview3D t={t} />
                  <div className="card-body">
                    <div className="card-top">
                      <h3>{t.name}</h3>
                      <span className={`badge ${t.plan}`}>{t.plan === 'free' ? 'FREE' : `PREMIUM $${t.price}`}</span>
                    </div>
                    <p>{t.tagline}</p>
                    <div className="meta">★ {t.rating.toFixed(1)} · {t.uses} sites · {t.category}</div>
                    <div className="features">{t.features.map((f) => <span key={f}>{f}</span>)}</div>
                    <div className="card-actions">
                      <button className="btn btn-ghost" onClick={() => setSelected(t)}>Live Preview</button>
                      <button className="btn btn-primary" onClick={() => useTemplate(t)}>
                        {canUse(t) ? 'Use Template' : t.plan === 'premium' && current ? '🔒 Locked' : 'Use Template'}
                      </button>
                    </div>
                  </div>
                </article>
              ))}
              {filtered.length === 0 && <p className="empty">Koi template match nahi hua — search badal kar dekho.</p>}
            </div>
          </section>

          <section className="section how">
            <h2>How Pressora works</h2>
            <div className="steps">
              <div><strong>1</strong><h3>Google se login</h3><p>Har user apne Google account se sign in karta hai.</p></div>
              <div><strong>2</strong><h3>Template chuno</h3><p>Free templates sab ke liye, premium admin unlock karta hai.</p></div>
              <div><strong>3</strong><h3>Site launch</h3><p>Admin panel se control hota hai kon sa user kon sa template use kar sakta hai.</p></div>
            </div>
          </section>
        </main>
      )}

      {view === 'mine' && current && (
        <main className="section">
          <h2>My Templates — {current.name}</h2>
          <p className="sub">Free templates + jo premium admin ne tumhein unlock kiye hain.</p>
          <div className="grid">
            {templates.filter(canUse).map((t) => (
              <article className="card" key={t.id}>
                <Preview3D t={t} />
                <div className="card-body">
                  <div className="card-top"><h3>{t.name}</h3><span className={`badge ${t.plan}`}>{t.plan.toUpperCase()}</span></div>
                  <p>{t.tagline}</p>
                  <button className="btn btn-primary" onClick={() => useTemplate(t)}>Use Template</button>
                </div>
              </article>
            ))}
          </div>
        </main>
      )}

      {view === 'admin' && (
        <main className="section admin">
          <h2>Admin Panel</h2>
          {current?.role !== 'admin' ? (
            <div className="panel">
              <p>Ye panel sirf admin ke liye hai. Demo mein admin Google account se login karo:</p>
              <button className="btn btn-primary" onClick={() => googleLogin(true)}>Admin Google Login (demo)</button>
            </div>
          ) : (
            <>
              <div className="stats">
                <div><strong>{users.length}</strong><span>users</span></div>
                <div><strong>{templates.length}</strong><span>templates</span></div>
                <div><strong>{users.reduce((n, u) => n + u.access.length, 0)}</strong><span>premium grants</span></div>
              </div>

              <div className="panel">
                <h3>User access control</h3>
                <p className="sub">User chuno, phir har premium template ka access on/off karo. Free templates sab ko milte hain.</p>
                <div className="chips">
                  {users.filter((u) => u.role === 'user').map((u) => (
                    <button key={u.id} className={adminUser === u.id ? 'chip on' : 'chip'} onClick={() => setAdminUser(u.id)}>
                      {u.name}
                    </button>
                  ))}
                </div>
                <p className="meta">{adminTarget.name} · {adminTarget.email}</p>
                <table className="table">
                  <thead><tr><th>Template</th><th>Plan</th><th>Access</th></tr></thead>
                  <tbody>
                    {templates.map((t) => {
                      const granted = t.plan === 'free' || adminTarget.access.includes(t.id)
                      return (
                        <tr key={t.id}>
                          <td>{t.name}</td>
                          <td><span className={`badge ${t.plan}`}>{t.plan.toUpperCase()}</span></td>
                          <td>
                            {t.plan === 'free' ? (
                              <span className="ok">Sab ke liye free</span>
                            ) : (
                              <button
                                className={`switch ${granted ? 'on' : ''}`}
                                aria-label={`Toggle ${t.name} access`}
                                onClick={() => toggleAccess(adminTarget.id, t.id)}
                              >
                                <i /> {granted ? 'Unlocked' : 'Locked'}
                              </button>
                            )}
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>

              <div className="panel">
                <h3>Templates manage karo</h3>
                <table className="table">
                  <thead><tr><th>Template</th><th>Category</th><th>Plan</th><th>Action</th></tr></thead>
                  <tbody>
                    {templates.map((t) => (
                      <tr key={t.id}>
                        <td>{t.name}</td><td>{t.category}</td>
                        <td><span className={`badge ${t.plan}`}>{t.plan === 'free' ? 'FREE' : `$${t.price}`}</span></td>
                        <td>
                          <button className="btn btn-ghost small" onClick={() => togglePlan(t.id)}>
                            {t.plan === 'free' ? 'Premium karo' : 'Free karo'}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </main>
      )}

      <footer>
        <strong>Pressora</strong> — 3D website templates, free &amp; premium.
        <span> SEO-ready · Google sign-in · Admin-controlled access</span>
      </footer>

      {selected && (
        <div className="modal-back" onClick={() => setSelected(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <button className="close" onClick={() => setSelected(null)} aria-label="Close">×</button>
            <Preview3D t={selected} big />
            <h3>{selected.name} <span className={`badge ${selected.plan}`}>{selected.plan === 'free' ? 'FREE' : `PREMIUM $${selected.price}`}</span></h3>
            <p>{selected.tagline}</p>
            <div className="features">{selected.features.map((f) => <span key={f}>{f}</span>)}</div>
            <button className="btn btn-primary" onClick={() => useTemplate(selected)}>
              {canUse(selected) ? 'Use this template' : 'Unlock / Login'}
            </button>
          </div>
        </div>
      )}

      {loginOpen && (
        <div className="modal-back" onClick={() => setLoginOpen(false)}>
          <div className="modal login" onClick={(e) => e.stopPropagation()}>
            <button className="close" onClick={() => setLoginOpen(false)} aria-label="Close">×</button>
            <span className="logo-mark big">P</span>
            <h3>Sign in to Pressora</h3>
            <p>Har user Google account se login karega. Admin panel se decide hoga kon sa template use kar sakta hai.</p>
            <button className="btn btn-google wide" onClick={() => googleLogin(false)}>
              <span className="g">G</span> Continue with Google
            </button>
            <button className="btn btn-ghost wide" onClick={() => googleLogin(true)}>
              Admin Google account (demo)
            </button>
            <p className="fine">Demo login hai — real Google OAuth ke liye Google Client ID + backend lagega, deploy se pehle set hoga.</p>
          </div>
        </div>
      )}

      {toast && <div className="toast">{toast}</div>}
    </div>
  )
}
