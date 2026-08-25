import styles from "./TopSales.module.css";
import { allProducts } from "../../data/ProductsData"; 
import ReactSlick from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { FaAngleLeft, FaAngleRight } from "react-icons/fa";
import { Link } from "react-router-dom"; // <--- 1. IMPORTAR LINK

const Slider = ReactSlick.default || ReactSlick;

const PrevArrow = (props) => {
  const { onClick } = props;
  return (
    <button className={styles.customPrev} onClick={onClick}>
      <FaAngleLeft />
    </button>
  );
};

const NextArrow = (props) => {
  const { onClick } = props;
  return (
    <button className={styles.customNext} onClick={onClick}>
       <FaAngleRight />
    </button>
  );
};

function TopSales(){
 const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 4,      
    slidesToScroll: 1,
    arrows: true,
    prevArrow: <PrevArrow />,
    nextArrow: <NextArrow />,
    responsive: [
      {
        breakpoint: 1024, 
        settings: { slidesToShow: 3, slidesToScroll: 1 }
      },
      {
        breakpoint: 768,  
        settings: { slidesToShow: 2, slidesToScroll: 1 }
      },
      {
        breakpoint: 480,  
        settings: { slidesToShow: 1, slidesToScroll: 1, arrows: false }
      }
    ]
  };

  const miniSliderSettings = {
    dots: true,
    infinite: true,
    speed: 300,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
  };

  const topSalesIds = ["cat-lips","kiss-lips","blush-love","rubor-barbie","cosmos","blush-baked","rubor-eclipse","aura-blush"];

  return(
    <div className={styles.container}>
     <div className={styles.ContainerBox}>
      <div className={styles.titles}>
        <h1>MÁS VENDIDOS</h1>
        <p>ENAMÓRATE DE NUESTROS PRODUCTOS MÁS VENDIDOS</p>
      </div>

      <Slider {...settings}>
        {allProducts
          .filter(d => topSalesIds.includes(d.id))
          .map((d, index) => {
            const imagesList = Array.isArray(d.images) ? d.images : [d.image];

            return (
              <div key={index}>
                {/* 2. ENVOLVEMOS LA TARJETA EN UN LINK HACIA /products/:id */}
                <Link to={`/products/${d.id}`} className={styles.cardLink}>
                  <div className={styles.CardContainer}>
                    
                    <div className={styles.CardImg}>
                      {imagesList.length > 1 ? (
                        <Slider {...miniSliderSettings}>
                          {imagesList.map((imgUrl, imgIndex) => (
                            <div key={imgIndex}>
                              <img src={imgUrl} alt={d.name} className={styles.imagenBox}/>
                            </div>
                          ))}
                        </Slider>
                      ) : (
                        <img src={imagesList[0]} alt={d.name} className={styles.imagenBox}/>
                      )}
                    </div>

                    <div className={styles.textContainer}>
                      <p>{d.brand}</p>
                      <p>{d.name}</p>
                      <p>{d.price}</p>
                    </div>

                  </div>
                </Link>
              </div>
            );
          })}
      </Slider>

     </div>
    </div>
  );
}

export default TopSales;