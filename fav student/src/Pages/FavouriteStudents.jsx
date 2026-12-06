import { useContext } from "react";
import { StudentContext } from "../Context/StudentContext";
import FavouriteCard from "../Components/FavouriteCard";
import '../index.css';

function FavouriteStudents() {

    const { favourites, removeFavourite } = useContext(StudentContext);

    return (
        <div className="student-list-container">

            <div className="student-list-heading">
                <h1>Favourite Students</h1>
                <p>Your favourite students are listed here.</p>
            </div>

            <div className="student-grid">

                {favourites.length > 0 ? (

                    favourites.map((student) => (
                        <FavouriteCard
                            key={student.id}
                            student={student}
                            onRemove={removeFavourite}
                        />
                    ))

                ) : (

                    <p>No favourite students added yet!</p>

                )}

            </div>

        </div>
    );
}

export default FavouriteStudents;