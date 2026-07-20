import About from "./components/About";
import Contact from "./components/ContactUs";
import Footer from "./components/Footer";
import Gallery from "./components/Gallery";
import GetInvolved from "./components/GetInvolved";
import Hero from "./components/Hero";
import Impact from "./components/Impact";
import Navbar from "./components/Navbar";

export default function Home() {
  return (
    <div>
      <Navbar />
<Hero/>
<About/>
<Impact/>
<Gallery/>
<GetInvolved/>
<Contact/>
<Footer/>
    </div>
  );
}
