import { useContext } from "react";
import { StudentContext } from "../Context/StudentContext";
import StudentCard from "../Components/StudentCard";
import '../index.css';

function StudentList() {

    const { students, favourites, addFavourite, removeFavourite } =
        useContext(StudentContext);

    return (
        <div className="student-list-container">

            <div className="student-list-heading">
                <h1>Student List</h1>
                <p>Explore all students and add your favourites.</p>
            </div>

            <div className="student-grid">

                {students.map((student) => {

                    const isFavourite = favourites.some(
                        (item) => item.id === student.id
                    );

                    return (
                        <StudentCard
                            key={student.id}
                            student={student}
                            isFavourite={isFavourite}
                            onToggleFavourite={() =>
                                isFavourite
                                    ? removeFavourite(student.id)
                                    : addFavourite(student)
                            }
                        />
                    );
                })}

            </div>

        </div>
    );
}

export default StudentList;
