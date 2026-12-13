import { GraduationCap, Code2, Target } from 'lucide-react'
import SectionHeading from '../components/SectionHeading.jsx'
import VisionTimeline from '../components/VisionTimeline.jsx'
import CTASection from '../components/CTASection.jsx'
import TerminalWindow from '../components/TerminalWindow.jsx'
import Seo from '../components/Seo.jsx'

export default function About() {
  return (
    <>
      <Seo
        title="About DigiTech | Web Development & Coding Courses, Kamalia"
        description="DigiTech builds websites and software for Pakistani businesses and teaches practical coding online. Based in Kamalia, Punjab."
        path="/about"
      />
      <section className="relative overflow-hidden bg-navy-900 bg-grid-glow">
        <div className="container-px mx-auto max-w-4xl py-20 text-center sm:py-24">
          <p className="eyebrow mb-4 text-brand-cyan">About Us</p>
          <h1 className="font-display text-4xl font-semibold text-white sm:text-5xl">
            About DigiTech Learning Institute
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base text-ink-300 sm:text-lg">
            DigiTech Learning Institute is focused on helping people develop practical
            technology skills, and helping businesses use modern digital solutions to grow.
          </p>
        </div>
      </section>

      <section className="container-px mx-auto max-w-content py-20 sm:py-24">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeading
              eyebrow="What We Do"
              title="Education, Technology and Software Development — Combined"
              description="We bring together practical teaching and real software development experience, so what students learn reflects how modern technology work actually happens."
            />
            <div className="mt-8 space-y-6">
              <div className="flex gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-navy-900/5">
                  <GraduationCap className="text-brand-cyanDim" size={22} />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-navy-900">Education</h3>
                  <p className="mt-1 text-sm text-ink-500">
                    Structured, beginner-friendly courses that build real, usable technology skills.
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-navy-900/5">
                  <Code2 className="text-brand-cyanDim" size={22} />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-navy-900">Technology</h3>
                  <p className="mt-1 text-sm text-ink-500">
                    Modern tools and frameworks that reflect how the industry actually builds software today.
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-navy-900/5">
                  <Target className="text-brand-cyanDim" size={22} />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-navy-900">Software Development</h3>
                  <p className="mt-1 text-sm text-ink-500">
                    Real client and demo project work that keeps our teaching grounded in practice.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <TerminalWindow title="digitech ~ about.md">
            <pre className="whitespace-pre-wrap break-words text-[13px]">
<span className="text-ink-300/70">{'# mission'}</span>{'\n\n'}
DigiTech Learning Institute exists{'\n'}
to make practical technology{'\n'}
education accessible — and to help{'\n'}
businesses build software that{'\n'}
actually works for them.{'\n\n'}
<span className="text-ink-300/70">{'# based in'}</span>{'\n'}
Kamalia, Punjab, Pakistan{'\n\n'}
<span className="text-ink-300/70">{'# serving'}</span>{'\n'}
Students and businesses, online{'\n'}
— today, and in person in the future.
            </pre>
          </TerminalWindow>
        </div>
      </section>

      <section className="bg-mist py-20 sm:py-24">
        <div className="container-px mx-auto max-w-4xl">
          <SectionHeading
            align="center"
            eyebrow="Long-Term Vision"
            title="Building Toward a Physical Institute in Kamalia"
            description="Our long-term vision is to establish a physical technology institute and software office in Kamalia, Pakistan — allowing students to attend classes in person, while our online platform continues serving students from anywhere. This is a future goal we are building toward, not an existing campus."
          />
          <div className="mt-14">
            <VisionTimeline />
          </div>
        </div>
      </section>

      <CTASection
        eyebrow="Join Us"
        title="Be Part of DigiTech From the Start"
        description="Learn a new skill or partner with us on your next software project."
        primaryLabel="Explore Courses"
        primaryTo="/courses"
        secondaryLabel="Contact Us"
        secondaryTo="/contact"
      />
    </>
  )
}
