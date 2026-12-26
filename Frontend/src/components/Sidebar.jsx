import { Link } from "react-router-dom";

function Sidebar() {

    const role = localStorage.getItem("role");

    return (

        <div className="sidebar p-3">

            <h3 className="text-white text-center mb-4">
                Dashboard
            </h3>

            {role === "donor" && (
                <>
                    <Link to="/donor">Dashboard</Link>
                    <Link to="/add-donation">Add Donation</Link>
                    <Link to="/reports">Reports</Link>
                </>
            )}

            {role === "beneficiary" && (
                <>
                    <Link to="/beneficiary">Dashboard</Link>
                    <Link to="/browse-donations">Browse Donations</Link>
                    <Link to="/request-food">Request Food</Link>
                    <Link to="/reports">Reports</Link>
                </>
            )}

            {role === "volunteer" && (
                <>
                    <Link to="/volunteer">Dashboard</Link>
                    <Link to="/reports">Reports</Link>
                </>
            )}

            {role === "admin" && (
                <>
                    <Link to="/admin">Dashboard</Link>
                    <Link to="/admin/users">Manage Users</Link>
                    <Link to="/admin/donations">Manage Donations</Link>
                    <Link to="/admin/requests">Manage Requests</Link>
                    <Link to="/reports">Reports</Link>
                </>
            )}

        </div>

    );
}

export default Sidebar;