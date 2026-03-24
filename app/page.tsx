import Header from "./components/Header";
import Hero from "./components/Hero";
import Specialties from "./components/Specialties";
import Experience from "./components/Experience";
import Clinic from "./components/Clinic";
import Profile from "./components/Profile";
import Testimonials from "./components/Testimonials";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        <Hero />
        <div id="specialties"><Specialties /></div>
        <Experience />
        <div id="clinic"><Clinic /></div>
        <div id="profile"><Profile /></div>
        <div id="testimonials"><Testimonials /></div>
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}
