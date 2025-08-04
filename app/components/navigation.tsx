import Link from "next/link";
import classes from "./navigation.module.css";

const Navigation = () => {
    return (
        <nav className={classes["nav-bar"]}>
            <div>
                <Link className={classes.navItem} href="/">Home</Link>
            </div>
            <ul>
                <li>
                    <Link className={classes.navItem} href="/airports">Airports</Link>
                </li>
                <li>
                    <Link className={classes.navItem} href="/airlines">Airlines</Link>
                </li>
                <li>
                    <Link className={classes.navItem} href="/about">About</Link>
                </li>
            </ul>
        </nav>
    )
}

export default Navigation;