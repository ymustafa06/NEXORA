import { Link } from 'react-router-dom';
import ApperIcon from '@/components/ApperIcon';

export const route = { path: '/ecosystem', layout: 'public', access: 'public' };

const areas = [
  { icon: 'BrainCircuit', title: 'AI learning lab', status: 'Planned', text: 'Guides, experiments and community sessions that help members understand practical AI tools.' },
  { icon: 'Blocks', title: 'Blockchain education', status: 'Planned', text: 'Beginner-friendly explanations of wallets, smart contracts, networks and on-chain transparency.' },
  { icon: 'Wrench', title: 'Builder projects', status: 'Planned', text: 'Small collaborative experiments that turn community ideas into useful prototypes.' },
  { icon: 'MessagesSquare', title: 'Community knowledge', status: 'In design', text: 'A shared place for questions, learning notes, feedback and member-led discussions.' },
];

export default function Ecosystem() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
      <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-highlight">The ecosystem</p>
      <h1 className="mt-5 max-w-3xl font-heading text-6xl font-bold leading-[0.95] sm:text-7xl">Four paths.<br /><span className="text-primary">One connected community.</span></h1>
      <p className="mt-7 max-w-2xl text-lg leading-8 text-muted-foreground">The NEXORA ecosystem is a roadmap, not a claim that products are already live. These are the areas we intend to explore with the community.</p>
      <div className="mt-14 grid gap-4 sm:grid-cols-2">
        {areas.map((item, index) => (
          <article key={item.title} className="rounded-2xl border border-border bg-card p-7">
            <div className="flex items-start justify-between gap-4"><span className="flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary"><ApperIcon name={item.icon} size={24} /></span><span className="rounded-full border border-border px-3 py-1 text-xs font-bold text-muted-foreground">{item.status}</span></div>
            <p className="mt-7 font-heading text-5xl font-bold text-muted-foreground/30">0{index + 1}</p>
            <h2 className="mt-2 font-heading text-3xl font-bold">{item.title}</h2>
            <p className="mt-3 leading-7 text-muted-foreground">{item.text}</p>
          </article>
        ))}
      </div>
      <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-muted/60 p-6"><p className="font-semibold">Have an idea for the ecosystem?</p><Link to="/community" className="inline-flex items-center gap-2 font-bold text-primary">See how to participate <ApperIcon name="ArrowRight" size={17} /></Link></div>
    </div>
  );
}
