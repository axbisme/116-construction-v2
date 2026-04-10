import Container from '@/components/Container';
import SectionHeading from '@/components/shared/SectionHeading';
import { testimonials } from '@/data/testimonials';

const TestimonialsSection = () => (
  <section className="py-20 md:py-24">
    <Container className="space-y-12">
      <div className="grid gap-8 lg:grid-cols-[0.55fr_0.45fr] lg:items-end">
        <SectionHeading
          eyebrow="Client feedback"
          title="What homeowners usually remember most is how the project felt along the way."
          description="The testimonials are written around comfort, trust, and whether the finished space actually improved daily life."
          align="left"
        />
        <div className="section-shell p-7">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-primary">The emotional side of remodeling</p>
          <p className="mt-3 text-base leading-7 text-muted">Great contractor sites should reduce uncertainty. That is why the redesign keeps bringing the story back to clarity, communication, and finished spaces that feel naturally integrated.</p>
        </div>
      </div>
      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr_0.9fr]">
        {testimonials.map((testimonial, index) => (
          <article
            key={`${testimonial.name}-${testimonial.location}`}
            className={index === 0 ? 'section-shell p-8 lg:row-span-2' : 'section-shell p-8'}
          >
            <div className="flex gap-1 text-primary" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, i) => (
                <span key={i}>★</span>
              ))}
            </div>
            <p className="mt-5 text-xl leading-9 text-foreground md:text-2xl text-pretty">“{testimonial.message}”</p>
            <p className="mt-6 text-sm font-semibold uppercase tracking-[0.18em] text-muted">
              {testimonial.name} · {testimonial.location}
            </p>
          </article>
        ))}
      </div>
    </Container>
  </section>
);

export default TestimonialsSection;
