import HomePage from "./Home/HomePage.tsx"
import TopSales from "./TopSales/TopSales.tsx"
import CategoriesSection from "./Categories/CategoriesPage.tsx"
import NewsletterSection from "./Newsletter/NewsletterSection.tsx"
import Footer from "../components/Footer/FooterPage.tsx"
import AccesPage from "./Access/AccessPage.tsx"


interface MainContentProps{
    isLoginOpen: boolean;
    onCloseLogin: () => void;
}

function MainContent({isLoginOpen,onCloseLogin}:MainContentProps){

    return(
        <>
        <AccesPage isOpen={isLoginOpen} onClose={onCloseLogin} />
        <HomePage />
         <TopSales />
         <CategoriesSection />
         <NewsletterSection />
         <Footer />
        </>
    )
}


export default MainContent