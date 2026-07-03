import SmoothScroll from "@/components/fx/SmoothScroll";
import Preloader from "@/components/fx/Preloader";
import GrainOverlay from "@/components/fx/GrainOverlay";
import ScrollProgress from "@/components/fx/ScrollProgress";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Philosophy from "@/components/Philosophy";
import Craftsmanship from "@/components/Craftsmanship";
import ChefStory from "@/components/ChefStory";
import Omakase from "@/components/Omakase";
import Ingredients from "@/components/Ingredients";
import MenuPreview from "@/components/MenuPreview";
import Interior from "@/components/Interior";
import Gallery from "@/components/Gallery";
import Reservation from "@/components/Reservation";
import Location from "@/components/Location";
import Footer from "@/components/Footer";
import { getContent } from "@/lib/content";

export default async function Home() {
  const content = await getContent();
  const { site, sections, images, menu } = content;

  return (
    <SmoothScroll>
      <Preloader name={site.name} nameJP={site.nameJP} />
      <GrainOverlay />
      <ScrollProgress />
      <Nav site={site} />
      <main>
        <Hero site={site} image={images.hero} />
        <Philosophy data={sections.philosophy} image={images.philosophy} />
        <Craftsmanship
          data={sections.craftsmanship}
          image={images.craftsmanship}
        />
        <ChefStory data={sections.chef} image={images.chef} />
        <Omakase data={sections.omakase} image={images.omakase} />
        <Ingredients data={sections.ingredients} image={images.ingredients} />
        <MenuPreview data={menu} />
        <Interior data={sections.interior} image={images.interior} />
        <Gallery items={images.gallery} />
        <Reservation site={site} />
        <Location site={site} />
      </main>
      <Footer site={site} />
    </SmoothScroll>
  );
}
