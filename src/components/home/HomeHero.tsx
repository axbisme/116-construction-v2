import Image from 'next/image';
import Container from '@/components/Container';
import ButtonLink from '@/components/shared/ButtonLink';
import { siteDetails } from '@/data/siteDetails';

const HomeHero = () => (
  <section className="relative isolate min-h-[88vh] overflow-hidden bg-black pt-28 text-white md:pt-32">
    <Image
      src={siteDetails.hero.imageSrc}
      alt="Hero project placeholder"
      fill
      priority
      className="object-cover"
      sizes="100vw"
    />
    <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.72)_0%,rgba(0,0,0,0.58)_34%,rgba(0,0,0,0.18)_70%,rgba(0,0,0,0.10)_100%)]" />
    <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/45 to-transparent" />

    <Container className="relative flex min-h-[calc(88vh-7rem)] items-center py-16 md:py-24">
      <div className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.28em] text-white/80">{siteDetails.hero.eyebrow}</p>
        <h1 className="mt-6 max-w-3xl text-5xl font-semibold leading-[0.95] text-balance md:text-7xl">
          {siteDetails.hero.heading}
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-white/86 md:text-xl">
          {siteDetails.hero.description}
        </p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/contact" className="min-w-[190px]">Request a Quote</ButtonLink>
          <ButtonLink href="/projects" variant="secondary" className="min-w-[190px] border-white/60 bg-white/10 text-white hover:border-white hover:bg-white/16 hover:text-white">
            View Our Work
          </ButtonLink>
        </div>
      </div>
    </Container>
  </section>
);

export default HomeHero;
