import { Link } from 'react-router-dom';
import ApperIcon from '@/components/ApperIcon';
import { Button } from '@/components/ui/button';

export const route = { path: '/', layout: 'public', access: 'public' };

const pillars = [
  { icon: 'BrainCircuit', number: '01', title: 'AI exploration', body: 'Make emerging AI tools easier to understand, test and use through shared learning.' },
  { icon: 'Blocks', number: '02', title: 'Open technology', body: 'Explore blockchain concepts with clarity, practical education and transparent information.' },
  { icon: 'UsersRound', number: '03', title: 'Community first', body: 'Bring curious people and builders together to exchange ideas and create useful things.' },
];

const principles = ['Clear information over bold promises', 'Real participation over vanity metrics', 'Learning and building over speculation'];

export default function Home() {
  return (
    <div>
      <section className="relative isolate overflow-hidden border-b border-border">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_72%_18%,oklch(0.57_0.13_222_/_0.17),transparent_42%),radial-gradient(ellipse_at_12%_90%,oklch(0.72_0.16_48_/_0.09),transparent_36%)]" />
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 pb-20 pt-16 sm:px-6 md:pb-28 md:pt-24 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
          <div>
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-primary">
              <span className="size-1.5 rounded-full bg-highlight" />
              AI · Blockchain · People
            </div>
            <h1 className="max-w-3xl font-heading text-6xl font-bold leading-[0.92] tracking-tight sm:text-7xl md:text-8xl">
              The future is not <span className="text-primary">built alone.</span>
            </h1>
            <p className="mt-7 max-w-xl text-base leading-8 text-muted-foreground sm:text-lg">
              NEXORA is an early-stage community exploring AI, blockchain and the ideas that connect them. Learn openly. Build thoughtfully. Grow together.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button asChild size="lg" className="rounded-full px-6 font-bold">
                <Link to="/about">Discover NEXORA <ApperIcon name="ArrowUpRight" size={17} /></Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="rounded-full px-6">
                <Link to="/roadmap">View the roadmap</Link>
              </Button>
            </div>
            <p className="mt-6 text-xs text-muted-foreground">Independent community project · Early development · No token sale</p>
          </div>
          <div className="relative mx-auto w-full max-w-xl">
            <div className="absolute inset-8 rounded-full bg-primary/15 blur-3xl" />
            <div className="relative aspect-square overflow-hidden rounded-[2rem] border border-primary/20 bg-card p-5 shadow-lg sm:p-8">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,oklch(0.57_0.13_222_/_0.2),transparent_58%)]" />
              <div className="absolute inset-5 rounded-full border border-dashed border-primary/30 sm:inset-8" />
              <div className="absolute inset-12 rounded-full border border-primary/20 sm:inset-16" />
              <div className="absolute left-1/2 top-1/2 flex size-32 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-[2rem] border border-primary/40 bg-primary text-primary-foreground shadow-lg sm:size-40">
                <div className="text-center">
                  <ApperIcon name="Network" size={48} />
                  <div className="mt-2 font-heading text-2xl font-bold tracking-widest">NEX</div>
                </div>
              </div>
              <div className="absolute left-[14%] top-[22%] flex size-12 items-center justify-center rounded-2xl border border-border bg-background shadow-md"><ApperIcon name="BrainCircuit" className="text-primary" size={22} /></div>
              <div className="absolute right-[14%] top-[24%] flex size-12 items-center justify-center rounded-2xl border border-border bg-background shadow-md"><ApperIcon name="Blocks" className="text-highlight" size={22} /></div>
              <div className="absolute bottom-[18%] left-[17%] flex size-12 items-center justify-center rounded-2xl border border-border bg-background shadow-md"><ApperIcon name="UsersRound" className="text-primary" size={22} /></div>
              <div className="absolute bottom-[17%] right-[16%] flex size-12 items-center justify-center rounded-2xl border border-border bg-background shadow-md"><ApperIcon name="Lightbulb" className="text-highlight" size={22} /></div>
              <div className="absolute bottom-5 left-0 right-0 text-center text-[10px] font-bold uppercase tracking-[0.3em] text-muted-foreground sm:bottom-7">Connected by curiosity</div>
            </div>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 md:py-28">
        <div className="max-w-2xl">
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-highlight">What we stand for</p>
          <h2 className="mt-4 font-heading text-5xl font-bold leading-none sm:text-6xl">A network of ideas.<br /><span className="text-primary">A community of builders.</span></h2>
          <p className="mt-5 leading-7 text-muted-foreground">NEXORA starts with a simple belief: technology becomes more useful when people can learn about it together and contribute with purpose.</p>
        </div>
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {pillars.map((item) => (
            <article key={item.number} className="group rounded-2xl border border-border bg-card p-6 transition-all duration-200 hover:-translate-y-1 hover:border-primary/40 hover:shadow-md">
              <div className="flex items-center justify-between">
                <span className="flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary"><ApperIcon name={item.icon} size={24} /></span>
                <span className="font-heading text-4xl font-bold text-muted-foreground/40">{item.number}</span>
              </div>
              <h3 className="mt-7 font-heading text-3xl font-bold">{item.title}</h3>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">{item.body}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="border-y border-border bg-muted/50">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-[0.8fr_1.2fr] md:py-20 lg:px-8">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-highlight">Our promise</p>
            <h2 className="mt-4 font-heading text-5xl font-bold leading-none">Substance<br />before noise.</h2>
          </div>
          <div className="space-y-4">
            {principles.map((item, index) => (
              <div key={item} className="flex items-start gap-4 border-b border-border pb-4 last:border-0">
                <span className="font-heading text-2xl font-bold text-primary">0{index + 1}</span>
                <p className="pt-1 font-semibold">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 md:py-28">
        <div className="relative overflow-hidden rounded-[2rem] bg-sidebar px-6 py-12 text-sidebar-foreground sm:px-12 md:py-16">
          <div className="absolute -right-16 -top-28 size-80 rounded-full border border-sidebar-border" />
          <div className="absolute -right-4 -top-16 size-56 rounded-full border border-sidebar-border" />
          <div className="relative max-w-2xl">
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-highlight">The journey starts here</p>
            <h2 className="mt-4 font-heading text-5xl font-bold leading-none sm:text-6xl">Bring your curiosity.<br />Build what comes next.</h2>
            <p className="mt-5 max-w-xl text-sm leading-7 text-sidebar-foreground/75">Explore the roadmap and follow the project as the community takes shape. Official social channels will be published here when they are ready.</p>
            <Button asChild size="lg" className="mt-8 rounded-full bg-highlight px-6 font-bold text-highlight-foreground hover:bg-highlight/90">
              <Link to="/community">Explore community <ApperIcon name="ArrowUpRight" size={17} /></Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
