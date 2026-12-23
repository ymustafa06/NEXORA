import ApperIcon from '@/components/ApperIcon';

export const route = { path: '/tokenomics', layout: 'public', access: 'public' };

const allocations = [
  { label: 'Community', amount: '40%', width: '40%', tone: 'bg-primary' },
  { label: 'Liquidity', amount: '20%', width: '20%', tone: 'bg-highlight' },
  { label: 'Treasury', amount: '15%', width: '15%', tone: 'bg-chart-3' },
  { label: 'Ecosystem development', amount: '15%', width: '15%', tone: 'bg-chart-4' },
  { label: 'Founder allocation', amount: '10%', width: '10%', tone: 'bg-chart-5' },
];

export default function Tokenomics() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 md:py-24">
      <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-highlight">Tokenomics</p>
      <h1 className="mt-5 font-heading text-6xl font-bold leading-[0.95] sm:text-7xl">Designed for <span className="text-primary">transparency.</span></h1>
      <div className="mt-10 rounded-3xl border border-border bg-card p-6 sm:p-10">
        <p className="text-sm font-semibold text-muted-foreground">Proposed maximum supply</p>
        <p className="mt-2 font-heading text-6xl font-bold tracking-tight sm:text-8xl">1,000,000,000 <span className="text-primary">NEX</span></p>
        <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-warning-border bg-warning-muted px-3 py-1.5 text-xs font-bold text-warning-foreground"><ApperIcon name="AlertCircle" size={14} /> Proposal only · No token deployed</div>
        <p className="mt-6 max-w-2xl leading-7 text-muted-foreground">This is a preliminary allocation concept for discussion. It is not an active token distribution, sale or promise. Final allocations, vesting and contract controls require review before any mainnet launch.</p>
        <div className="mt-10 space-y-5">
          {allocations.map((item) => (
            <div key={item.label}>
              <div className="mb-2 flex items-center justify-between gap-4 text-sm"><span className="font-semibold">{item.label}</span><span className="font-bold tabular-nums">{item.amount}</span></div>
              <div className="h-2.5 overflow-hidden rounded-full bg-muted"><div className={item.tone + ' h-full rounded-full'} style={{ width: item.width }} /></div>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl bg-muted/60 p-6"><ApperIcon name="ShieldCheck" className="text-primary" size={25} /><h2 className="mt-4 font-heading text-2xl font-bold">Proposed safeguards</h2><p className="mt-2 text-sm leading-7 text-muted-foreground">Fixed supply, no hidden minting, no undisclosed transfer tax and public treasury reporting are design goals subject to implementation and independent review.</p></div>
        <div className="rounded-2xl bg-muted/60 p-6"><ApperIcon name="LockKeyhole" className="text-highlight" size={25} /><h2 className="mt-4 font-heading text-2xl font-bold">Vesting concept</h2><p className="mt-2 text-sm leading-7 text-muted-foreground">A 24-month founder vesting proposal is under consideration. No lock or vesting contract exists yet.</p></div>
      </div>
      <p className="mt-8 text-xs leading-6 text-muted-foreground">Nothing on this page is an offer to sell tokens or financial advice. Token design may change after technical, legal and community review.</p>
    </div>
  );
}
