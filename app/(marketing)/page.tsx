import type { Metadata } from 'next'
import Hero from '../components/Hero/Hero'
import MetricsBand from '../components/marketing/home/MetricsBand/MetricsBand'
import ServicesShowcase from '../components/marketing/home/ServicesShowcase/ServicesShowcase'
import PainPoints from '../components/marketing/home/PainPoints/PainPoints'
import MeetNoa from '../components/marketing/home/MeetNoa/MeetNoa'
import HomepageTestimonials from '../components/marketing/home/HomepageTestimonials/HomepageTestimonials'
import Contact from '../components/Contact/Contact'
import { buildPageMetadata, buildWebPageJsonLd } from '../../lib/seo'
import { JsonLd } from '../../lib/JsonLd'
import { siteConfig } from '../../lib/site'
import { homepageSeoDescription } from '../../lib/content/homepage'

export const metadata: Metadata = buildPageMetadata({
  title: siteConfig.title,
  description: homepageSeoDescription,
  path: '/',
})

export default function Home() {
  return (
    <>
      <JsonLd
        data={buildWebPageJsonLd({
          title: siteConfig.title,
          description: homepageSeoDescription,
          path: '/',
        })}
      />
      <Hero />
      <MetricsBand />
      <PainPoints />
      <ServicesShowcase />
      <MeetNoa />
      <HomepageTestimonials />
      <Contact compact />
    </>
  )
}