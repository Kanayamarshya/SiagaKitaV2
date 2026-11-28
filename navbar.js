
(function () {
  const navbar = document.getElementById("skNavbar");
  const burgerBtn = document.getElementById("skBurgerBtn");
  const burgerIcon = document.getElementById("skBurgerIcon");
  const drawerOverlay = document.getElementById("skDrawerOverlay");
  const backdrop = document.getElementById("skBackdrop");
  const drawerClose = document.getElementById("skDrawerClose");
  const drawerLinks = document.querySelectorAll(".sk-drawer-link");

  // Navbar Scroll Effect
  window.addEventListener("scroll", function () {
    if (window.scrollY > 50) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  });

  // Buka / Tutup Drawer
  function openDrawer() {
    drawerOverlay.classList.add("open");
    burgerIcon.setAttribute("icon", "akar-icons:cross");
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
  }

  function closeDrawer() {
    drawerOverlay.classList.remove("open");
    burgerIcon.setAttribute("icon", "ri:menu-3-line");
    document.body.style.overflow = "unset";
    document.documentElement.style.overflow = "unset";
  }

  function toggleDrawer() {
    if (drawerOverlay.classList.contains("open")) {
      closeDrawer();
    } else {
      openDrawer();
    }
  }

  burgerBtn.addEventListener("click", toggleDrawer);
  backdrop.addEventListener("click", closeDrawer);
  drawerClose.addEventListener("click", closeDrawer);

  // Tutup drawer ketika link diklik
  drawerLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      closeDrawer();
    });
  });

  // Highlight link aktif
  const currentHash = window.location.hash || "#beranda";

  drawerLinks.forEach(function (link) {
    if (link.getAttribute("href") === currentHash) {
      link.classList.add("active");
    }
  });
})();
