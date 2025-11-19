import { HeroSection } from "../Components/HeroSection"
import { NavBar } from "../Components/NavBar"
import { SecondHero } from "../Components/SecondHero"
import { PriceList } from "../Components/PriceList"
import { Footer } from "../Components/Footer"
// import { ThemeToggle } from "../Components/ThemeToggle"
export const Home = () => {
    return (
        <div className="bg-[#03050A] h-full text-[#ccc] overflow-y-hidden">
            {/* <ThemeToggle /> */}
            <NavBar />
            <main>
                <HeroSection />
                <SecondHero />
                <PriceList />
            </main>
            <footer>
                <Footer />
            </footer>
        </div>
    )
}