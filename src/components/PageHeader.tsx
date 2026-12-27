import styles from './PageHeader.module.css'

export function PageHeader({ title, lead }: { title: string; lead: string }) {
  return (
    <div className={styles.pageHeader}>
      <div className="container">
        <h1>{title}</h1>
        {lead && <p className="lead">{lead}</p>}
      </div>
    </div>
  )
}
