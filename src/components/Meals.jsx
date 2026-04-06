import { showToasterMessage } from "../utils/commonComponents/Toaster";
import { useMemo } from "react";
import useHttp from "../hooks/useHttp";
import MealItem from "./MealItem";
import Error from "../utils/commonComponents/Error";
export default function Meals() {
    const requestConfig = useMemo(() => ({}), []);
    const { data: meals, error, isLoading } = useHttp('http://localhost:3000/meals', requestConfig, []);

    if (isLoading) {
        return <p className="center">Loading meals...</p>;
    }

    if (error) {
        showToasterMessage(error, "error");
        return <Error title="Error" message={error} />;
    }

    if (!meals || meals.length === 0) {
        showToasterMessage("No meals available at the moment.", "info");
        return <p className="center">No meals available at the moment.</p>;
    }

    return (
        <ul 
        className="w-[90%] max-w-280 list-none mx-auto my-8 p-4 grid grid-cols-[repeat(auto-fit,minmax(20rem,1fr))] gap-4"
        // id='meals'
        >
            {meals.map((meal) => (
                <MealItem key={`meal-item-list-${meal?.id}`} meal={meal} />
            ))}
        </ul>
    );
}