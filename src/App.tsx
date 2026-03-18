import { useState } from 'react'
import './App.css'

interface OGData {
  title: string
  description: string
  image: string
  siteName: string
  url: string
  twitterCard: 'summary' | 'summary_large_image'
}

const defaults: OGData = {
  title: 'My Awesome Page',
  description: 'Check out this amazing content that will blow your mind. Perfect for sharing on social media.',
  image: 'https://picsum.photos/1200/630',
  siteName: 'example.com',
  url: 'https://example.com/my-page',
  twitterCard: 'summary_large_image',
}

function App() {
  const [og, setOg] = useState<OGData>(defaults)
  const [copied, setCopied] = useState(false)

  const update = (field: keyof OGData, value: string) => {
    setOg(prev => ({ ...prev, [field]: value }))
  }

  const domain = (() => {
    try { return new URL(og.url).hostname } catch { return og.siteName || 'example.com' }
  })()

  const metaTags = `<meta property="og:title" content="${og.title}" />
<meta property="og:description" content="${og.description}" />
<meta property="og:image" content="${og.image}" />
<meta property="og:site_name" content="${og.siteName}" />
<meta property="og:url" content="${og.url}" />
<meta property="og:type" content="website" />
<meta name="twitter:card" content="${og.twitterCard}" />
<meta name="twitter:title" content="${og.title}" />
<meta name="twitter:description" content="${og.description}" />
<meta name="twitter:image" content="${og.image}" />`

  const copyTags = () => {
    navigator.clipboard.writeText(metaTags)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const titleWarn = og.title.length > 60
  const descWarn = og.description.length > 160

  return (
    <div className="app">
      <header>
        <h1>OG Preview</h1>
        <p className="subtitle">Preview how your page looks when shared on social media</p>
      </header>

      <div className="layout">
        <section className="form-section">
          <h2>Meta Tags</h2>

          <label>
            <span>og:title {titleWarn && <span className="warn">({og.title.length}/60 - too long!)</span>}</span>
            <input value={og.title} onChange={e => update('title', e.target.value)} placeholder="Page title" />
          </label>

          <label>
            <span>og:description {descWarn && <span className="warn">({og.description.length}/160 - too long!)</span>}</span>
            <textarea value={og.description} onChange={e => update('description', e.target.value)} placeholder="Page description" rows={3} />
          </label>

          <label>
            <span>og:image (URL)</span>
            <input value={og.image} onChange={e => update('image', e.target.value)} placeholder="https://example.com/image.jpg" />
          </label>

          <label>
            <span>og:site_name</span>
            <input value={og.siteName} onChange={e => update('siteName', e.target.value)} placeholder="My Website" />
          </label>

          <label>
            <span>og:url</span>
            <input value={og.url} onChange={e => update('url', e.target.value)} placeholder="https://example.com/page" />
          </label>

          <label>
            <span>twitter:card</span>
            <select value={og.twitterCard} onChange={e => update('twitterCard', e.target.value)}>
              <option value="summary_large_image">summary_large_image</option>
              <option value="summary">summary</option>
            </select>
          </label>

          <button className="copy-btn" onClick={copyTags}>
            {copied ? 'Copied!' : 'Copy Meta Tags'}
          </button>

          <pre className="code-block">{metaTags}</pre>
        </section>

        <section className="preview-section">
          <h2>Previews</h2>

          {/* Google */}
          <div className="preview-card">
            <h3>Google Search</h3>
            <div className="google-preview">
              <div className="google-url">{og.url || 'https://example.com'}</div>
              <div className="google-title">{og.title || 'Page Title'}</div>
              <div className="google-desc">{og.description || 'Page description will appear here...'}</div>
            </div>
          </div>

          {/* Twitter/X */}
          <div className="preview-card">
            <h3>Twitter / X</h3>
            <div className={`twitter-preview ${og.twitterCard === 'summary' ? 'twitter-summary' : ''}`}>
              {og.twitterCard === 'summary_large_image' ? (
                <>
                  <div className="twitter-img-wrap">
                    {og.image ? <img src={og.image} alt="" onError={e => (e.currentTarget.style.display = 'none')} /> : <div className="img-placeholder" />}
                  </div>
                  <div className="twitter-body">
                    <div className="twitter-domain">{domain}</div>
                    <div className="twitter-title">{og.title || 'Title'}</div>
                    <div className="twitter-desc">{og.description || 'Description'}</div>
                  </div>
                </>
              ) : (
                <>
                  <div className="twitter-sm-img">
                    {og.image ? <img src={og.image} alt="" onError={e => (e.currentTarget.style.display = 'none')} /> : <div className="img-placeholder" />}
                  </div>
                  <div className="twitter-body">
                    <div className="twitter-domain">{domain}</div>
                    <div className="twitter-title">{og.title || 'Title'}</div>
                    <div className="twitter-desc">{og.description || 'Description'}</div>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* LinkedIn */}
          <div className="preview-card">
            <h3>LinkedIn</h3>
            <div className="linkedin-preview">
              <div className="linkedin-img-wrap">
                {og.image ? <img src={og.image} alt="" onError={e => (e.currentTarget.style.display = 'none')} /> : <div className="img-placeholder" />}
              </div>
              <div className="linkedin-body">
                <div className="linkedin-title">{og.title || 'Title'}</div>
                <div className="linkedin-source">{og.siteName || domain}</div>
              </div>
            </div>
          </div>

          {/* Facebook */}
          <div className="preview-card">
            <h3>Facebook</h3>
            <div className="facebook-preview">
              <div className="facebook-img-wrap">
                {og.image ? <img src={og.image} alt="" onError={e => (e.currentTarget.style.display = 'none')} /> : <div className="img-placeholder" />}
              </div>
              <div className="facebook-body">
                <div className="facebook-domain">{domain.toUpperCase()}</div>
                <div className="facebook-title">{og.title || 'Title'}</div>
                <div className="facebook-desc">{og.description || 'Description'}</div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}

export default App
