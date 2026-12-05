
import { useState } from "react";

function CreateEvent() {

    const [eventData, setEventData] = useState({
        eventName: "",
        description: "",
        date: "",
        venue: ""
    });

    const handleChange = (e) => {
        setEventData({
            ...eventData,
            [e.target.id]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log(eventData);
    };

    return (
        <div>
            <h2>Create Event</h2>

            <form onSubmit={handleSubmit}>

                <label>Event Name:</label>
                <input type="text" id="eventName" onChange={handleChange} />
                <br />

                <label>Description:</label>
                <input type="text" id="description" onChange={handleChange} />
                <br />

                <label>Date:</label>
                <input type="date" id="date" onChange={handleChange} />
                <br />

                <label>Venue:</label>
                <input type="text" id="venue" onChange={handleChange} />
                <br />

                <button type="submit">Post Event</button>

            </form>
        </div>
    );
}

export default CreateEvent;
