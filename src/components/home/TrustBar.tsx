import Container from '@/components/Container';
import { siteDetails } from '@/data/siteDetails';

const TrustBar = () => (
  <section className="border-b border-border bg-white py-5 md:py-6">
    <Container>
      <div className="grid gap-6 md:grid-cols-3">
        {siteDetails.homeownerPriorities.map((item, index) => (
          <div key={item.title} className={index === 1 ? 'md:border-x md:border-border md:px-8' : ''}>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">0{index + 1}</p>
            <h2 className="mt-2 text-2xl font-semibold leading-tight text-foreground">{item.title}</h2>
            <p className="mt-3 text-sm leading-6 text-muted">{item.summary}</p>
          </div>
        ))}
      </div>
    </Container>
  </section>
);

export default TrustBar;
