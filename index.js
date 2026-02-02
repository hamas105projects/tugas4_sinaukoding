const skillContainer = document.querySelector(".skill");

function autoScroll() {
  skillContainer.scrollLeft += 1; // geser 1px ke kanan
  // kalau sudah mentok kanan, balik ke kiri
  if (skillContainer.scrollLeft >= skillContainer.scrollWidth - skillContainer.clientWidth) {
    skillContainer.scrollLeft = 0;
  }
}

setInterval(autoScroll, 30); // kecepatan scroll (ms)