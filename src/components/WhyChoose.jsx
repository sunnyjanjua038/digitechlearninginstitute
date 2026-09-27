import {
  Hammer, FolderGit2, Sparkles, LifeBuoy, Headset, Settings2, Globe2, Building,
} from 'lucide-react'
import Reveal from './Reveal.jsx'

const points = [
  { icon: Hammer, title: 'You build, not just watch', text: 'Every module ends with something you made yourself.' },
  { icon: FolderGit2, title: 'Projects like real client work', text: 'The briefs mirror the jobs businesses actually pay for.' },
  { icon: Sparkles, title: 'Current tools', text: 'React, .NET, SQL and Git — what job ads are asking for now.' },
  { icon: LifeBuoy, title: 'Beginner-friendly', text: 'Explained from zero, in plain language, with no assumed background.' },
  { icon: Headset, title: 'Questions answered quickly', text: 'Ask on WhatsApp between classes instead of waiting a week.' },
  { icon: Settings2, title: 'Software built around you', text: 'For business clients: shaped to how you work, not a template.' },
  { icon: Globe2, title: 'Learn from anywhere', text: 'Fully online, so your town does not limit your options.' },
  { icon: Building, title: 'A campus is the goal', text: 'We are working toward a physical institute in Kamalia.' },
]

export default function WhyChoose() {
  return (
    <div className="grid grid-cols-1 gap-x-8 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
      {points.map((p, i) => (
        <Reveal key={p.title} delay={i * 60} className="border-t border-white/10 pt-5">
          <p.icon size={20} className="text-brand-blue" />
          <h3 className="mt-4 font-display text-[1.05rem] font-bold text-white">{p.title}</h3>
          <p className="mt-2 text-[15px] leading-relaxed text-ink-300">{p.text}</p>
        </Reveal>
      ))}
    </div>
  )
}
