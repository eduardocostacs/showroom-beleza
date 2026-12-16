import { useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { compositions, getProposal, neighborId } from '../data/proposals'
import { asset } from '../lib/format'
import { homePath, proposalPath } from '../lib/paths'
import { useTitle } from '../shop/hooks'
import styles from './Proposal.module.css'

export function ProposalPage() {
  const { layoutId = '' } = useParams()
  const proposal = getProposal(layoutId)
  const [active, setActive] = useState(0)
  useTitle(proposal ? `${proposal.layout} — ${proposal.tone}` : 'Proposta')
  if (!proposal) return <Navigate to="/" replace />

  const current = compositions[active]
  const previous = neighborId(proposal.id, -1)
  const next = neighborId(proposal.id, 1)

  return (
    <div className={styles.page}>
      <header className={styles.top}>
        <Link to="/">Voltar</Link>
        <strong>
          {proposal.layout}
          <span>{proposal.tone}</span>
        </strong>
        <span className={styles.year}>2026</span>
      </header>

      <section className={styles.intro}>
        <div>
          <p className={styles.brand}>{proposal.brand}</p>
          <h1>{proposal.concept}</h1>
          <p className={styles.summary}>{proposal.summary}</p>
          <Link className={styles.enter} to={homePath(proposal.id)}>
            Experimentar a loja
          </Link>
        </div>
        <ul className={styles.palette} aria-label="Paleta">
          {proposal.palette.map((swatch) => (
            <li key={swatch.hex}>
              <i style={{ background: swatch.hex }} />
              <span>
                {swatch.name}
                <small>{swatch.hex}</small>
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className={styles.gallery} aria-label="Seis composições">
        <figure>
          <img
            src={asset(`previews/layout-${proposal.id}/${current.file}`)}
            alt={`${proposal.brand}: ${current.title}`}
          />
          <figcaption>
            <strong>{current.title}</strong>
            <span>{current.note}</span>
          </figcaption>
        </figure>
        <ol>
          {compositions.map((item, index) => (
            <li key={item.file}>
              <button type="button" aria-pressed={index === active} onClick={() => setActive(index)}>
                <img src={asset(`previews/layout-${proposal.id}/${item.file}`)} alt="" />
                <span>
                  <small>0{index + 1}</small>
                  {item.title}
                </span>
              </button>
            </li>
          ))}
        </ol>
      </section>

      <nav className={styles.pager}>
        <Link to={proposalPath(previous)}>Layout anterior</Link>
        <Link to="/">Apresentação</Link>
        <Link to={proposalPath(next)}>Próximo layout</Link>
      </nav>
    </div>
  )
}
