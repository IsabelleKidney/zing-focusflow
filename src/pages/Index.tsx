import { motion, useReducedMotion } from "framer-motion";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Science from "@/components/Science";
import Products from "@/components/Products";
import Founder from "@/components/Founder";
import FAQ from "@/components/FAQ";
import Subscribe from "@/components/Subscribe";
import Footer from "@/components/Footer";

const Index = () => {
  const reducedMotion = useReducedMotion();
  return <div className="launch-page">
    <Header />
    <main>
      <Hero />
      {[Features, Science, Products, Founder, FAQ, Subscribe].map((Section, i) => <motion.div key={i} initial={reducedMotion ? false : { opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.08 }} transition={{ duration: 0.8, ease: "easeOut" }}><Section /></motion.div>)}
    </main>
    <Footer />
  </div>;
};
export default Index;
