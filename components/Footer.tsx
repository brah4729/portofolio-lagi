export default function Footer() {
  return (
    <footer className="foot bay ink" style={{ "--e": "55.5%" } as React.CSSProperties}>
      <p className="side">Built by Dhiren with Next.js, 2026</p>
      <div className="side">
        <button type="button" className="foot__term" data-open-terminal>
          Open terminal <kbd aria-hidden="true">`</kbd>
        </button>
      </div>
    </footer>
  );
}
