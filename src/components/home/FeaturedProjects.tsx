import Container from '@/components/Container';
import ButtonLink from '@/components/shared/ButtonLink';
import ProjectCard from '@/components/shared/ProjectCard';
import SectionHeading from '@/components/shared/SectionHeading';
import { featuredProjects } from '@/data/projects';

const FeaturedProjects = () => {
  const [primaryProject, secondaryProject, tertiaryProject, ...remainingProjects] = featuredProjects;

  return (
    <section className="bg-white py-20 md:py-24">
      <Container className="space-y-12">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Featured projects"
            title="Real project imagery should do most of the talking."
            description="The homepage now leans harder on photography and keeps the framing simple: a strong hero image, cleaner project rows, and straightforward calls to action."
            align="left"
          />
          <ButtonLink href="/projects">View Our Work</ButtonLink>
        </div>
        <div className="grid gap-6 xl:grid-cols-[1.18fr_0.82fr]">
          {primaryProject ? <ProjectCard project={primaryProject} featuredStyle="hero" /> : null}
          <div className="grid gap-6">
            {secondaryProject ? <ProjectCard project={secondaryProject} featuredStyle="split" /> : null}
            {tertiaryProject ? <ProjectCard project={tertiaryProject} featuredStyle="split" /> : null}
          </div>
        </div>
        {remainingProjects.length ? (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {remainingProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} compact />
            ))}
          </div>
        ) : null}
      </Container>
    </section>
  );
};

export default FeaturedProjects;
