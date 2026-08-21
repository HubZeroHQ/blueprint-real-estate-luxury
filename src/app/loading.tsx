/**
 * The loading state.
 *
 * A visitor using a screen reader needs to be told the page is loading rather
 * than shown a spinner they cannot see, which is what the live region is for.
 * The hairline is the only visual, and it uses the same accent and the same
 * unhurried pace as every other piece of motion in the blueprint.
 */
export default function Loading() {
  return (
    <main
      id="main-content"
      role="status"
      aria-live="polite"
      data-surface="ink"
      className="flex min-h-screen flex-col items-center justify-center gap-8"
    >
      <h1 className="text-label uppercase text-muted">
        Loading
      </h1>

      <span aria-hidden className="block h-px w-40 overflow-hidden bg-line">
        <span data-loading-bar className="block h-full w-1/3 bg-accent" />
      </span>
    </main>
  );
}
