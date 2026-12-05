
import { useEffect, useState } from "react";
import API from "../../components/api";



function Details() {

    const [studentdata, setStudentdata] = useState([]);

    useEffect(() => {

        const getdata = async () => {

            try {
                const token = localStorage.getItem("token");

const response = await API.get("/api/user/getstudents", {
    headers: {
        Authorization: `Bearer ${token}`
    }
});
                if (response.data.success === true) {
                    setStudentdata(response.data.data);
                }
                else {
                    console.log(response.data.message);
                }
            }
            catch (error) {
                console.log(error);
                console.log(error.response?.data);
            }
        };

        getdata();

    }, []);

    return (
        <div>

            <h1>Student Details</h1>

            <table>
                <thead>
                    <tr>
                        <th>S.no</th>
                        <th>Student ID</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Age</th>
                    </tr>
                </thead>

                <tbody>
                    {studentdata.map((student, index) => (

                        <tr key={student._id}>
                            <td>{index + 1}</td>
                            <td>{student._id}</td>
                            <td>{student.name}</td>
                            <td>{student.email}</td>
                            <td>{student.age}</td>
                        </tr>

                    ))}
                </tbody>

            </table>

        </div>
    );
}

export default Details;
