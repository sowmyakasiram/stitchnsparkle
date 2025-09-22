import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Gallery } from "./components/Gallery";
import { Shop } from "./components/Shop";
import { Classes } from "./components/Classes";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <Gallery />
      <Shop />
      <Classes />
      <Contact />
      <Footer />
    </div>
  );
}