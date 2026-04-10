import Container from '@/components/Container';
import ButtonLink from '@/components/shared/ButtonLink';
import SectionHeading from '@/components/shared/SectionHeading';
import ServiceCard from '@/components/shared/ServiceCard';
import { services } from '@/data/services';

const ServicesPreview = () => (
  <section className="bg-[var(--background)] py-20 md:py-24">
    <Container>
      <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeading
          eyebrow="Services"
          title="We can do that"
          description="We are a multifaceted remodeling and construction company offering a multitude of services: kitchens, baths, porches, barns, sheds, and more."
          align="left"
        />
        <ButtonLink href="/services" variant="secondary">View All Services</ButtonLink>
      </div>
      <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {services.slice(0, 4).map((service) => (
          <ServiceCard key={service.slug} service={service} />
        ))}
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-[0.55fr_0.45fr]">
        <div className="section-shell p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">Also included</p>
          <h3 className="mt-3 text-3xl font-semibold leading-tight text-foreground text-balance">She sheds, barns, porches, and outdoor structures that still feel considered and custom.</h3>
        </div>
        <div className="rounded-[2rem] border border-border bg-[#111111] p-8 text-white shadow-card">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/72">Easy maintenance</p>
          <p className="mt-3 text-base leading-7 text-white/82">Photos, service descriptions, and project highlights are powered by simple data files so updates stay fast and clean later.</p>
        </div>
      </div>
    </Container>
  </section>
);

export default ServicesPreview;
