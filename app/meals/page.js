import Link from 'next/link';

import MealsGrid from '@/components/meals/meals-grid/meals-grid';

import classes from './page.module.css';

function Meals() {
    return (
        <>
            <header className={classes.header}>
                <h1>
                    Delicious meals, created{' '}
                    <span>by you</span>
                </h1>
                <p>Choose your favorite recipe and cook it yourself. It is easy and fun!</p>
                <p className={classes.cta}>
                    <Link href='/meals/share'>
                        Share Your Favorite Receipe
                    </Link>
                </p>
            </header>
            <main className={classes.main}>
                <MealsGrid />
            </main>
        </>
    )
}

export default Meals