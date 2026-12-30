// import header
import "../component/header.js";
// swioer Js
import { initSwiper } from "./swiper.js";
import { sliderProduct } from "./swiper.js";
sliderProduct();

// import category items
import "../component/categoryHome.js";

// section Amazing Offer
import "../component/SpecialOfferSlider.js";

// get elements
const sliders = document.getElementById("swiper-sliders");
const errorMessage = document.querySelector(".error-message");

const BASE_URL = "http://localhost:1337";

const getHomePage = async () => {
  try {
    const response = await axios.get(
      "http://localhost:1337/api/home-pages?populate[title][populate]=*",
    );

    const data = response.data.data[0];
    const images = response.data.data[0].title.image;

    sliderHero(images);
    initSwiper();
  } catch (error) {
    errorMessage.classList.add(
      "fixed",
      "bottom-6",
      "left-6",
      "z-50",
      "flex",
      "flex-col",
      "gap-3",
      "bg-gray-900",
      "text-white",
      "p-4",
      "rounded-lg",
      "shadow-lg",
      "transition-opacity",
      "duration-300",
      "opacity-100",
      "border-2",
      "border-red-700",
    );

    if (!error.response) {
      errorMessage.textContent = "مشکلی در دریافت اطلاعات بوجود آمده است";
    } else if (error.response.status === 404) {
      errorMessage.textContent = "اطلاعات مورد نظر یافت نشد (کد 404)";
    } else if (error.response.status === 500) {
      errorMessage.textContent = "مشکلی در اتصال با سرور وجود دارد";
    } else {
      errorMessage.textContent = "سایر خطاهای پیش بینی نشده";
    }
  }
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
