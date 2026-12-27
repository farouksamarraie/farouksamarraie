import React from 'react';

export default function PageHeader({ title, children }: { title: string; children: React.ReactNode }) {
    return (
        <section className="bg-band text-white">
            <div className="wrap pb-16 pt-16 text-center md:pt-20">
                <h1 className="text-[clamp(42px,5.6vw,68px)] font-medium leading-[1.05] tracking-[-0.03em]">{title}</h1>
                <p className="mx-auto mt-5 max-w-[680px] text-[21px] leading-normal text-[#dbe5f0]">{children}</p>
            </div>
        </section>
    );
}
