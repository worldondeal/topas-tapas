import Nav from "@/components/Nav";
import Marquee from "@/components/Marquee";
import SmoothScroll from "@/components/SmoothScroll";
import Cursor from "@/components/Cursor";
import Hero from "@/components/Hero";
import Definition from "@/components/Definition";
import Steps from "@/components/Steps";
import Gallery from "@/components/Gallery";
import Names from "@/components/Names";
import Amigos from "@/components/Amigos";
import HowItWorks from "@/components/HowItWorks";
import Hours from "@/components/Hours";
import Location from "@/components/Location";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <Cursor />
      <SmoothScroll>
        <Nav />

        <Marquee
          items={[
            "Mer & jeu dès 18h30",
            "Ven dès 17h",
            "¡Tòpas!",
            "Pinchos · Cazuelas · Cerveza",
            "Pas de carte ici",
          ]}
          tone="red"
        />

        <main>
          <Hero />

          <Marquee
            items={["Pinchos", "Cazuelas", "Cerveza", "¡Vamos!", "Un poco de todo", "Mucho de bueno"]}
            tone="ink"
            reverse
            separator="★"
          />

          <Definition />
          <Steps />
          <Gallery />
          <Names />
          <Amigos />
          <HowItWorks />
          <Hours />
          <Location />
        </main>

        <Footer />
      </SmoothScroll>
    </>
  );
}
