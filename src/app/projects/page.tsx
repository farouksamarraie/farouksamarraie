import React from 'react';
import PageHeader from '../../components/PageHeader';
import { projects } from './projects';

export default function ProjectsPage() {
    return (
        <>
            <PageHeader title="Projects">
                Product work where I owned the roadmap, requirements and analysis,
                plus software I have built.
            </PageHeader>

            <section className="wrap grid gap-4 pb-[72px] pt-12 md:grid-cols-2 md:[&>*:first-child]:col-span-2">
                {projects.map((project) => (
                    <article key={project.name} className="card flex flex-col">
                        <h2 className="text-[26px] font-medium leading-tight tracking-[-0.03em]">{project.name}</h2>
                        <p className="mt-2 max-w-[680px] text-muted">{project.description}</p>
                        {project.topics.length > 0 && (
                            <ul className="mb-5 mt-4 flex flex-wrap gap-2">
                                {project.topics.slice(0, 4).map((topic) => (
                                    <li key={topic} className="rounded-lg bg-panel px-3 py-0.5 text-[15px]">{topic}</li>
                                ))}
                            </ul>
                        )}
                        <div className="mt-auto flex items-center justify-between border-t border-line pt-3">
                            <p className="flex min-h-[44px] items-center text-muted">{project.label}</p>
                            {project.url && (
                                <a
                                    href={project.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={`View ${project.name}`}
                                    className="text-link"
                                >
                                    View →
                                </a>
                            )}
                        </div>
                    </article>
                ))}
            </section>

            <section className="border-t border-line bg-card">
                <div className="wrap py-20 text-center">
                    <p className="mx-auto max-w-[560px] text-2xl">
                        Interested in seeing more of my work or collaborating on a project?
                    </p>
                    <a href="https://github.com/farouksamarraie" target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-7">
                        View GitHub Profile
                    </a>
                </div>
            </section>
        </>
    );
}
