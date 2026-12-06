
import { createContext, useState } from "react";

const StudentContext = createContext();

export default function StudentProvider({ children }) {

    const students = [
        {
            id: 1,
            name: "John Doe",
            age: 20,
            grade: "A",
            image: "https://api.dicebear.com/11.x/jonna-kids/svg?seed=John"
        },
        {
            id: 2,
            name: "Jane Smith",
            age: 22,
            grade: "B",
            image: "https://api.dicebear.com/11.x/jonna-kids/svg?seed=Jane"
        },
        {
            id: 3,
            name: "Michael Johnson",
            age: 21,
            grade: "A",
            image: "https://api.dicebear.com/11.x/jonna-kids/svg?seed=Michael"
        },
        {
            id: 4,
            name: "Emily Davis",
            age: 19,
            grade: "C",
            image: "https://api.dicebear.com/11.x/jonna-kids/svg?seed=Emily"
        },
        {
            id: 5,
            name: "David Wilson",
            age: 23,
            grade: "B",
            image: "https://api.dicebear.com/11.x/jonna-kids/svg?seed=David"
        }
    ];

    const [favourites, setFavourites] = useState([]);

    // Add student to favourites
    function addFavourite(student) {
    setFavourites((prev) => {
        const alreadyAdded = prev.some(
            (item) => item.id === student.id
        );

        if (alreadyAdded) {
            return prev;
        }

        return [...prev, student];
    });
}


    // Remove student from favourites
    function removeFavourite(id) {
    setFavourites((prev) =>
        prev.filter((student) => student.id !== id)
    );
}

    return (
        <StudentContext.Provider
            value={{
                students,
                favourites,
                addFavourite,
                removeFavourite
            }}
        >
            {children}
        </StudentContext.Provider>
    );
}

export { StudentContext };
