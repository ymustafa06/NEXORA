import ApperIcon from '@/components/ApperIcon';

export const route = { path: '/security', layout: 'public', access: 'public' };

const checks = [
  ['Contract source verification', 'Planned before any mainnet release'],
  ['Independent security review', 'Not completed'],
  ['Mint and owner permissions', 'Design review pending'],
  ['Liquidity and vesting disclosure', 'Required before launch'],
  ['Official contract address', 'Not available — no deployment'],
];

export default function Security() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 md:py-24">
      <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-highlight">Security & transparency</p>
      <h1 className="mt-5 max-w-4xl font-heading text-6xl font-bold leading-[0.95] sm:text-7xl">Trust is a process,<br /><span className="text-primary">not a badge.</span></h1>
      <p className="mt-7 max-w-2xl text-lg leading-8 text-muted-foreground">We will publish verifiable details as the project develops. We will not claim an audit, verified contract or locked liquidity before those things actually exist.</p>
      <div className="mt-12 overflow-hidden rounded-2xl border border-border bg-card">
        <div className="border-b border-border px-6 py-5"><h2 className="font-heading text-3xl font-bold">Readiness register</h2><p className="mt-1 text-sm text-muted-foreground">Current public status of key safeguards</p></div>
        <div className="divide-y divide-border">
          {checks.map(([label, status]) => <div key={label} className="flex flex-col gap-2 px-6 py-5 sm:flex-row sm:items-center sm:justify-between"><span className="font-semibold">{label}</span><span className="inline-flex items-center gap-2 text-sm text-muted-foreground"><span className="size-2 rounded-full bg-warning" />{status}</span></div>)}
        </div>
      </div>
      <div className="mt-8 rounded-2xl bg-muted/60 p-6"><ApperIcon name="ShieldAlert" size={26} className="text-highlight" /><h2 className="mt-4 font-heading text-2xl font-bold">Protect your wallet</h2><p className="mt-2 leading-7 text-muted-foreground">Never share a seed phrase or private key. Do not trust unsolicited direct messages, unofficial token links or anyone promising guaranteed returns. NEXORA will publish official links on this website when they are ready.</p></div>
    </div>
  );
}
