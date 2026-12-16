import { useState } from 'react'
import { Link } from 'react-router-dom'
import { proposals } from '../data/proposals'
import { asset } from '../lib/format'
import { proposalPath } from '../lib/paths'
import { useTitle } from '../shop/hooks'
import styles from './Home.module.css'

export function PresentationHome() {
  useTitle('Alessandra e Rafael — 2026')
  return (
    <div className={styles.page}>
      <header className={styles.hero}>
        <div>
          <p className={styles.kicker}>Apresentação comercial</p>
          <h1>
            Alessandra
            <span>e Rafael</span>
          </h1>
          <p className={styles.lead}>Propostas de identidade visual e experiência digital.</p>
        </div>
        <div className={styles.index}>
          <p className={styles.year}>2026</p>
          <ol>
            {proposals.map((proposal) => (
              <li key={proposal.id}>
                <a href={`#proposta-${proposal.id}`}>
                  <em>0{proposal.id}</em>
                  <span>{proposal.tone}</span>
                </a>
              </li>
            ))}
          </ol>
        </div>
      </header>
      {proposals.map((proposal, index) => (
        <section
          key={proposal.id}
          id={`proposta-${proposal.id}`}
          className={styles.chapter}
          data-side={index % 2 === 0 ? 'left' : 'right'}
          style={{ background: proposal.palette[3].hex }}
        >
          <div className={styles.copy}>
            <p className={styles.num}>0{proposal.id}</p>
            <h2>{proposal.layout}</h2>
            <p className={styles.tone}>{proposal.tone}</p>
            <p className={styles.brand}>{proposal.brand}</p>
            <p className={styles.concept}>{proposal.concept}</p>
            <p className={styles.summary}>{proposal.summary}</p>
            <ul className={styles.palette} aria-label={`Paleta do ${proposal.layout}`}>
              {proposal.palette.map((swatch) => (
                <li key={swatch.hex}>
                  <i style={{ background: swatch.hex }} />
                  <span>{swatch.name}</span>
                </li>
              ))}
            </ul>
            <Link to={proposalPath(proposal.id)}>Ver proposta</Link>
          </div>
          <Preview id={proposal.id} label={`${proposal.brand}, prévia da loja`} />
        </section>
      ))}
    </div>
  )
}

function Preview({ id, label }: { id: string; label: string }) {
  const [live, setLive] = useState(false)
  if (live) {
    const src = liveShop(id)
    return (
      <div className={styles.preview}>
        <iframe title={label} src={src} />
      </div>
    )
  }
  return (
    <div className={styles.preview}>
      <img
        src={asset(`previews/layout-${id}/01-mobile-home.jpg`)}
        alt={label}
        onError={() => setLive(true)}
      />
    </div>
  )
}

function liveShop(id: string) {
  const url = new URL(window.location.href)
  url.hash = `#/loja/${id}`
  return url.toString()
}
