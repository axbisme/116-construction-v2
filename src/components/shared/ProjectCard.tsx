import Image from 'next/image';
import Link from 'next/link';
import { IProject } from '@/types';

const ProjectCard = ({ project, compact = false, featuredStyle = 'default' }: { project: IProject; compact?: boolean; featuredStyle?: 'default' | 'hero' | 'split' }) => {
  const isHero = featuredStyle === 'hero';
  const isSplit = featuredStyle === 'split';

  return (
    <article className={`group overflow-hidden rounded-[2rem] border border-border bg-white shadow-card transition-transform duration-200 hover:-translate-y-1 ${isHero ? 'h-full' : ''}`}>
      <Link href={`/projects/${project.slug}`} className={`block ${isSplit ? 'md:grid md:grid-cols-[0.9fr_1.1fr]' : ''}`}>
        <div className={`relative overflow-hidden bg-soft ${isHero ? 'aspect-[16/12] xl:h-full xl:min-h-[38rem]' : compact ? 'aspect-[6/5]' : isSplit ? 'aspect-[5/4] md:h-full md:min-h-[15rem]' : 'aspect-[16/11]'}`}>
          <Image src={project.coverImage} alt={project.title} fill className="object-cover transition duration-300 group-hover:scale-[1.02]" sizes="(max-width: 768px) 100vw, 33vw" />
        </div>
        <div className={`space-y-3 p-6 md:p-7 ${isHero ? 'flex flex-col justify-end xl:min-h-[38rem]' : ''}`}>
          <div className="flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
            <span>{project.category}</span>
            <span className="text-border">•</span>
            <span className="text-muted">{project.location}</span>
          </div>
          <h3 className={`font-semibold leading-tight text-foreground text-balance ${isHero ? 'text-[2rem] md:text-[2.35rem]' : 'text-[1.75rem]'}`}>{project.title}</h3>
          <p className="text-base leading-7 text-muted text-pretty">{project.summary}</p>
          <span className="inline-flex items-center text-sm font-semibold text-primary">
            View project details <span className="ml-2">→</span>
          </span>
        </div>
      </Link>
    </article>
  );
};

export default ProjectCard;
