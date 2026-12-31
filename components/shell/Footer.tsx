export function Footer() {
  return (
    <footer className="border-t border-drawer-edge bg-drawer">
      <div className="mx-auto w-full max-w-[1460px] px-4 py-6 sm:px-6">
        <p className="max-w-[68ch] text-xs leading-relaxed text-lume-muted">
          Jobs Scanner Agents is a personal, local-first tool — job data and your saved/applied
          status stay in your browser and are never sent anywhere else. Listings are pulled
          directly from each company&apos;s own career site or public API. Not affiliated with,
          endorsed by, or sponsored by any company listed here.
        </p>
        <p className="mt-3">
          <a
            href="https://github.com/Natchaponsor/jobs-scanner-agents"
            target="_blank"
            rel="noopener noreferrer"
            className="label-caps text-locality-lit underline decoration-locality-lit/40 hover:decoration-locality-lit"
          >
            View source on GitHub
          </a>
        </p>
      </div>
    </footer>
  );
}
