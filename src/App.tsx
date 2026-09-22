import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import ForWhom from "./components/ForWhom";
import Approach from "./components/Approach";
import Process from "./components/Process";
import FAQ from "./components/FAQ";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <a href="#main-content" className="skip-link">
        Перейти до основного вмісту
      </a>

      <Header />

      <main id="main-content">
        <Hero />
        <About />
        <Services />
        <ForWhom />
        <Approach />
        <Process />
        <FAQ />
        <Contact />
      </main>

      <Footer />
    </>
  );
}

export default App;
