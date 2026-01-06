var toggleBtn = document.getElementById("theme-toggle-button");
var html = document.querySelector("html");
var settingBtn = document.getElementById("settings-toggle");
var alexBtn = document.querySelector(".alex");
var tajawalBtn = document.querySelector(".tajawal");
var cairoBtn = document.querySelector(".cairo");
var body = document.querySelector("body");

if (localStorage.getItem("theme") === "true") {
    isDark = JSON.parse(localStorage.getItem("theme"));
    themeChoice()
}
if (localStorage.getItem("theme") === "false") {
    isDark = JSON.parse(localStorage.getItem("theme"));
    themeChoice();

}
toggleBtn.addEventListener("click", function () {
    themeChoice()

})
function themeChoice() {
    var isDark = html.classList.toggle("dark");

    toggleBtn.setAttribute("aria-pressed", isDark);
    localStorage.setItem("theme", JSON.stringify(isDark));
}
settingBtn.addEventListener("click", function () {
    sidebarControl();
});
if (localStorage.getItem("fontAlex") === "true") {
    fontChoice = JSON.parse(localStorage.getItem("fontAlex"));
    body.classList.add("font-alexandria");
}
if (localStorage.getItem("fontTajawal") === "true") {
    fontTajawal = JSON.parse(localStorage.getItem("fontTajawal"));
    body.classList.add("font-tajawal");
}
if (localStorage.getItem("fontCairo") === "true") {
    fontCairo = JSON.parse(localStorage.getItem("fontCairo"));
    body.classList.add("font-cairo");
}



alexBtn.addEventListener("click", function () {
    var fontChoice = body.classList.toggle("font-alexandria");
    body.classList.remove("font-tajawal");
    body.classList.remove("font-cairo");

    localStorage.setItem("fontAlex", JSON.stringify(fontChoice));

});

tajawalBtn.addEventListener("click", function () {
    var fontTajawal = body.classList.toggle("font-tajawal");
    body.classList.remove("font-cairo");
    body.classList.remove("font-alexandria");
    localStorage.setItem("fontTajawal", JSON.stringify(fontTajawal));
});
cairoBtn.addEventListener("click", function () {
    var fontCairo = body.classList.toggle("font-cairo");
    body.classList.remove("font-alexandria");
    body.classList.remove("font-tajawal");
    localStorage.setItem("fontCairo", JSON.stringify(fontCairo));

});
var themeBtn = document.querySelectorAll(".theme-btn");
if (localStorage.getItem("themeColor")) {
    html.style.cssText = JSON.parse(localStorage.getItem("themeColor"));

}
for (let i = 0; i < themeBtn.length; i++) {
    themeBtn[i].addEventListener("click", function () {
        var primary = themeBtn[i].dataset.primary;
        var secondary = themeBtn[i].dataset.secondary;

        var themeColorChoice = html.style.cssText =
            `--color-primary: ${primary}; 
    --color-secondary: ${secondary};`;
        localStorage.setItem("themeColor", JSON.stringify(themeColorChoice));

    });
}

var xMark = document.querySelector(".fa-xmark");
xMark.addEventListener("click", function () {
    sidebarControl();
});
function sidebarControl() {

    var settingSidebar = document.getElementById("settings-sidebar");

    var isOpen = settingSidebar.classList.toggle("hidden");
    settingSidebar.setAttribute("aria-hidden", isOpen);
}
var portWebBtn = document.querySelectorAll(".portfolio-filter");


for (var i = 0; i < portWebBtn.length; i++) {
    portWebBtn[i].addEventListener("click", function () {

        var displyfilter = this.dataset.filter;

        navTab(this);
        displayWeb(displyfilter);
        animateCards();

    });
}
function animateCards() {

    var portfolioItem = document.querySelectorAll(".portfolio-item");

    for (var i = 0; i < portfolioItem.length; i++) {
        portfolioItem[i].style.transition = "all 0.3s ease";
        portfolioItem[i].style.opacity = "0";
        portfolioItem[i].style.transform = "scale(0.8)";
    }

 
    setTimeout(function () {
        for (var i = 0; i < portfolioItem.length; i++) {
            portfolioItem[i].style.opacity = "1";
            portfolioItem[i].style.transform = "scale(1)";
        }
    }, 50);
}

function navTab(params) {
    for (var j = 0; j < portWebBtn.length; j++) {
        portWebBtn[j].classList.remove(
            "bg-linear-to-r",
            "from-primary",
            "to-secondary",
            "text-white",
            "shadow-lg",
            "shadow-primary/50",
            "active"
        );

        portWebBtn[j].classList.add(
            "hover:bg-slate-100",
            "dark:hover:bg-slate-700",
            "bg-white",
            "dark:bg-slate-800",
            "text-slate-600",
            "dark:text-slate-300",
            "border",
            "border-slate-300",
            "dark:border-slate-700"
        );
    }
    params.classList.add(
        "bg-linear-to-r",
        "from-primary",
        "to-secondary",
        "text-white",
        "shadow-lg",
        "shadow-primary/50",
        "active",
    );
    params.classList.remove(
        "hover:bg-slate-100",
        "dark:hover:bg-slate-700",
        "bg-white",
        "dark:bg-slate-800",
        "text-slate-600",
        "dark:text-slate-300",
        "border",
        "border-slate-300",
        "dark:border-slate-700"
    );
}
function displayWeb(displyfilter) {

    var webList = [
        {
            img: "/assets/imgs/portfolio-1-BqicZ04C.webp",
            title: "متجر إلكتروني متكامل",
            desc: "منصة تجارة إلكترونية حديثة مع نظام دفع آمن وإدارة المنتجات",
            tags: ["React", "Node.js", "MongoDB"],
            category: "موقع الويب"
        },
        {
            img: "/assets/imgs/portfolio-4-Czusdp5K.webp",
            title: "موقع شركة استشارية",
            desc: "موقع احترافي لشركة استشارات مع نظام حجز المواعيد",
            tags: ["Next.js", "TypeScript", "Prisma"],
            category: "موقع الويب"
        },
        {
            img: "/assets/imgs/portfolio-7-BXDNVwGk.webp",
            title: "موقع مطعم وتوصيل",
            desc: "منصة طلب طعام مع نظام توصيل وتتبع الطلبات",
            tags: ["React", "Express", "MongoDB"],
            category: "موقع الويب"
        }
    ];

    var appList = [
        {
            img: "/assets/imgs/portfolio-2-D0_acfF_.webp",
            title: "تطبيق إدارة المهام",
            desc: "تطبيق ويب تفاعلي لإدارة المهام مع ميزات التعاون",
            tags: ["Vue.js", "Firebase", "Vue.js"],
            category: "تطبيق"
        },
        {
            img: "/assets/imgs/portfolio-5-ChqqtI-W.webp",
            title: "لوحة تحليلات اجتماعية",
            desc: "منصة تحليل وإدارة حسابات التواصل الاجتماعي",
            tags: ["React", "Chart.js", "API"],
            category: "تطبيق"
        },
        {
            img: "/assets/imgs/portfolio-8-BnHB_F_a.webp",
            title: "تطبيق لياقة بدنية",
            desc: "تطبيق لتتبع التمارين والتغذية والتقدم",
            tags: ["React Native", "Redux", "Firebase"],
            category: "تطبيق"
        }
    ];
    var desginList = [
        {
            img: "/assets/imgs/portfolio-3-uJsBXCgl.webp",
            title: " موقع شخصي إبداعي ",
            desc: " تصميم موقع شخصي بأسلوب عصري وألوان جريئة  ",
            tags: ["Figma", "UI/UX", "Prototype"],
            category: "تصميم"
        },
        {
            img: "/assets/imgs/portfolio-9-Q6q-wpwU.webp",
            title: "لوحة تحليلات اجتماعية",
            desc: "منصة تحليل وإدارة حسابات التواصل الاجتماعي",
            tags: ["Figma", "Adobe XD", "Sketch"],
            category: "تصميم"
        },

    ];
    var ecommerceList = [
        {
            img: "/assets/imgs/portfolio-6-C9bxzsei.webp",
            title: " متجر أزياء فاخر ",
            desc: " منصة تسوق راقية للأزياء مع تجربة مستخدم استثنائية  ",
            tags: ["Next.js", "Stripe", "Sanity"],
            category: "تجارة"
        },
    ];

    var currentList = [];
    if (displyfilter === "web") {
        currentList = webList;
    } else if (displyfilter === "app") {
        currentList = appList;
    }
    else if (displyfilter === "design") {
        currentList = desginList;
    }
    else if (displyfilter === "ecommerce") {
        currentList = ecommerceList;
    }
    else if (displyfilter === "all") {
        currentList = [...webList, ...appList, ...desginList, ...ecommerceList];
    }

    var cartona = "";

    for (var i = 0; i < currentList.length; i++) {
        cartona += `
      <div class="portfolio-item group relative bg-slate-50 dark:bg-slate-800
                  rounded-2xl overflow-hidden border border-slate-200
                  dark:border-slate-700 transition-all duration-300
                  scale-[1.05]">
        
        <div class="relative h-72 overflow-hidden">
          <img
            class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            src="${currentList[i].img}"
          />
        </div>

        <div class="p-6">
          <span class="px-4 py-1 bg-primary/20 text-primary rounded-full text-sm font-medium">
            ${currentList[i].category}
          </span>

          <h3 class="text-2xl font-bold my-2">
            ${currentList[i].title}
          </h3>

          <p class="text-slate-500 dark:text-slate-400 mb-4">
            ${currentList[i].desc}
          </p>

          <div class="flex flex-wrap gap-2">
            <span class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs">
              ${currentList[i].tags[0]}
            </span>
            <span class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs">
              ${currentList[i].tags[1]}
            </span>
            <span class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs">
              ${currentList[i].tags[2]}
            </span>
          </div>
        </div>
      </div>
    `;
    }

    document.getElementById("portfolio-grid").innerHTML = cartona;
}

  var carousel = document.getElementById("testimonials-carousel");
  var nextBtn = document.getElementById("next-testimonial");
  var prevBtn = document.getElementById("prev-testimonial");

  var totalCards = carousel.children.length;
  var currentPage = 0;

  function getCardsPerView() {
    if (window.innerWidth >= 1024) return 3;
    if (window.innerWidth >= 640) return 2;  
    return 1; 
  }

  function updateCarousel() {
    var cardsPerView = getCardsPerView();
    var totalPages = Math.ceil(totalCards / cardsPerView);

    if (currentPage >= totalPages) currentPage = totalPages - 1;
    if (currentPage < 0) currentPage = 0;
    carousel.style.transform = `translateX(${currentPage * 100}%)`;
  }

  nextBtn.addEventListener("click", () => {
    currentPage++;
    updateCarousel();
  });

  prevBtn.addEventListener("click", () => {
    currentPage--;
    updateCarousel();
  });

  // العناصر
  var fullName = document.getElementById("full-name");
  var email = document.getElementById("email");
  var phone = document.getElementById("phone");

  var nameError = document.getElementById("nameError");
  var emailError = document.getElementById("emailError");
  var phoneError = document.getElementById("phoneError");

function validationName() {
  var regex = /^[A-Z][a-z]*(\s+[A-Z][a-z]*)*$/;
  var nameError = document.getElementById("nameError");
  var userInput = fullName.value
  if (regex.test(userInput)) {
    fullName.classList.add("is-valid");
    fullName.classList.remove("is-invalid");
    nameError.classList.add("d-none");
    return true;
  }
  else {
    fullName.classList.add("is-invalid");
    fullName.classList.remove("is-valid");
    nameError.classList.remove("d-none");
    return false;
  }
}
function validationPhone() {
var phoneRegex = /^(010|011|012|015)\d{8}$/;
  var phoneError = document.getElementById("phoneError");
  var userInput = phone.value
  if (phoneRegex.test(userInput)) {
    phone.classList.add("is-valid");
    phone.classList.remove("is-invalid");
    phoneError.classList.add("d-none");
    return true;
  }
  else {
    phone.classList.add("is-invalid");
    phone.classList.remove("is-valid");
    phoneError.classList.remove("d-none");
    return false;
  }
}

function validationEmail() {
  var emailRegex = /^[a-zA-Z]+[0-9]*@[a-zA-Z]+\.(com)$/;
  var emailError = document.getElementById("emailError");
  var userInput = email.value
  if (emailRegex.test(userInput)) {
    email.classList.add("is-valid");
    email.classList.remove("is-invalid");
    emailError.classList.add("d-none");
    return true;
  }
  else {
    email.classList.add("is-invalid");
    email.classList.remove("is-valid");
    emailError.classList.remove("d-none");
    return false;
  }
}

  fullName.addEventListener("input", validateName);
  email.addEventListener("input", validationEmail);
  phone.addEventListener("input", validationPhone);

 