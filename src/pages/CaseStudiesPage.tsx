import { Button, Card, Container, Grid, PageHero, Section, SectionHeader } from '../components/common'
import { InventoryMock } from '../components/graphics/SiteGraphics'

const outcomes = [
  'Inventory visibility',
  'Compliance tracking',
  'Audit readiness',
  'Centralized records',
]

const technology = ['React', 'TypeScript', 'FastAPI', 'PostgreSQL', 'Dashboards']

const lessons = [
  'Inventory systems must match real laboratory workflows.',
  'Compliance visibility works best when audit data is captured by default.',
  'Operational dashboards should make exceptions easy to find.',
]

const enhancements = [
  'Predictive stock alerts',
  'Role-based approval flows',
  'Advanced audit analytics',
  'Equipment lifecycle tracking',
]

export function CaseStudiesPage() {
  return <>
    <PageHero crumb="Case Studies" eyebrow="Featured project"
      title="Project Showcases Built Around Business Outcomes"
      lead="Explore how Amiro Tech turns operational problems into focused digital systems with clear workflows, measurable outcomes, and scalable architecture."
      actions={<Button href="/contact?type=similar-project">Discuss a Similar Project</Button>}
    />
    <Section>
      <Container>
        <div className="split split--even">
          <div>
            <SectionHeader eyebrow="Scientech Services" title="Inventory Management System for Scientech Services"
              description="A custom inventory, compliance, and audit management system for an NDT laboratory." />
            <ul className="check-list">{outcomes.map(outcome => <li key={outcome}>{outcome}</li>)}</ul>
          </div>
          <InventoryMock />
        </div>
      </Container>
    </Section>
    <Section tone="soft">
      <Container>
        <Grid columns={3}>
          <Card><h2>Problem</h2><p>Inventory, compliance, and audit information was difficult to track across manual records and disconnected processes.</p></Card>
          <Card><h2>Solution</h2><p>Amiro Tech built a custom platform for inventory visibility, traceability, compliance review, and audit preparation.</p></Card>
          <Card><h2>Business Outcomes</h2><p>The system improved operational control, centralized records, and made audit readiness easier to maintain.</p></Card>
        </Grid>
      </Container>
    </Section>
    <Section>
      <Container>
        <SectionHeader eyebrow="Technology Used" title="A reliable platform foundation."
          description="The project combined practical web technology, structured data, and dashboard-style interfaces." />
        <ul className="tags" aria-label="Technology stack">{technology.map(item => <li className="tag" key={item}>{item}</li>)}</ul>
        <Grid columns={2}>
          <Card><h2>Lessons Learned</h2><ul className="check-list">{lessons.map(item => <li key={item}>{item}</li>)}</ul></Card>
          <Card><h2>Future Enhancements</h2><ul className="check-list">{enhancements.map(item => <li key={item}>{item}</li>)}</ul></Card>
        </Grid>
      </Container>
    </Section>
  </>
}
