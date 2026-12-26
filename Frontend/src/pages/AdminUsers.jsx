import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import API from "../services/api";
import React from "react";

const ROLES = ["donor", "beneficiary", "volunteer", "admin"];

function AdminUsers() {

    const [users, setUsers] = useState([]);

    const currentUserId = localStorage.getItem("userId");

    useEffect(() => {

        loadUsers();

    }, []);

    const loadUsers = async () => {

        try {

            const res = await API.get("/auth/users");

            setUsers(res.data);

        }

        catch (err) {

            console.log(err);

        }

    };

    const changeRole = async (id, role) => {

        try {

            await API.put(`/auth/users/${id}/role`, { role });

            loadUsers();

        }

        catch (err) {

            alert(err.response?.data?.message || "Could not update role");

        }

    };

    const removeUser = async (id) => {

        if (!window.confirm("Delete this user? This cannot be undone.")) {

            return;

        }

        try {

            await API.delete(`/auth/users/${id}`);

            loadUsers();

        }

        catch (err) {

            alert(err.response?.data?.message || "Could not delete user");

        }

    };

    return (

        <div className="container-fluid">

            <div className="row">

                <div className="col-md-2 p-0">
                    <Sidebar />
                </div>

                <div className="col-md-10 p-4">

                    <h2 className="page-title">
                        Manage Users
                    </h2>

                    <table className="table table-bordered">

                        <thead>

                            <tr>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Phone</th>
                                <th>Role</th>
                                <th>Action</th>
                            </tr>

                        </thead>

                        <tbody>

                            {

                                users.map((u) => (

                                    <tr key={u._id}>

                                        <td>{u.name}</td>

                                        <td>{u.email}</td>

                                        <td>{u.phone}</td>

                                        <td>

                                            <select
                                                className="form-select"
                                                value={u.role}
                                                disabled={u._id === currentUserId}
                                                onChange={(e) => changeRole(u._id, e.target.value)}
                                            >

                                                {

                                                    ROLES.map((r) => (
                                                        <option key={r} value={r}>{r}</option>
                                                    ))

                                                }

                                            </select>

                                        </td>

                                        <td>

                                            <button
                                                className="btn btn-danger btn-sm"
                                                disabled={u._id === currentUserId}
                                                onClick={() => removeUser(u._id)}
                                            >
                                                Delete
                                            </button>

                                        </td>

                                    </tr>

                                ))

                            }

                        </tbody>

                    </table>

                </div>

            </div>

        </div>

    );

}

export default AdminUsers;
