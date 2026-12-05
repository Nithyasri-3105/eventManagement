
import { Link, Outlet } from "react-router-dom";

function StudentLayout() {

    return (
        <div>
            <h2>Student Dashboard</h2>

            <Link to="/student/dashboard">Dashboard</Link>
            <br />

            <Link to="/student/events">Events</Link>
            <br />

            <Link to="/student/clubs">Clubs</Link>
            <br />

            <button>Logout</button>

            <hr />

            <Outlet />
        </div>
    );
}

export default StudentLayout;
