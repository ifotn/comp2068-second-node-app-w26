"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const axios_1 = __importDefault(require("axios"));
// use axios to fetch weather from public api
axios_1.default.get('https://api.open-meteo.com/v1/forecast?latitude=33.89&longitude=35.50&current_weather=true')
    .then((response) => {
    console.log(response.data);
});
