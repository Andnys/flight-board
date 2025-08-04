import { SimpleAirport } from "../models/airport";
import { parseString } from "./xmlParser";

export const getSimpleAirports = async () : Promise<SimpleAirport[]> => {
    const airports = await fetch("https://asrv.avinor.no/airportNames/v1.0")
        .then(response => response.text())
        .then(str => parseString(str));

        return airports;
}