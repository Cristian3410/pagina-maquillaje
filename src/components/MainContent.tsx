import HomePage from "./Home/HomePage.tsx"
import TopSales from "./TopSales/TopSales.tsx"
import CategoriesSection from "./Categories/CategoriesPage.tsx"
import NewsletterSection from "./Newsletter/NewsletterSection.tsx"
import Footer from "../components/Footer/FooterPage.tsx"


function MainContent(){

    return(
        <>
        <HomePage />
         <TopSales />
         <CategoriesSection />
         <NewsletterSection />
         <Footer />
        </>
    )
}


export default MainContent