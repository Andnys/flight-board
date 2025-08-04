import {parse } from "node-html-parser";
import { SimpleAirport } from "../models/airport";

export const parseString = (xml: string) : SimpleAirport[] => {
    const xmlDoc = parse(xml);
    const airportNodes = xmlDoc.getElementsByTagName("airportName");

    const airports: SimpleAirport[] = [];

    for(let i = 0; i < airportNodes.length; i++) {
        const airport : SimpleAirport = {
            code: airportNodes[i].getAttribute("code") ?? "",
            name: airportNodes[i].getAttribute("name") ?? ""
        };
        airports.push(airport);
    }

    return airports;
}