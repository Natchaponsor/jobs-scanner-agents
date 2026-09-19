const ISSUES_URL = "https://github.com/Natchaponsor/jobs-scanner-agents/issues/new";

/** Lives in the nav rather than floating over the sheet: a pinned corner button
 *  covers a row's Apply control at every viewport, and this surface is a sheet
 *  you read to the edge. */
export function FeedbackButton() {
  return (
    <a
      href={ISSUES_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="label-caps step-2 flex items-center border-l border-drawer-edge px-4 text-lume-muted transition-colors hover:text-lume"
    >
      Feedback
    </a>
  );
}
