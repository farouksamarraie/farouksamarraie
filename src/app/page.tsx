import React from 'react'
import Link from 'next/link'

const results = [
  { value: '60%', label: 'less weekly reporting time, by consolidating five spreadsheets into one Power BI dashboard', where: 'TELUS Digital' },
  { value: '82% → 94%', label: 'rating consistency, by rewriting AI guidelines with quality and operations teams', where: 'TELUS Digital' },
  { value: '35%', label: 'less requirements rework, by mapping current- and future-state processes before development', where: 'iSSi' },
  { value: '120+', label: 'user stories with acceptance criteria, from requirements elicited with 12 stakeholders', where: 'iSSi' },
  { value: '6', label: 'releases led through user acceptance testing, with no critical defects reported after launch', where: 'iSSi' },
  { value: '18% → 27%', label: 'four-week user retention, by using funnel analysis to redesign onboarding', where: 'rhythmi.ai' },
]

const skills = [
  { name: 'Business Analysis', items: 'Requirements Elicitation, User Stories, Process Mapping (BPMN), Gap Analysis, UAT' },
  { name: 'Data & Business Intelligence', items: 'SQL, Power BI, Excel, Python, Pandas, KPI Reporting' },
  { name: 'Tools & Delivery', items: 'Jira, Confluence, Visio, Agile/Scrum, REST APIs, Playwright' },
]

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap py-[72px] text-center text-white md:py-28">
          <h1 className="text-[clamp(52px,8.4vw,104px)] font-normal leading-[1.02] tracking-[-0.03em]">
            Farouk<br />
            Samarraie
          </h1>
          <p className="mt-6 text-2xl">Technical Business &amp; Data Analyst</p>
          <p className="mx-auto mt-4 max-w-[640px] text-[19px]">
            I elicit requirements, map processes and use SQL, Power BI and Python to support business decisions.
            6+ years across business analysis, advising, software and data.
          </p>
          <Link href="/projects" className="btn mt-8 bg-white text-[#22334a] focus-visible:outline-white">View Projects</Link>
        </div>
      </section>

      <section className="wrap pb-20 pt-20">
        <h2 className="section-title text-center">About</h2>
        <div className="mt-8 grid gap-x-12 gap-y-5 text-[19px] leading-relaxed md:grid-cols-2">
          <p>
            I work between stakeholders and delivery teams: gathering requirements, writing user stories,
            mapping current and future processes, and leading user acceptance testing through release.
          </p>
          <p>
            My background in software development and data analysis means I can query the data, understand the system
            and explain both in plain language.
          </p>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {skills.map((skill) => (
            <div key={skill.name} className="card">
              <h3 className="text-lg font-semibold">{skill.name}</h3>
              <p className="mt-1.5 text-muted">{skill.items}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="wrap pb-20">
        <h2 className="section-title text-center">Selected Results</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((result) => (
            <div key={result.value} className="card flex flex-col">
              <p className="whitespace-nowrap text-[40px] font-medium leading-tight tracking-[-0.03em] text-accent">{result.value}</p>
              <p className="mb-4 mt-3">{result.label}</p>
              <p className="mt-auto text-base text-muted">{result.where}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-line bg-card">
        <div className="wrap py-20 text-center">
          <h2 className="section-title">Let&apos;s Connect</h2>
          <p className="mx-auto mt-3 max-w-[620px] text-[19px]">
            Looking for an analyst who can work with both the business and the technical team?
            I&apos;d love to hear from you.
          </p>
          <a href="mailto:farouk.a.samarraie@gmail.com" className="btn btn-primary mt-7">Get In Touch</a>
        </div>
      </section>
    </>
  )
}
