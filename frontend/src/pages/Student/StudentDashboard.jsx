import { useEffect, useState } from "react";
import API from "../../components/api";


function StudentDashboard() {

    const [userdata, setUserdata] = useState({});

    useEffect(() => {
        const getdata = async () => {
            try {
                const token = localStorage.getItem("token");

                const response = await API.get("/api/user/getstudentbyId", {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });

                if (response.data.success === true) {
                    setUserdata(response.data.data);
                }
            }
            catch (error) {
                console.log(error.response?.data);
            }
        };

        getdata();
    }, []);

    return (
        <div>
            <h2>Student Details</h2>

            <p>Name: {userdata.name}</p>
            <p>Email: {userdata.email}</p>
            <p>Age: {userdata.age}</p>
            <p>Role: {userdata.role}</p>
        </div>
    );
}

export default StudentDashboard;
