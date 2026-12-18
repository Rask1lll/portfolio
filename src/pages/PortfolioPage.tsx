import About from "../components/About";
import Contacts, { Footer } from "../components/Contacts";
import Hero from "../components/hero/Hero";
import Nav from "../components/Nav";
import Projects from "../components/Projects";
import Stack from "../components/Stack";

// Ритм разделов: hero (ультрамарин) → Обо мне (почти чёрный, ровный срез) → Проекты (светлый) → Стек (лайм) → Контакты (ультрамарин).
export default function PortfolioPage() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <About />
        <Projects />
        <Stack />
        <Contacts />
      </main>
      <Footer />
    </>
  );
}
