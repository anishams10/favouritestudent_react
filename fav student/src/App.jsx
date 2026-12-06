import { BrowserRouter, Routes, Route } from "react-router-dom";

import StudentProvider from "./Context/StudentContext";
import Navbar from "./Components/Navbar";
import StudentList from "./Pages/StudentList";
import FavouriteStudents from "./Pages/FavouriteStudents";

import "./index.css";
import "./app.css";

function App() {
    return (
        <BrowserRouter>

            <StudentProvider>

                <div className="app-container">

                    <Navbar />

                    <div className="main-content">

                        <Routes>
                            <Route
                                path="/"
                                element={<StudentList />}
                            />

                            <Route
                                path="/favourites"
                                element={<FavouriteStudents />}
                            />
                        </Routes>

                    </div>

                </div>

            </StudentProvider>

        </BrowserRouter>
    );
}

export default App;