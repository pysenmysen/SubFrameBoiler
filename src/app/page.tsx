import { Default } from "@/ui/layouts/Default"
import { Hero, type HeroSlide } from "@/ui/components/Hero"

// Example content until the slides come from the CMS.
const heroSlides: HeroSlide[] = [
  {
    heading: "High Protein Bars - 28 gram protein!",
    ctaLabel: "Köp nu",
    image:
      "https://res.cloudinary.com/subframe/image/upload/v1796197425/uploads/52712/odvaywg3t7aea3rgkjor.png",
    href: "/barebells/proteinbars/12-pack/barebells-cookie-captain-12-pack",
  },
  {
    heading: "En kombination du kommer älska very matcha!",
    ctaLabel: "Köp nu",
    image:
      "https://images.tyngre.se/images/2000x2000/ffa9345aaf/860_17bbf95874-se_tyngre_bb_spread_blueberrymatcha_composite_2000x2000-original.jpg?auto=format&q=80&w=1536",
    href: "/barebells/proteinbars/12-pack/barebells-blueberry-matcha-spread-12-pack",
  },
  {
    heading: "Julsmaken som är så god att du kommer vilja ha den året om!",
    ctaLabel: "Köp nu!",
    image:
      "https://images.tyngre.se/images/2800x2800/ad972425b9/se_tyngre_vassle_kasein_chokladknack_261109_startsida_2800x2800.png?auto=format&q=80&w=1536",
    href: "/produktnyheter",
  },
]

// Homepage, built from the Subframe page "Homepage" (canvas "Homepage Tyngre").
export default function Home() {
  return (
    <Default>
      <div className="flex h-full w-full flex-col items-start gap-10 px-6 py-12 desktop-md:px-0 desktop-md:py-0">
        <Hero slides={heroSlides} />
        <Hero slides={heroSlides} />
        <Hero slides={heroSlides} />
      </div>
    </Default>
  )
}
