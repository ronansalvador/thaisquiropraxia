import Recognition from "@/components/sections/Recognition";
import Faq from "@/components/sections/Faq";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import Attendance from "@/components/sections/Attendance";
import Booking from "@/components/sections/Booking";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return <main id="conteudo">
    <Hero />
    <Recognition />
    <Services />
    <About />
    <Attendance />
    <Faq />
    <Booking />
    <Contact />
  </main>;
}
