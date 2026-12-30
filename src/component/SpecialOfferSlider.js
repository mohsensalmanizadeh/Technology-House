const container = document.getElementById("swiper-container");
const errorMessage = document.querySelector(".error-message");

const baseUrl = "http://localhost:1337";

const getSpecialOfferSlider = async () => {
  try {
    const response = await axios.get(
      "http://localhost:1337/api/products?populate=*",
    );

    const data = response.data.data;

    sliderOffer(data);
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

const sliderOffer = (sliders) => {
  const sliderOffer = sliders
    .map((slid) => {
      const { price, name } = slid;
      const { url } = slid.thumbnail.formats.thumbnail;

      return `
              <div
              class="swiper-slide w-full flex items-center justify-center text-center text-lg bg-white dark:bg-[#444] rounded-2xl p-4"
            >
              <div class="flex flex-col items-center">
                <a href="./shop.html"
                  ><img src="${baseUrl}${url}" alt="${name}" class="w-40"
                /></a>
                <a href="./shop.html">
                  <h2 class="text-black dark:text-white text-right mt-4">
                    ${shortenTitle(name)}
                  </h2></a
                >

                <div
                  class="flex items-center justify-between w-full mt-5 border-t border-gray-500 pt-3"
                >
                  <p class="text-white bg-blue-600 p-2 rounded-full">70%</p>
                  <h3 class="text-black dark:text-white">${price}</h3>
                </div>
              </div>
            </div>
    `;
    })
    .join("");

  container.innerHTML += sliderOffer;
};

const shortenTitle = (name) => {
  const splitedTitle = name.split(" ");

  return splitedTitle.slice(0, 7).join(" ") + "...";
};

getSpecialOfferSlider();
