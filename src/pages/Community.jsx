import { Link } from 'react-router-dom';
import ApperIcon from '@/components/ApperIcon';

export const route = { path: '/community', layout: 'public', access: 'public' };

const ways = [
  { icon: 'MessageCircle', title: 'Share a thoughtful question', text: 'Help identify what the community should learn or build next.' },
  { icon: 'BookOpen', title: 'Contribute knowledge', text: 'Suggest beginner-friendly resources, explainers or practical tutorials.' },
  { icon: 'Lightbulb', title: 'Propose an experiment', text: 'Bring a small, testable idea related to AI, blockchain or community tools.' },
];

export default function Community() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
      <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-highlight">Nexora Builders</p>
      <h1 className="mt-5 max-w-4xl font-heading text-6xl font-bold leading-[0.95] sm:text-7xl">A community is built by <span className="text-primary">showing up.</span></h1>
      <p className="mt-7 max-w-2xl text-lg leading-8 text-muted-foreground">We are preparing the official community spaces. Until they are published, here is how NEXORA intends to make participation useful and welcoming.</p>
      <div className="mt-12 grid gap-4 md:grid-cols-3">
        {ways.map((item) => <article key={item.title} className="rounded-2xl border border-border bg-card p-6"><ApperIcon name={item.icon} size={27} className="text-primary" /><h2 className="mt-5 font-heading text-2xl font-bold">{item.title}</h2><p className="mt-3 text-sm leading-7 text-muted-foreground">{item.text}</p></article>)}
      </div>
      <div className="mt-12 rounded-3xl bg-sidebar p-7 text-sidebar-foreground sm:p-10">
        <div className="flex size-12 items-center justify-center rounded-2xl bg-highlight text-highlight-foreground"><ApperIcon name="RadioTower" size={24} /></div>
        <h2 className="mt-6 font-heading text-4xl font-bold">Official channels are coming soon.</h2>
        <p className="mt-3 max-w-2xl leading-7 text-sidebar-foreground/75">Telegram and X links will be added here only after the accounts are created and verified. Be cautious of accounts using the NEXORA name before then.</p>
        <Link to="/security" className="mt-7 inline-flex items-center gap-2 font-bold text-highlight hover:underline">Read our safety guidance <ApperIcon name="ArrowRight" size={17} /></Link>
      </div>
    </div>
  );
}
