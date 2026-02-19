import { useEffect } from 'react'

function SEO({ 
  title, 
  description, 
  keywords = '',
  canonical = '',
  ogImage = '/og-image.png'
}) {
  useEffect(() => {
    // Update title
    document.title = title

    // Helper to update or create meta tag
    const updateMeta = (name, content, property = false) => {
      const attr = property ? 'property' : 'name'
      let meta = document.querySelector(`meta[${attr}="${name}"]`)
      if (!meta) {
        meta = document.createElement('meta')
        meta.setAttribute(attr, name)
        document.head.appendChild(meta)
      }
      meta.setAttribute('content', content)
    }

    // Update meta tags
    updateMeta('description', description)
    if (keywords) updateMeta('keywords', keywords)
    
    // Open Graph
    updateMeta('og:title', title, true)
    updateMeta('og:description', description, true)
    updateMeta('og:image', ogImage, true)
    if (canonical) updateMeta('og:url', canonical, true)
    
    // Twitter
    updateMeta('twitter:title', title)
    updateMeta('twitter:description', description)

    // Canonical
    if (canonical) {
      let link = document.querySelector('link[rel="canonical"]')
      if (!link) {
        link = document.createElement('link')
        link.setAttribute('rel', 'canonical')
        document.head.appendChild(link)
      }
      link.setAttribute('href', canonical)
    }
  }, [title, description, keywords, canonical, ogImage])

  return null
}

export default SEO
