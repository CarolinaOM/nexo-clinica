import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Footer } from './components/Footer';

export function App() {
  return (
    <>
      <Navbar citasCount={0} />
      <main>
        <Hero />
      </main>
      <Footer />
    </>
  );
}

export default App;