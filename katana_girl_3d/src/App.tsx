import BackgroundVideo from './components/BackgroundVideo';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Navbar from './components/Navbar';
import Partners from './components/Partners';
import StorySection from './components/StorySection';

export default function App() {
  return (
    <>
      <BackgroundVideo />
      <Navbar />
      <main>
        <Hero />
        <StorySection
          index="01"
          align="right"
          title={['Rooted in nature,', 'built in code']}
          body="We read living systems (roots, rivers, reefs) and translate their logic into interfaces, installations and products that grow with the people who use them."
        />
        <StorySection
          index="02"
          align="left"
          title={['Walk the', 'blueprint']}
          body="Step through our process from first sketch to shipped system. Every project is prototyped, tested and refined until form, function and ecology agree."
        />
      </main>
      {/* The last screen, like the reference: partners up top, footer at the bottom. Being at least a
          screen tall also lets the scroll reach the end of the background camera path. */}
      <div className="flex min-h-screen flex-col justify-between">
        <Partners />
        <Footer />
      </div>
    </>
  );
}
