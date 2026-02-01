import eventsData from './events.json'

export interface WebsiteContext {
  festival: {
    name: string
    dates: string
    location: string
    theme: string
    tagline: string
    description: string
    stats: {
      participants: string
      prizePool: string
      events: string
      days: string
    }
  }
  events: Array<{
    id: string
    name: string
    category: string
    tagline: string
    date: string
    time: string
    venue: string
    prizePool: string
    teamSize: string
    description: string
    rules: string[]
    contact: {
      name: string
      phone: string
      email: string
    }
  }>
  categories: Array<{
    id: string
    name: string
    icon: string
    description: string
  }>
  registration: {
    process: string
    link: string
  }
  contact: {
    email: string
    phone: string
    address: string
  }
}

export function getWebsiteContext(): WebsiteContext {
  return {
    festival: {
      name: "MERAZ 2025",
      dates: "March 15-17, 2025",
      location: "IIT Bhilai, Chhattisgarh, India",
      theme: "Industrial Futurism",
      tagline: "Forged in Fire, Powered by Code",
      description: "IIT Bhilai's annual techno-cultural festival celebrating technology, culture, creativity, and innovation. Inspired by Bhilai's steel-city heritage with a futuristic twist.",
      stats: {
        participants: "5000+",
        prizePool: "₹10,00,000+",
        events: "50+",
        days: "3"
      }
    },
    events: eventsData.events,
    categories: eventsData.categories,
    registration: {
      process: "Visit the MERAZ website, create an account, browse events, and click 'Register' on event pages",
      link: "/auth"
    },
    contact: {
      email: "hello@meraz.in",
      phone: "+91 98765 43210",
      address: "IIT Bhilai, Sejbahar, Raipur, Chhattisgarh 492015"
    }
  }
}

export function buildContextString(data: WebsiteContext): string {
  return `
FESTIVAL OVERVIEW:
- Name: ${data.festival.name}
- Dates: ${data.festival.dates}
- Location: ${data.festival.location}
- Theme: ${data.festival.theme}
- Tagline: "${data.festival.tagline}"
- Description: ${data.festival.description}
- Expected Participants: ${data.festival.stats.participants}
- Total Prize Pool: ${data.festival.stats.prizePool}
- Number of Events: ${data.festival.stats.events}
- Duration: ${data.festival.stats.days} days

EVENT CATEGORIES:
${data.categories.map(cat => `- ${cat.icon} ${cat.name}: ${cat.description}`).join('\n')}

EVENTS:
${data.events.map(event => `
${event.name} (${event.category})
- Tagline: "${event.tagline}"
- Date: ${event.date} at ${event.time}
- Venue: ${event.venue}
- Prize Pool: ${event.prizePool}
- Team Size: ${event.teamSize}
- Description: ${event.description}
- Rules: ${event.rules.join(', ')}
- Contact: ${event.contact.name} (${event.contact.email}, ${event.contact.phone})
`).join('\n')}

REGISTRATION:
- Process: ${data.registration.process}
- Link: ${data.registration.link}

CONTACT INFORMATION:
- Email: ${data.contact.email}
- Phone: ${data.contact.phone}
- Address: ${data.contact.address}
`
}
