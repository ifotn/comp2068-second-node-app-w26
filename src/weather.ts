import axios from "axios";

// use axios to fetch weather from public api
axios.get('https://api.open.meteo.com/v1/forecast?latitude=44.39&longitute=-79.69&current_weather=true');