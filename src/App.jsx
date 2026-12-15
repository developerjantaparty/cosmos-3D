
    {/* DETAIL PANEL */}
    <AnimatePresence>
      {selected && (
        <motion.aside
          className="detail-panel"
          initial={{ x: 480, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: 480, opacity: 0 }}
          transition={{ type: 'spring', damping: 27, stiffness: 220 }}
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
              style={{ '--orb': selected.color || '#9d83ff' }}
            />
            <span>CELESTIAL BODY</span>
          </div>

          <div className="panel-title-row">
            <div>
              <h2>{selected.name}</h2>
              <p>{selected.type || selected.category || 'Deep space object'}</p>
            </div>

            <button
              className={`favorite-button ${
                favorites.includes(selected.name) ? 'favorited' : ''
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
              .filter(
                ([k, v]) =>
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
            Scientific reference values are rounded and may vary by source
            or measurement method. The 3D scene is a visual simulation and
            is not displayed to astronomical scale.
          </div>

          <button
            className="panel-share"
            onClick={() =>
              navigator.clipboard?.writeText(
                `${selected.name} — explored in COSMOS 3D`
              )
            }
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
              Use your mouse or touch to orbit the scene. Scroll or pinch
              to zoom. Select a celestial object to open its field notes.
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
}

export default App
