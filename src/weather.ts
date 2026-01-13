import axios from "axios";

// use axios to fetch weather from public api
axios.get('https://api.open-meteo.com/v1/forecast?latitude=33.89&longitude=35.50&current_weather=true')
.then((response) => {
    console.log(response.data);
});