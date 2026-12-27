import React from 'react';
import PageHeader from '../../components/PageHeader';

export default function ContactPage() {
    return (
        <>
            <PageHeader title="Contact">
                I&apos;m always interested in hearing about new opportunities and exciting projects.
                Whether you have a question or just want to say hi, I&apos;ll try my best to get back to you!
            </PageHeader>

            <dl className="mx-auto grid w-full max-w-[760px] gap-4 px-6 pb-24 pt-12 md:px-8">
                <div className="card grid sm:grid-cols-[120px_1fr] sm:items-center">
                    <dt className="text-[22px]">Email</dt>
                    <dd>
                        <a href="mailto:farouk.a.samarraie@gmail.com" className="text-link">farouk.a.samarraie@gmail.com</a>
                    </dd>
                </div>
                <div className="card grid sm:grid-cols-[120px_1fr] sm:items-center">
                    <dt className="text-[22px]">Social</dt>
                    <dd className="flex gap-8">
                        <a href="https://github.com/farouksamarraie" target="_blank" rel="noopener noreferrer" className="text-link">GitHub</a>
                        <a href="https://www.linkedin.com/in/farouksamarraie/" target="_blank" rel="noopener noreferrer" className="text-link">LinkedIn</a>
                    </dd>
                </div>
            </dl>
        </>
    );
}
