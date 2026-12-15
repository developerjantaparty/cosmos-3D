
import React, { useMemo, useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Search,
  Orbit,
  Menu,
  X,
  ChevronRight,
  RotateCcw,
  Maximize2,
  Volume2,
  VolumeX,
  Shuffle,
  Bookmark,
  ArrowUpRight,
  Info,
  Telescope,
  Sparkles,
  Play,
  SlidersHorizontal
} from 'lucide-react'

import SpaceScene from './components/SpaceScene'
import { planets, galaxies, stars, blackHoles } from './data/celestial'

const categories = [
  'Universe',
  'Galaxies',
  'Solar System',
  'Planets',
  'Stars',
  'Black Holes'
]

const allObjects = [
  ...planets.map(x => ({ ...x, category: 'Planet' })),
  ...galaxies.map(x => ({ ...x, category: 'Galaxy' })),
  ...stars.map(x => ({ ...x, category: 'Star' })),
  ...blackHoles.map(x => ({ ...x, category: 'Black hole' }))
]

const facts = [
  'A teaspoon of neutron-star material would have a mass of billions of tonnes on Earth.',
  'Sunlight takes about 8 minutes and 20 seconds to reach Earth.',
  'The Milky Way and Andromeda are moving toward each other and are expected to interact in several billion years.',
  'Neptune completes one orbit around the Sun in about 165 Earth years.',
  'The observable universe is about 93 billion light-years across.'
]

function App() {
  const [section, setSection] = useState('Universe')
  const [selected, setSelected] = useState(null)
  const [query, setQuery] = useState('')
  const [searchOpen, setSearchOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [started, setStarted] = useState(false)
  const [mode, setMode] = useState('universe')
  const [labels, setLabels] = useState(true)
  const [sound, setSound] = useState(false)
  const [favorites, setFavorites] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('cosmos-favorites') || '[]')
    } catch {
      return []
    }
  })
  const [factIndex, setFactIndex] = useState(0)

  const results = useMemo(() => {
    if (!query.trim()) return []

    return allObjects
      .filter(o => o.name.toLowerCase().includes(query.toLowerCase()))
      .slice(0, 7)
  }, [query])

  // Keep favorites synchronized with browser storage.
  useEffect(() => {
    try {
      localStorage.setItem('cosmos-favorites', JSON.stringify(favorites))
    } catch {
      // Storage may be unavailable in some browsers.
    }
  }, [favorites])

  const choose = (name) => {
    const item = allObjects.find(o => o.name === name)

    if (item) {
      setSelected(item)

      setSection(
        item.category === 'Planet'
          ? 'Planets'
          : item.category === 'Galaxy'
            ? 'Galaxies'
            : item.category === 'Star'
              ? 'Stars'
              : 'Black Holes'
      )
    } else if (name === 'Milky Way') {
      setSelected(galaxies[0])
    }
  }

  const toggleFavorite = () => {
    if (!selected) return

    setFavorites(prev =>
      prev.includes(selected.name)
        ? prev.filter(x => x !== selected.name)
        : [...prev, selected.name]
    )
  }

  const randomDiscovery = () => {
    if (!allObjects.length) return

    const item = allObjects[
      Math.floor(Math.random() * allObjects.length)
    ]

    choose(item.name)
  }

  const openSection = (s) => {
    setSection(s)
    setMenuOpen(false)
    setSelected(null)
    setSearchOpen(false)
    setMode(s === 'Solar System' ? 'solar' : 'universe')
  }

  const dataList =
    section === 'Galaxies'
      ? galaxies
      : section === 'Stars'
        ? stars
        : section === 'Black Holes'
          ? blackHoles
          : planets

  const copyDiscovery = async () => {
    if (!selected) return

    try {
      await navigator.clipboard.writeText(
        `${selected.name} — explored in COSMOS 3D`
      )
    } catch {
      console.warn('Clipboard access unavailable.')
    }
  }

  return (
    <main className="app-shell">

      {/* BACKGROUND */}
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      {/* HEADER */}
      <header className="topbar">

        <button
          className="brand"
          onClick={() => openSection('Universe')}
        >
          <span className="brand-mark">
            <Orbit size={20} />
          </span>

          <span>
            COSMOS
            <span className="brand-light">3D</span>

            <small>
              BEYOND EARTH. BEYOND IMAGINATION.
            </small>
          </span>
        </button>

        <nav className="desktop-nav">
          {categories.map(c => (
            <button
              key={c}
              className={section === c ? 'nav-active' : ''}
              onClick={() => openSection(c)}
            >
              {c}
            </button>
          ))}
        </nav>

        <div className="top-actions">

          <button
            className="icon-button"
            title="Toggle ambient sound"
            onClick={() => setSound(!sound)}
          >
            {sound ? <Volume2 size={17} /> : <VolumeX size={17} />}
          </button>

          <button
            className="explore-pill"
            onClick={() => setStarted(true)}
          >
            ENTER EXPLORER
            <ArrowUpRight size={15} />
          </button>

          <button
            className="mobile-menu"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>

        </div>
      </header>

      {/* MOBILE NAVIGATION */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mobile-nav"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
          >
            {categories.map(c => (
              <button
                key={c}
                onClick={() => openSection(c)}
              >
                {c}
                <ChevronRight size={16} />
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* HERO SECTION */}
      <section className="hero-stage">

        <div className="scene-wrap">
          <SpaceScene
            mode={mode}
            onSelect={choose}
            labels={labels}
          />
        </div>

        <div className="scene-vignette" />

        <div className="hero-copy">

          <div className="eyebrow">
            <span className="live-dot" />
            INTERACTIVE COSMIC ATLAS
            <span className="eyebrow-line" />
          </div>

          <h1>
            {section === 'Universe' ? (
              <>
                THE UNIVERSE
                <br />
                <em>IS YOURS</em> TO EXPLORE
              </>
            ) : section === 'Solar System' ? (
              <>
                OUR SOLAR
                <br />
                <em>NEIGHBOURHOOD</em>
              </>
            ) : (
              <>
                EXPLORE THE
                <br />
                <em>{section.toUpperCase()}</em>
              </>
            )}
          </h1>

          <p>
            {section === 'Universe'
              ? 'Discover galaxies, stars, planets and the mysteries of space.'
              : 'Travel through extraordinary celestial worlds and uncover the science behind them.'}
          </p>

          <div className="hero-buttons">

            <button
              className="primary-button"
              onClick={() => setStarted(true)}
            >
              <Telescope size={17} />
              EXPLORE THE UNIVERSE
              <ChevronRight size={16} />
            </button>

            <button
              className="secondary-button"
              onClick={randomDiscovery}
            >
              <Shuffle size={15} />
              RANDOM DISCOVERY
            </button>

          </div>

          <div className="hero-meta">
            <span><b>∞</b> INFINITE CURIOSITY</span>
            <span><b>3D</b> IMMERSIVE VIEW</span>
            <span><b>01</b> YOUR JOURNEY STARTS HERE</span>
          </div>

        </div>

        {/* RIGHT RAIL */}
        <div className="right-rail">

          <div className="rail-label">
            NAVIGATION MODE
          </div>

          <button
            className={mode === 'universe' ? 'rail-active' : ''}
            onClick={() => {
              setMode('universe')
              setSection('Universe')
            }}
          >
            <Sparkles size={16} />
            <span>Deep space</span>
          </button>

          <button
            className={mode === 'solar' ? 'rail-active' : ''}
            onClick={() => {
              setMode('solar')
              setSection('Solar System')
            }}
          >
            <Orbit size={16} />
            <span>Solar system</span>
          </button>

          <div className="rail-divider" />

          <button onClick={() => setLabels(!labels)}>
            <SlidersHorizontal size={16} />
            <span>{labels ? 'Labels on' : 'Labels off'}</span>
          </button>

          <button
            onClick={() =>
              setFactIndex(i => (i + 1) % facts.length)
            }
          >
            <Info size={16} />
            <span>Cosmic fact</span>
          </button>

        </div>

        {/* SCENE CONTROLS */}
        <div className="scene-controls">

          <span className="control-hint">
            <span className="mouse-icon">⌖</span>
            DRAG TO ROTATE
            <i />
            SCROLL TO ZOOM
          </span>

          <button
            className="round-control"
            title="Reset view"
            onClick={() => {
              setMode('universe')
              setSection('Universe')
            }}
          >
            <RotateCcw size={15} />
          </button>

          <button
            className="round-control"
            title="Fullscreen"
            onClick={() =>
              document.documentElement.requestFullscreen?.()
            }
          >
            <Maximize2 size={15} />
          </button>

        </div>

        <div className="hero-index">
          <span>01</span> / 08
          <div />
        </div>

      </section>

      {/* DISCOVERY DIRECTORY */}
      <section className="discovery-strip">

        <div className="strip-intro">
          <span className="section-kicker">
            THE COSMIC DIRECTORY
          </span>

          <h2>
            Choose your <em>destination.</em>
          </h2>
        </div>

        <div className="destination-grid">

          {[
            ['Galaxies', 'Spiral worlds of stars', '✳', '7 objects'],
            ['Solar System', 'Our celestial family', '◉', '8 planets'],
            ['Planets', 'Worlds near and far', '◌', '9 worlds'],
            ['Stars', 'Engines of the cosmos', '✦', '8 stars'],
            ['Black Holes', 'Where spacetime bends', '◉', '2 landmarks']
          ].map(([name, desc, icon, count]) => (
            <button
              className="destination-card"
              key={name}
              onClick={() => openSection(name)}
            >
              <span className="destination-icon">{icon}</span>
              <span className="destination-count">{count}</span>
              <strong>{name}</strong>
              <small>{desc}</small>
              <ChevronRight
                className="destination-arrow"
                size={17}
              />
            </button>
          ))}

        </div>
      </section>

      {/* LOWER CONTENT */}
      <section className="lower-content">

        <div className="directory-heading">

          <div>
            <span className="section-kicker">
              FIELD GUIDE / {section.toUpperCase()}
            </span>

            <h2>
              {section === 'Universe'
                ? 'Featured discoveries'
                : section === 'Solar System'
                  ? 'The planetary lineup'
                  : section + ' directory'}
            </h2>
          </div>

          <div className="directory-actions">

            <div className="search-box">

              <Search size={16} />

              <input
                value={query}
                onChange={e => {
                  setQuery(e.target.value)
                  setSearchOpen(true)
                }}
                onFocus={() => setSearchOpen(true)}
                onBlur={() => {
                  setTimeout(() => setSearchOpen(false), 150)
                }}
                placeholder="Search the cosmos..."
              />

              {query && (
                <button
                  onClick={() => {
                    setQuery('')
                    setSearchOpen(false)
                  }}
                >
                  ×
                </button>
              )}

              {searchOpen && query && (
                <div className="search-results">

                  {results.length ? (
                    results.map(o => (
                      <button
                        key={o.name}
                        onMouseDown={e => e.preventDefault()}
                        onClick={() => {
                          choose(o.name)
                          setSearchOpen(false)
                          setQuery('')
                        }}
                      >
                        <span>{o.name}</span>
                        <small>{o.category}</small>
                      </button>
                    ))
                  ) : (
                    <div className="no-results">
                      No objects found
                    </div>
                  )}

                </div>
              )}

            </div>

            <button
              className="small-outline"
              onClick={randomDiscovery}
            >
              <Shuffle size={14} />
              Surprise me
            </button>

          </div>
        </div>

        {/* OBJECT GRID */}
        <div className="object-grid">

          {dataList.map((item, i) => (
            <motion.button
              layout
              key={item.name}
              className="object-card"
              onClick={() => choose(item.name)}
              whileHover={{ y: -5 }}
            >
              <div className="object-art">

                <div
                  className={`orb orb-${i % 8}`}
                  style={{
                    '--orb':
                      item.color ||
                      ['#8b78ff', '#4ec9df', '#dba5ff'][i % 3]
                  }}
                />

                <span className="object-number">
                  {String(i + 1).padStart(2, '0')}
                </span>

                <ArrowUpRight
                  size={17}
                  className="object-open"
                />

              </div>

              <div className="object-info">
                <span>
                  {item.type || item.category || 'COSMIC OBJECT'}
                </span>

                <strong>{item.name}</strong>

                <small>
                  {item.distance || 'Explore object details'}
                </small>
              </div>

            </motion.button>
          ))}

        </div>

        {/* COSMIC FACT */}
        <div className="fact-banner">

          <div className="fact-symbol">✧</div>

          <div>
            <span className="section-kicker">
              A MOMENT OF COSMIC PERSPECTIVE
            </span>

            <p>{facts[factIndex]}</p>
          </div>

          <button
            onClick={() =>
              setFactIndex(i => (i + 1) % facts.length)
            }
          >
            ANOTHER FACT
            <ChevronRight size={15} />
          </button>

        </div>

      </section>

      {/* FOOTER */}
      <footer>
        <div className="footer-brand">
          COSMOS<span>3D</span>
        </div>

        <p>Built for the curious. Inspired by the infinite.</p>

        <span>
          SCIENTIFIC VALUES ARE APPROXIMATE WHERE NOTED ·
          VISUAL SCALE IS NOT REALISTIC
        </span>
      </footer>

      {/* DETAIL PANEL */}
      <AnimatePresence>
        {selected && (
          <motion.aside
            className="detail-panel"
            initial={{ x: 480, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 480, opacity: 0 }}
            transition={{
              type: 'spring',
              damping: 27,
              stiffness: 220
            }}
          >

            <div className="panel-top">

              <span className="section-kicker">
                COSMIC DATABASE / {selected.category || 'OBJECT'}
              </span>

              <button
                className="close-button"
                onClick={() => setSelected(null)}
              >
                <X size={19} />
              </button>

            </div>

            <div className="panel-art">

              <div
                className="panel-orb"
                style={{
                  '--orb': selected.color || '#9d83ff'
                }}
              />

              <span>CELESTIAL BODY</span>

            </div>

            <div className="panel-title-row">

              <div>
                <h2>{selected.name}</h2>

                <p>
                  {selected.type ||
                    selected.category ||
                    'Deep space object'}
                </p>
              </div>

              <button
                className={`favorite-button ${
                  favorites.includes(selected.name)
                    ? 'favorited'
                    : ''
                }`}
                onClick={toggleFavorite}
              >
                <Bookmark
                  size={17}
                  fill={
                    favorites.includes(selected.name)
                      ? 'currentColor'
                      : 'none'
                  }
                />
              </button>

            </div>

            {selected.fact && (
              <div className="fact-callout">
                <Sparkles size={16} />
                <p>{selected.fact}</p>
              </div>
            )}

            <div className="data-heading">
              OBSERVATIONAL DATA
              <span>ⓘ VALUES MAY BE ESTIMATES</span>
            </div>

            <div className="data-grid">

              {Object.entries(selected)
                .filter(([k, v]) =>
                  ![
                    'name',
                    'type',
                    'color',
                    'size',
                    'fact',
                    'category'
                  ].includes(k) &&
                  typeof v === 'string'
                )
                .map(([k, v]) => (
                  <div className="data-cell" key={k}>
                    <span>
                      {k.replace(/([A-Z])/g, ' $1').toUpperCase()}
                    </span>
                    <strong>{v}</strong>
                  </div>
                ))}

            </div>

            <div className="panel-note">
              Scientific reference values are rounded and may vary
              by source or measurement method. The 3D scene is a
              visual simulation and is not displayed to astronomical scale.
            </div>

            <button
              className="panel-share"
              onClick={copyDiscovery}
            >
              <ArrowUpRight size={16} />
              COPY DISCOVERY
            </button>

          </motion.aside>
        )}
      </AnimatePresence>

      {/* WELCOME OVERLAY */}
      <AnimatePresence>
        {started && (
          <motion.div
            className="welcome-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >

            <div className="welcome-card">

              <button
                className="close-button welcome-close"
                onClick={() => setStarted(false)}
              >
                <X />
              </button>

              <div className="welcome-orbit">
                <Orbit size={40} />
              </div>

              <span className="section-kicker">
                COSMOS 3D / EXPLORATION PROTOCOL
              </span>

              <h2>
                THE UNIVERSE IS
                <br />
                <em>YOURS TO EXPLORE.</em>
              </h2>

              <p>
                Use your mouse or touch to orbit the scene.
                Scroll or pinch to zoom. Select a celestial object
                to open its field notes.
              </p>

              <div className="welcome-tips">
                <span>01 / DRAG TO ROTATE</span>
                <span>02 / SCROLL TO ZOOM</span>
                <span>03 / CLICK TO DISCOVER</span>
              </div>

              <button
                className="primary-button"
                onClick={() => setStarted(false)}
              >
                <Play size={16} />
                BEGIN EXPLORATION
              </button>

            </div>

          </motion.div>
        )}
      </AnimatePresence>

    </main>
  )
}

export default App
