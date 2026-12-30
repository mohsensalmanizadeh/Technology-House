// get elements
const header = document.getElementById("header");

const getHeader = () => {
  header.innerHTML = `
  <section
        class="flex justify-between items-center dark:bg-[#1F2937] lg:dark:bg-transparent lg:max-w-[90%] lg:mx-auto py-3 px-4"
      >
        <div
          class="border border-gray-400 rounded-full p-2 cursor-pointer lg:border-0"
        >
          <label
            class="relative w-100 bg-gray-300 py-3 px-4 rounded-full dark:bg-[#1F2937] hidden lg:block"
          >
            <input
              type="search"
              placeholder="جستجو در خانه تکنولوژی"
              class="w-full focus:outline-0 text-black dark:text-white"
            />
            <button
              type="button"
              class="absolute left-1 top-1/2 -translate-y-1/2 cursor-pointer  text-white bg-blue-600 py-2 px-4 rounded-full"
            >
              <i class="fa-solid fa-magnifying-glass"></i>
            </button>
          </label>
          <i
            id="menu"
            class="fa-solid fa-bars text-black text-2xl dark:text-white lg:hidden!"
          ></i>
        </div>
        <div>
          <a href="./index.html">
            <span class="text-lg text-blue-600 lg:text-2xl">خانه</span>
            <span class="text-lg dark:text-white lg:text-2xl">تکنولوژی</span>
          </a>
          <p class="hidden lg:block text-gray-700 dark:text-gray-400">خرید ابزار های موبایل</p>
        </div>

        <div
          class="flex flex-row-reverse gap-5"
          
        >
          <div id="theme-toggle" class="border border-gray-400 rounded-full p-2 cursor-pointer">
          <i class="fa-regular fa-moon text-black text-2xl dark:text-white"></i>
          </div>

          <!-- cart  -->
          <a href="#" id="cart-button" class="border border-gray-400 py-2! px-3! rounded-full p-2 cursor-pointer inline-flex text-black  dark:text-white  lg:p-0  items-center gap-2 text-lg">
          <i class="fa-solid fa-basket-shopping"></i>
          </a>

          <!-- login  -->
           <a href="#" class="border border-gray-400 py-2! px-4! rounded-full p-2 cursor-pointer hidden lg:inline-flex text-black  dark:text-white  lg:p-0  items-center gap-2 text-lg">
          <i class="fa-regular fa-user"></i>
          ورود / ثبت نام
            </a>
        </div>

      </section>

      <section
        class="flex justify-between px-3 lg:max-w-[90%] lg:mx-auto lg:bg-[#111827] lg:dark:bg-[#1F2937] rounded-full pt-8 lg:py-8 lg:px-14"
      >
        <label
          class="relative block  w-full bg-gray-300 py-3 px-4 rounded-full dark:bg-[#1F2937] lg:hidden"
        >
          <input
            type="search"
            placeholder="جستجو در خانه تکنولوژی"
            class="focus:outline-0 text-black dark:text-white"
          />
          <button
            type="button"
            class="absolute left-5 cursor-pointer text-black dark:text-white"
          >
            <i class="fa-solid fa-magnifying-glass"></i>
          </button>
        </label>

        <nav
          id="navigation"
          class="absolute top-0 right-0 z-50 lg:flex lg:justify-between lg:w-full p-5 bg-white h-screen w-60 text-white dark:text-white lg:dark:text-white dark:bg-[#1F2937] translate-x-100 opacity-0 transition-all duration-300 ease-in lg:translate-0 lg:opacity-100 lg:static lg:bg-transparent lg:h-auto lg:p-0"
        >
          <div class="flex justify-between items-center mb-10 lg:hidden">
            <a href="./index.html">
              <span class="text-lg text-blue-600">خانه</span>
              <span class="text-lg text-black dark:text-white">تکنولوژی</span>
            </a>
            <i id="close" class="fa-solid fa-xmark text-2xl cursor-pointer text-black dark:text-white"></i>
          </div>
          <ul
            class="flex flex-col items-start gap-6 lg:flex-row lg:items-center"
          >
            <li>
              <a href="./index.html" class="text-black dark:text-white lg:text-white">
                <i class="fa-solid fa-house lg:hidden!"></i>
                صفحه اصلی</a
              >
            </li>
            <li>
              <a href="./shop.html" class="text-black dark:text-white lg:text-white">
                <i class="fa-solid fa-basket-shopping lg:hidden!"></i>
                فروشگاه</a
              >
            </li>
            <li>
              <a href="./blog.html" class="text-black dark:text-white lg:text-white">
                <i class="fa-solid fa-blog lg:hidden!"></i>
                وبلاگ</a
              >
            </li>
          </ul>

          <a href="#" class=" inline-flex lg:hidden text-black lg:text-white dark:text-white pt-10 lg:p-0  items-center gap-2 text-lg">
          <i class="fa-regular fa-user"></i>
          ورود / ثبت نام</a>
          <!-- Addres  -->
         <a href="#" class=" lg:inline-flex hidden text-black lg:text-white dark:text-white pt-10 lg:p-0  items-center gap-2 text-lg">
          <i class="fa-solid fa-location-dot"></i>
           آدرس خود را انتخاب کنید</a>

        </nav>


      </section>

      <!-- cart  -->
      <section id="open-cart" class="fixed left-0 top-0 w-80 z-50 bg-white dark:bg-[#1F2937] h-screen p-4 -translate-x-full opacity-0 duration-300 ease-out">
        <div id="close-cart" class="flex justify-between items-center mb-10 ">
        <i  class="fa-solid fa-xmark text-2xl cursor-pointer text-black dark:text-white"></i>
          </div>

          <div class="dark:text-white">
          <p>هیچ محصولی در سبد خرید وجود ندارد.</p>
          </div>
          <div id="product-cart"></div>
      </section>
  `;
};

getHeader();

const themeToggleBtn = document.getElementById("theme-toggle");
const firstElement = themeToggleBtn.firstElementChild;

const menu = document.getElementById("menu");
const closeMenu = document.getElementById("close");
const navBar = document.getElementById("navigation");
const cartBtn = document.getElementById("cart-button");
const openCart = document.getElementById("open-cart");
const closeCart = document.getElementById("close-cart");

// dark & light mode
themeToggleBtn.addEventListener("click", () => {
  document.documentElement.classList.toggle("dark");

  if (document.documentElement.classList.contains("dark")) {
    localStorage.setItem("theme", "dark");
    firstElement.classList.remove("fa-moon");
    firstElement.classList.add("fa-sun");
  } else {
    localStorage.setItem("theme", "light");
    firstElement.classList.add("fa-moon");
    firstElement.classList.remove("fa-sun");
  }
});

const saveTheme = localStorage.getItem("theme");

if (saveTheme === "dark") {
  document.documentElement.classList.add("dark");

  firstElement.classList.remove("fa-moon");
  firstElement.classList.add("fa-sun");
} else {
  document.documentElement.classList.remove("dark");

  firstElement.classList.add("fa-moon");
  firstElement.classList.remove("fa-sun");
}

// menu mobile open
menu.addEventListener("click", () => {
  navBar.classList.remove("translate-x-100", "opacity-0");
  navBar.classList.add("translate-x-0", "opacity-100");
});

// menu mobile close
closeMenu.addEventListener("click", () => {
  navBar.classList.add("translate-x-100", "opacity-0");
  navBar.classList.remove("translate-x-0", "opacity-100");
});

document.addEventListener("click", (e) => {
  if (!navBar.contains(e.target) && !menu.contains(e.target)) {
    navBar.classList.add("translate-x-100", "opacity-0");
    navBar.classList.remove("translate-x-0", "opacity-100");
  }
});

cartBtn.addEventListener("click", (e) => {
  e.preventDefault();
  openCart.classList.remove("-translate-x-full", "opacity-0");
  openCart.classList.add("-translate-x-0", "opacity-100");
});

closeCart.addEventListener("click", () => {
  openCart.classList.add("-translate-x-full", "opacity-0");
  openCart.classList.remove("-translate-x-0", "opacity-100");
});

fetch("http://localhost:1337/api/home-pages?populate[title][populate]=*");
