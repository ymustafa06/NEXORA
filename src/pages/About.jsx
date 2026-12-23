import { Link } from 'react-router-dom';
import ApperIcon from '@/components/ApperIcon';

export const route = { path: '/about', layout: 'public', access: 'public' };

export default function About() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 md:py-24">
      <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-highlight">About NEXORA</p>
      <h1 className="mt-5 max-w-4xl font-heading text-6xl font-bold leading-[0.95] sm:text-7xl">A shared space for people who want to <span className="text-primary">build forward.</span></h1>
      <p className="mt-8 max-w-3xl text-lg leading-8 text-muted-foreground">NEXORA is an early-stage, community-led initiative focused on making AI and blockchain easier to explore through learning, collaboration and transparent development.</p>
      <div className="mt-16 grid gap-8 border-y border-border py-10 md:grid-cols-2">
        <div><ApperIcon name="Compass" className="text-primary" size={28} /><h2 className="mt-4 font-heading text-3xl font-bold">Our vision</h2><p className="mt-3 leading-7 text-muted-foreground">A welcoming network where curious people can turn questions into knowledge and knowledge into useful projects.</p></div>
        <div><ApperIcon name="Handshake" className="text-highlight" size={28} /><h2 className="mt-4 font-heading text-3xl font-bold">Our mission</h2><p className="mt-3 leading-7 text-muted-foreground">Create an open culture of learning, contribution and honest communication around emerging technology.</p></div>
      </div>
      <div className="mt-12 rounded-2xl bg-muted/60 p-6 sm:p-8"><p className="text-xs font-bold uppercase tracking-widest text-highlight">Our operating principle</p><h2 className="mt-3 font-heading text-4xl font-bold">Trust is earned in public.</h2><p className="mt-3 max-w-2xl leading-7 text-muted-foreground">We will clearly label what is planned, what is in progress and what is actually live. NEXORA does not promise token returns or guaranteed outcomes.</p></div>
      <Link to="/roadmap" className="mt-10 inline-flex items-center gap-2 font-bold text-primary hover:underline">See the roadmap <ApperIcon name="ArrowRight" size={17} /></Link>
    </div>
  );
}
