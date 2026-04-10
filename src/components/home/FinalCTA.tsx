import Container from '@/components/Container';
import ButtonLink from '@/components/shared/ButtonLink';
import { siteDetails } from '@/data/siteDetails';

const FinalCTA = () => (
  <section className="bg-white pb-20 pt-4 md:pb-24">
    <Container>
      <div className="overflow-hidden rounded-[2.25rem] border border-border bg-[#111111] px-8 py-10 shadow-card md:px-12 md:py-14">
        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-white/70">Ready to talk?</p>
            <h2 className="mt-4 max-w-xl text-4xl font-semibold leading-tight text-white text-balance md:text-5xl">Tell us about the project and we’ll help you figure out the right next step.</h2>
            <p className="mt-5 max-w-xl text-lg leading-8 text-white/78">
              Remodeling, porches, barns, she sheds, and custom outdoor structures across South Georgia and the Lowcountry.
            </p>
          </div>
          <div className="rounded-[1.8rem] border border-white/10 bg-white/5 p-8 backdrop-blur-sm">
            <div className="grid gap-4 text-base leading-7 text-white/82 sm:grid-cols-2">
              <p><span className="font-semibold text-white">Phone:</span><br />{siteDetails.phoneDisplay}</p>
              <p><span className="font-semibold text-white">Email:</span><br />{siteDetails.email}</p>
              <p className="sm:col-span-2"><span className="font-semibold text-white">Service area:</span><br />{siteDetails.serviceArea}</p>
            </div>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/contact">Request a Quote</ButtonLink>
              <ButtonLink href={`tel:${siteDetails.phoneHref}`} variant="secondary" className="border-white/60 bg-white/10 text-white hover:border-white hover:bg-white/16 hover:text-white">Call Now</ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </Container>
  </section>
);

export default FinalCTA;
