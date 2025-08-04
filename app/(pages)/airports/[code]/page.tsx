import styles from "../../../page.module.css"
import { getSimpleAirports } from "@/app/utilities/airport";

type AirportProps = {
    params: Promise<{
        code: string;
    }>
}

export const dynamic = "force-static";
export const revalidate = 0;

const Airport = async ({params}: AirportProps) => {
    const {code} = await params;
    const airportList = await getSimpleAirports();
    const airportName = airportList.find(airport => airport.code == code)?.name ?? "Unavailable";

    return (
        <div className={styles.page} >
            <main className={styles.main}>
                <h1>{airportName}</h1>
                <h2>This is an airport page</h2>
            </main>
        </div>
    )
}

export const generateStaticParams = async () => {
    const simpleAirports = await getSimpleAirports();
    const list = simpleAirports.map((airport) => ({code: airport.code}));
    return list;
}

export default Airport;