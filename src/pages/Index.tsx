import About from "@/components/About";
import CartDrawer from "@/components/CartDrawer";
import Featured from "@/components/Featured";
import FloatingCart from "@/components/FloatingCart";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Menu from "@/components/Menu";
import Navbar from "@/components/Navbar";
import Preloader from "@/components/Preloader";
import Testimonials from "@/components/Testimonials";

const Index = () => {
  return (
    <div className="relative min-h-screen">
      <Preloader />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Menu />
        <Featured />
        <Testimonials />
      </main>
      <Footer />
      <CartDrawer />
      <FloatingCart />
    </div>
  );
};

export default Index;
