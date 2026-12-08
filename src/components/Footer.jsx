function Footer() {
  return (
    <footer className="mt-auto w-full shrink-0 border-t theme-surface theme-border">
      <div className="mx-auto flex w-[min(1120px,calc(100%-32px))] flex-wrap items-center justify-between gap-3 py-6 text-sm">
        <strong className="theme-text">TechRevive</strong>
        <span className="theme-muted">
          Repair support for the devices you rely on.
        </span>
        <span className="theme-muted">© 2026 TechRevive</span>
      </div>
    </footer>
  );
}

export default Footer;