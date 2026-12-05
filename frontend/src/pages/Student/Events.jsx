function Events() {

    const handleApply = (eventName) => {
        console.log("Applied Event:", eventName);
    };

    return (
        <div>
            <h2>Available Events</h2>

            <h3>Web Development Workshop</h3>
            <p>Date: 20-12-2026</p>
            <p>Venue: Seminar Hall</p>
            <button onClick={() => handleApply("Web Development Workshop")}>
                Apply
            </button>

            <hr />

            <h3>Hackathon</h3>
            <p>Date: 25-12-2026</p>
            <p>Venue: Computer Lab</p>
            <button onClick={() => handleApply("Hackathon")}>
                Apply
            </button>

            <hr />

            <h3>Cultural Fest</h3>
            <p>Date: 30-12-2026</p>
            <p>Venue: College Auditorium</p>
            <button onClick={() => handleApply("Cultural Fest")}>
                Apply
            </button>

        </div>
    );
}

export default Events;
