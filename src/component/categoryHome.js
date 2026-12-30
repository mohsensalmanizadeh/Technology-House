const categories = document.getElementById("category-Items");
const errorMessage = document.querySelector(".error-message");

const baseUrl = "http://localhost:1337";

const getCategories = async () => {
  try {
    const response = await axios.get(
      "http://localhost:1337/api/categories?populate=*",
    );

    const data = response.data.data;

    categoryItem(data);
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

const categoryItem = (url) => {
  const categoryItems = url
    .map((item) => {
      return `
      <div class="flex flex-col items-center justify-between gap-3">
         <a href="./shop.html"><img src="${baseUrl}${item.image.url}" alt="" class="w-30 h-30" /></a>
        <h2 class="font-bold text-lg text-black dark:text-white">${item.name}</h2>
       </div>
    `;
    })
    .join("");

  categories.innerHTML += categoryItems;
};

getCategories();
