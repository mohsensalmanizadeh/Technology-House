// import header
import "./header.js";
// swioer Js
import { initSwiper } from "./swiper.js";

// get elements
const sliders = document.getElementById("swiper-sliders");

const BASE_URL = "http://localhost:1337";

const getHomePage = async () => {
  const response = await axios.get(
    "http://localhost:1337/api/home-pages?populate[title][populate]=*",
  );

  const data = response.data.data[0];
  const images = response.data.data[0].title.image;

  sliderHero(images);
  initSwiper(); 
};

const sliderHero = (image) => {
  const slider = image
    .map(
      (img) => `
              <div class="swiper-slide">
              <a href="#" class="block w-full h-full">
                <img
                  src="${BASE_URL}${img.url}"
                  alt=""
                  class="w-full h-full object-cover object-center"
                />
              </a>
            </div>
  `,
    )
    .join("");

  sliders.innerHTML += `
            <div
          class="swiper mySwiper w-full h-[180px] sm:h-[250px] md:h-[350px] lg:h-[450px] rounded-xl md:rounded-2xl overflow-hidden"
        >
          <div class="swiper-wrapper">
             ${slider}
          </div>

          <div class="swiper-pagination"></div>
        </div>
    `;
};

getHomePage();
