export function Footer() {
  return (
    <footer
      style={{
        marginTop: '64px',
        borderTop: '1px solid var(--border-subtle)',
        backgroundColor: 'var(--bg-surface)',
        paddingBlock: '28px',
        color: 'var(--text-muted)',
        fontSize: '0.9rem',
      }}
    >
      <div
        className="container"
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '16px',
          flexWrap: 'wrap',
        }}
      >
        <div>
          <strong style={{ color: 'var(--text-main)' }}>Nexo Clínica &amp; Bienestar</strong> · Proyecto de
          portfolio desarrollado por Carolina Ordoñez.
        </div>
        <div>Datos y citas de ejemplo con fines demostrativos.</div>
      </div>
    </footer>
  );
}