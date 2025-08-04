import { getSimpleAirports } from "@/app/utilities/airport";
import styles from "../../page.module.css"
import Link from "next/link";


const Airports = async () => {
    return (
        <div className={styles.page}>
            <main className={styles.main}>
                <h1>Airports</h1>
                <div>
                    <ul>
                        {
                            (await getSimpleAirports()).map((airport) => {
                                return (
                                    <li key={`list-item-${airport.code}`}>
                                        <Link href={`/airports/${airport.code}`}>{airport.name}</Link>
                                    </li>
                                )
                            })
                        }
                    </ul>
                </div>
            </main>
        </div>
    )
}

export default Airports;