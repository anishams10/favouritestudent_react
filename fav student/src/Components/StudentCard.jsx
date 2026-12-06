import '../index.css';


function StudentCard({ student, isFavourite, onToggleFavourite }) {

    return (
        <div className="student-card">

            {/* Favourite Heart Icon */}
            <button
                className="favourite-btn"
                onClick={onToggleFavourite}
                
                aria-label={isFavourite ? "Remove from favourites" : "Add to favourites"}
            >
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill={isFavourite ? "#6558D3" : "none"}
                    stroke="#6558D3"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                >
                    <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />
                </svg>
            </button>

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

            {/* Favourite Button */}
            <button
                className="add-favourite"
                onClick={onToggleFavourite}
            >
                {isFavourite ? "Remove Favourite" : "Add to Favourite"}
            </button>

        </div>
    );
}

export default StudentCard;
