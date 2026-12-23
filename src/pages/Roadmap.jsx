import ApperIcon from '@/components/ApperIcon';

export const route = { path: '/roadmap', layout: 'public', access: 'public' };

const stages = [
  { phase: '01', title: 'Brand foundation', status: 'In progress', text: 'Define NEXORA identity, website, project principles and community guidelines.' },
  { phase: '02', title: 'Public presence', status: 'Planned', text: 'Publish project documentation and open official community channels.' },
  { phase: '03', title: 'BNB testnet', status: 'Planned', text: 'Build and test a simple BEP-20 token prototype without real funds.' },
  { phase: '04', title: 'Independent review', status: 'Planned', text: 'Review contract behavior, ownership controls, token distribution and applicable legal requirements.' },
  { phase: '05', title: 'Mainnet decision', status: 'Conditional', text: 'Consider a public launch only if security, compliance, community and liquidity readiness criteria are met.' },
];

export default function Roadmap() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 md:py-24">
      <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-highlight">Roadmap</p>
      <h1 className="mt-5 max-w-4xl font-heading text-6xl font-bold leading-[0.95] sm:text-7xl">Progress you can <span className="text-primary">verify.</span></h1>
      <p className="mt-7 max-w-2xl text-lg leading-8 text-muted-foreground">A milestone-based plan with no artificial launch countdown. Dates will be added only when milestones have owners and realistic delivery estimates.</p>
      <div className="mt-14 space-y-0">
        {stages.map((item, index) => (
          <div key={item.phase} className="relative grid gap-4 pb-10 sm:grid-cols-[100px_1fr] sm:gap-8">
            {index !== stages.length - 1 && <div className="absolute bottom-0 left-6 top-14 w-px bg-border sm:left-[49px]" />}
            <div className="relative z-10 flex size-12 items-center justify-center rounded-2xl border border-primary/30 bg-background font-heading text-2xl font-bold text-primary">{item.phase}</div>
            <div className="rounded-2xl border border-border bg-card p-6">
              <div className="flex flex-wrap items-center justify-between gap-3"><h2 className="font-heading text-3xl font-bold">{item.title}</h2><span className="rounded-full bg-muted px-3 py-1 text-xs font-bold text-muted-foreground">{item.status}</span></div>
              <p className="mt-3 leading-7 text-muted-foreground">{item.text}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-4 flex items-start gap-3 rounded-xl border border-warning-border bg-warning-muted p-4 text-warning-foreground"><ApperIcon name="Info" size={20} className="mt-0.5 shrink-0" /><p className="text-sm leading-6">Roadmap items are targets, not guarantees. Mainnet launch is conditional and may be delayed or cancelled if readiness standards are not met.</p></div>
    </div>
  );
}
