import Footer from "./components/layout/Footer";
import NavBar from "./components/layout/NavBar";
import HeroSection from "./sections/Hero";

export default function App(){
    return<>
    <NavBar/>
    <main>
        <HeroSection/>
    </main>
    <Footer/>
    </>
}