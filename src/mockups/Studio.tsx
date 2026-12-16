import { Navigate, useParams } from 'react-router-dom'
import { getProposal } from '../data/proposals'
import styles from './Studio.module.css'

const shots: Record<string, { path: string; kind: 'phone' | 'laptop'; embed?: boolean }> = {
  'iphone-home': { path: '', kind: 'phone', embed: true },
  'iphone-catalog': { path: '/catalogo', kind: 'phone', embed: true },
  notebook: { path: '', kind: 'laptop' },
}

export function Studio() {
  const { layoutId = '', shot = '' } = useParams()
  const proposal = getProposal(layoutId)
  const spec = shots[shot]
  if (!proposal || !spec) return <Navigate to="/" replace />

  const hash = `#/loja/${layoutId}${spec.path}${spec.embed ? '?embed=phone' : ''}`
  const src = frameSrc(hash)

  return (
    <div className={styles.stage} data-studio={shot} data-layout={layoutId}>
      {spec.kind === 'phone' ? (
        <div className={styles.phone} aria-hidden="true">
          <span className={styles.silent} />
          <span className={styles.volume} />
          <span className={styles.power} />
          <div className={styles.screen}>
            <iframe title={`${proposal.brand} no iPhone`} src={src} />
            <span className={styles.island} />
          </div>
        </div>
      ) : (
        <div className={styles.laptop} aria-hidden="true">
          <div className={styles.lid}>
            <span className={styles.camera} />
            <div className={styles.display}>
              <iframe title={`${proposal.brand} no notebook`} src={src} />
            </div>
          </div>
          <div className={styles.base}>
            <span />
          </div>
        </div>
      )}
    </div>
  )
}

function frameSrc(hash: string) {
  const url = new URL(window.location.href)
  url.hash = hash
  return url.toString()
}
