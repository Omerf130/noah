import ContactSection from '../marketing/contact/ContactSection/ContactSection'

type ContactProps = {
  compact?: boolean
}

export default function Contact({ compact = false }: ContactProps) {
  return <ContactSection compact={compact} />
}
