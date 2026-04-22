// StudentNumber: 225064314

window.onload = function() {
  document.getElementById("blend-btn").onclick = blendSurname;
};

function blendSurname() {
  const output = document.getElementById("output");
  output.innerHTML = ""; // clear previous output

  const surname = document.getElementById("surname").value.trim();
  const font = document.getElementById("font").value;
  const color = document.getElementById("color").value;
  const fontSize = document.getElementById("fontSize").value || 16;
  const spacing = document.getElementById("spacing").value;
  const sliderSize = document.getElementById("sizeSlider").value;
  const pickedColor = document.getElementById("colorPicker").value;

 
  let posMode = "seq";
  if (document.getElementById("random").checked) posMode = "rand";
  if (document.getElementById("reverse").checked) posMode = "rev";

  
  for (let i = 0; i < surname.length; i++) {
    const span = document.createElement("span");
    span.textContent = surname[i];
    span.style.position = "absolute";
    span.style.fontFamily = font;
    span.style.color = pickedColor || color;
    span.style.fontSize = sliderSize + "px";

    if (posMode === "seq") {
      span.style.left = (15 + i * spacing) + "px";
      span.style.top = (15 + i * spacing) + "px";
    } else if (posMode === "rev") {
      span.style.left = (15 + (surname.length - 1 - i) * spacing) + "px";
      span.style.top = (15 + (surname.length - 1 - i) * spacing) + "px";
    } else if (posMode === "rand") {
      span.style.left = Math.floor(Math.random() * 300) + "px";
      span.style.top = Math.floor(Math.random() * 100) + "px";
    }

    output.appendChild(span);
  }
}