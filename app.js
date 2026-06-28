async function getWeather (event) {
    event.preventDefault()


let city = document.querySelector("input").value

let myKey="1342d55d423e487fbbd53932262106"

let data = await axios(
    `https://api.weatherapi.com/v1/current.json?key=${myKey}&q=${city}`
)

console.log("data :", data)
  console.log("temp: ", data.data.current.temp_c)
  console.log("humidity", data.data.current.humidity)
  console.log("country:",data.data.location.country)
  console.log("region:",data.data.location.region)
  console.log("date",data.data.current.last_updated)

let weather = data.data.current.temp_c;
let humidity = data.data.current.humidity;
let country = data.data.location.country;
let region = data.data.location.region;
let date = data.data.current.last_updated;

document.querySelector(".weather").innerHTML= " 🌡️Weather: " + weather;
document.querySelector(".humidity").innerHTML= "💧Humidity: " + humidity;
document.querySelector(".country").innerHTML= " 🌍Country: "+ country;
document.querySelector(".region").innerHTML= " 📍 Region: "+ region;
document.querySelector(".date").innerHTML=" 📅Date: "+ date;
}