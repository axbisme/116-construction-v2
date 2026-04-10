import Container from '@/components/Container';
import SectionHeading from '@/components/shared/SectionHeading';
import { siteDetails } from '@/data/siteDetails';

const HomeProcess = () => (
  <section className="bg-[linear-gradient(180deg,#f1e8de_0%,#f7f2eb_100%)] py-20 md:py-24">
    <Container>
      <div className="grid gap-12 lg:grid-cols-[0.38fr_0.62fr] lg:items-start">
        <SectionHeading
          eyebrow="The experience"
          title="Homeowners usually say yes when the process feels simple, respectful, and well explained."
          description="This section replaces a generic step grid with a calmer timeline to make the process feel easier to picture."
          align="left"
        />
        <div className="relative">
          <div className="absolute left-[1.25rem] top-8 hidden h-[calc(100%-4rem)] w-px bg-border md:block" />
          <div className="space-y-5">
            {siteDetails.process.map((step, index) => (
              <article key={step.title} className="section-shell relative grid gap-5 p-6 md:grid-cols-[auto_1fr] md:items-start md:p-7">
                <div className="relative z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-primary text-sm font-semibold text-white shadow-[0_18px_36px_-20px_rgba(125,44,38,0.75)]">
                  0{index + 1}
                </div>
                <div>
                  <h3 className="text-2xl font-semibold leading-tight text-foreground">{step.title}</h3>
                  <p className="mt-3 max-w-2xl text-base leading-7 text-muted">{step.summary}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </Container>
  </section>
);

export default HomeProcess;
