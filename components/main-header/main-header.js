import Image from "next/image"
import Link from "next/link"

import MainHeaderBackground from "./main-header-background/main-header-background"
import NavLink from "./nav-links/nav-link"

import logoImg from '@/assets/logo.png'
import classes from './main-header.module.css'

function MainHeader() {

    return (
        <>
            <MainHeaderBackground />
            <header className={classes.header}>
                <Link className={classes.logo} href='/'>
                    <Image src={logoImg} alt='A plate with food on it' priority />
                    Next level Food
                </Link>

                <nav className={classes.nav}>
                    <ul>
                        <li>
                            <NavLink href="/meals">Browse Meals </NavLink>
                        </li>
                        <li>
                            <NavLink href="/community">Foodies Community</NavLink>
                        </li>
                    </ul>
                </nav>
            </header>
        </>
    )
}

export default MainHeader