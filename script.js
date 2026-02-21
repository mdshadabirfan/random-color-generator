const rgbColorContainer = document.querySelector("#rgb-color-container");
const hexColorContainer = document.querySelector("#hex-color-container");
const rgbColorChangerBtn = document.querySelector("#rgb-btn");
const hexColorChangerBtn = document.querySelector("#hex-btn");

rgbColorChangerBtn.addEventListener("click", changeRGBColor);
hexColorChangerBtn.addEventListener("click", changeHexColor);

function changeRGBColor() {
  let redValue = Math.floor(Math.random() * 256);
  let greenValue = Math.floor(Math.random() * 256);
  let blueValue = Math.floor(Math.random() * 256);

  rgbColorContainer.style.backgroundColor = `rgb(${redValue}, ${greenValue}, ${blueValue})`;

  rgbColorContainer.textContent = `rgb(${redValue}, ${greenValue}, ${blueValue})`;
  rgbColorChangerBtn.textContent = "Change!!";
}

function changeHexColor() {
  let characters = "0123456789ABCDEF";
  let hexCode = "#";

  for (let i = 0; i < 6; i++) {
    hexCode += characters[Math.floor(Math.random() * characters.length)];
  }

  hexColorContainer.style.backgroundColor = hexCode;
  hexColorContainer.textContent = `${hexCode}`;
  hexColorChangerBtn.textContent = "Change!!";
}
