import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import Journey from "../components/Journey";
import Stats from "../components/Stats";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Journey />
      <Stats />
      <Footer />
    </>
  );
}
