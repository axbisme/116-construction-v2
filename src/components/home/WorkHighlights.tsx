import Image from 'next/image';
import Link from 'next/link';
import Container from '@/components/Container';
import ButtonLink from '@/components/shared/ButtonLink';
import { projects } from '@/data/projects';

const remodelingProject = projects.find((project) => project.spotlight === 'remodeling');
const outdoorProject = projects.find((project) => project.spotlight === 'outdoor');

const cards = [
  {
    title: 'Remodeling',
    description: 'Kitchens, baths, and updates that make everyday spaces feel cleaner, brighter, and easier to live in.',
    imageSrc: remodelingProject?.coverImage ?? '/images/placeholders/project-generic.svg',
    href: remodelingProject ? `/projects/${remodelingProject.slug}` : '/projects',
  },
  {
    title: 'Outdoor Structures',
    description: 'Porches, barns, sheds, and outdoor builds that add function while still feeling right for the property.',
    imageSrc: outdoorProject?.coverImage ?? '/images/placeholders/project-generic.svg',
    href: outdoorProject ? `/projects/${outdoorProject.slug}` : '/projects',
  },
];

const WorkHighlights = () => (
  <section className="bg-[var(--background)] py-20 md:py-24">
    <Container className="space-y-8">
      <SectionHeader />
      <div className="grid gap-6 lg:grid-cols-2">
        {cards.map((card) => (
          <Link key={card.title} href={card.href} className="group relative isolate overflow-hidden rounded-[2rem] border border-border bg-white shadow-card">
            <div className="relative aspect-[5/4] sm:aspect-[16/10]">
              <Image src={card.imageSrc} alt={card.title} fill className="object-cover transition duration-300 group-hover:scale-[1.02]" sizes="(max-width: 1024px) 100vw, 50vw" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/72 via-black/18 to-transparent" />
            </div>
            <div className="absolute inset-x-0 bottom-0 p-8 text-white">
              <h3 className="text-3xl font-semibold leading-tight text-balance">{card.title}</h3>
              <p className="mt-3 max-w-lg text-base leading-7 text-white/88">{card.description}</p>
            </div>
          </Link>
        ))}
      </div>
      <div className="flex justify-center">
        <ButtonLink href="/projects" variant="secondary">See Full Project Gallery</ButtonLink>
      </div>
    </Container>
  </section>
);

const SectionHeader = () => (
  <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
    <div>
      <p className="text-sm font-semibold uppercase tracking-[0.22em] text-primary">Project mix</p>
      <h2 className="mt-4 max-w-3xl text-4xl font-semibold leading-tight text-foreground text-balance md:text-5xl">A clear split between interior remodels and outdoor builds makes the brand feel more natural and complete.</h2>
    </div>
    <div className="max-w-xl text-base leading-8 text-muted md:text-lg">
      Homeowners do not think in template categories. They are usually weighing comfort, beauty, trust, function, and cost all at once. The layout should reflect that.
    </div>
  </div>
);

export default WorkHighlights;
