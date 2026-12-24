import type { Visual } from '../data/projects'

const lines: Record<Visual, string[]> = {
  ledger: ['PERSONAL FINANCE TRACKER', '1. Add transaction', '2. View all transactions', '5. Financial dashboard', '6. Monthly report', 'Choose an option: ▌'],
  code: ['abstract class CloudFile {', '  abstract double calculateCost();', '}', '', 'class VideoFile extends CloudFile {', '  @Override ...', '}'],
  search: ['while (left <= right) {', '  int mid = left + (right - left) / 2;', '  int row = mid / cols;', '  int col = mid % cols;', '  ...', '}'],
  cart: ['cart.js', 'export function addToCart(productId) {', '  // find item, bump quantity', '  saveToStorage();', '}'],
}

/** Illustrative panel using text from the repository itself. */
export function ProjectVisual({ kind }: { kind: Visual }) {
  return (
    <div aria-hidden="true" className="flex h-full items-center bg-gradient-to-br from-[#220a0d] to-ink p-6">
      <pre className="w-full overflow-hidden rounded-lg bg-black/60 p-4 font-mono text-[11px] leading-relaxed text-zinc-300 sm:text-xs">{lines[kind].join('\n')}</pre>
    </div>
  )
}
