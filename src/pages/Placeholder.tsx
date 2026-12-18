import { Link } from 'react-router-dom'
import Badge from '../components/ui/Badge'
import { PageContainer, SectionContainer } from '../components/layout/Containers'
import PageTransition from '../components/layout/PageTransition'

type Props = { title: string; blurb: string; phase?: string; home?: boolean }

export default function Placeholder({ title, blurb, phase = 'a later phase', home }: Props) {
  return (
    <PageTransition>
      <PageContainer>
        <SectionContainer>
          <Badge>{home ? 'SMK Negeri 1 Adiwerna' : 'Coming soon'}</Badge>
          <h1 className="mt-6 max-w-3xl font-display text-5xl leading-tight font-bold text-forest md:text-7xl">{title}</h1>
          <p className="mt-6 max-w-xl text-lg text-muted">{blurb}</p>
          {!home && <p className="mt-4 text-sm text-muted">Full functionality will arrive in {phase}.</p>}
          {home && <Link to="/plants" className="mt-8 inline-flex min-h-11 items-center rounded-lg bg-forest px-5 text-sm font-medium text-warm transition-colors hover:bg-deep">Explore plants</Link>}
        </SectionContainer>
      </PageContainer>
    </PageTransition>
  )
}
