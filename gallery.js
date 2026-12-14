function upDate(previewPic) {
  console.log("Hovered: " + previewPic.alt);
  const display = document.getElementById("image");
  display.style.backgroundImage = "url('" + previewPic.src + "')";
  display.innerHTML = previewPic.alt;
}

function unDo() {
  console.log("Mouse left the image");
  const display = document.getElementById("image");
  display.style.backgroundImage = "url('')";
  display.innerHTML = "Hover over an image below to display here.";
}

function addTabFocus() {
  console.log("addTabFocus triggered");
  const images = document.querySelectorAll("img");
  for (let i = 0; i < images.length; i++) {
    images[i].setAttribute("tabindex", "0");
  }
}

window.addEventListener("load", addTabFocus);