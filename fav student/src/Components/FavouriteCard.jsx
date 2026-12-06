import '../index.css';

function FavouriteCard({ student, onRemove }) {

    return (
        <div className="student-card">

            {/* Student Avatar */}
            <div className="student-avatar">
                <img src={student.image} alt={student.name} />
            </div>

            {/* Student Details */}
            <div className="student-details">
                <h3>{student.name}</h3>
                <p>Age: {student.age}</p>
                <p>Grade: {student.grade}</p>
            </div>

            {/* Remove Favourite Button */}
            <button
                className="add-favourite"
                onClick={() => onRemove(student.id)}
            >
                Remove Favourite
            </button>

        </div>
    );
}

export default FavouriteCard;