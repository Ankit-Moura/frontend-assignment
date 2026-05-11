import Footer from "./components/layout/Footer";
import NavBar from "./components/layout/NavBar";
import HeroSection from "./sections/Hero";
import Products from "./sections/Products";

export default function App(){
    return<>
    <NavBar/>
    <main>
        <HeroSection/>
        <Products/>
    </main>
    <Footer/>
    </>
}