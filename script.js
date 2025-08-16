//nav-date
const currentData = document.getElementById("nav-date");
function upDate() {
  currentData.textContent = new Date().toLocaleString();
}
setInterval(upDate, 1000);

//get dom
const cityInput = document.getElementById("cityInput");
const getWeatherBtn = document.getElementById("getWeatherBtn");
const weatherResult = document.getElementById("weatherResult");

// 2) API Key demo từ OpenWeather (chỉ dùng test, rate-limit thấp)
// 👉 Nếu nghiêm túc thì bạn nên đăng ký tại https://openweathermap.org/api để lấy key riêng
const API_KEY = "7d7492186e4dba9626af0253bd3304bf";

// 3) Hàm fetch dữ liệu thời tiết
async function getWeather() {
  const city = cityInput.value.trim();
  if (!city) {
    weatherResult.innerHTML = "<p>❌ Vui lòng nhập tên thành phố</p>";
    return;
  }
  try {
    // Gọi API OpenWeather
    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric&lang=vi`
    );

    if (!res.ok) {
      throw new Error("Không tìm thấy thành phố");
    }

    const data = await res.json();
    renderWeather(data);
  } catch (error) {
    weatherResult.innerHTML = `<p>❌ Lỗi: ${error.message}</p>`;
  }
}

// 4) Hàm render dữ liệu thời tiết
function renderWeather(data) {
  const cityName = data.name;
  const temp = data.main.temp;
  const description = data.weather[0].description;
  const icon = data.weather[0].icon;

  weatherResult.innerHTML = `

    <h3>${cityName}</h3>
    <p>Nhiệt độ: ${temp}</p>
    <p>Thời tiết: ${description}</p>
    <img src="https://openweathermap.org/img/wn/${icon}@2x.png" alt="weather icon">
    `;
}

// 5) Sự kiện click nút
getWeatherBtn.addEventListener("click", getWeather);
