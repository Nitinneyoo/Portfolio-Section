import { Layout } from './components/Layout';
import { Hero } from './components/Hero';
import { TechStack } from './components/TechStack';
import { Experience } from './components/Experience';
import { Projects } from './components/Projects';
import { Extra } from './components/Extra';
import { Contact } from './components/Contact';

function App() {
  return (
    <Layout>
      <Hero />
      <TechStack />
      <Experience />
      <Projects />
      <Extra />
      <Contact />
    </Layout>
  )
}

export default App
