const checkBtn = document.querySelector("#checkBtn");
const output = document.querySelector("#output");

checkBtn.onclick = () => {
  let city = document.querySelector("#city").value.trim();

  if (city === "") {
    output.innerHTML = "Please enter a city";
    return;
  }

  output.innerHTML = "Loading...";

  fetch(`https://wttr.in/${city}?format=j1`)
    .then(res => res.json())
    .then(data => {
      let temp = data.current_condition[0].temp_C;
      let desc = data.current_condition[0].weatherDesc[0].value;

      output.innerHTML = `
        <h3>${city}</h3>
        <p>🌡 Temperature: ${temp}°C</p>
        <p>☁ Condition: ${desc}</p>
      `;
    })
    .catch(() => {
      output.innerHTML = "City not found ❌";
    });
};