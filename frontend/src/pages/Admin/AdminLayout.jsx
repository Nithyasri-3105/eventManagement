
import { Link, Outlet } from "react-router-dom";

function AdminLayout() {
    return (
        <div>
            <h2>Admin Layout</h2>

            <Link to="/admin/dashboard">Dashboard</Link>
            <br />

            <Link to="/admin/create-event">Create Event</Link>
            <br />

            <Link to="/admin/clubs">Clubs</Link>
            <br />

            <button>Logout</button>

            <hr />

            <Outlet />
        </div>
    );
}

export default AdminLayout;
