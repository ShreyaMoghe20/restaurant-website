import classes from './meal-grid.module.css'
import MealItem from './meal-item/meal-item'

function MealsGrid({ meals }) {
    return (
        <ul>
            {meals.map(meal => (
                <li key={meal.id}>
                    <MealItem {...meal}/>
                </li>)
            )}
        </ul>
    )

}

export default MealsGrid