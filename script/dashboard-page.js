
function updateDashboard() {

    const data = HostelData.getAll();
    const rooms = HostelData.getRoomDetails();

    const totalStudents = data.students.length;

    const totalCapacity =
        rooms.length * HostelData.MAX_STUDENTS;

    const occupiedSlots = totalStudents;

    const availableSlots =
        totalCapacity - occupiedSlots;

    const percentage = totalCapacity === 0
        ? 0
        : (occupiedSlots / totalCapacity) * 100;

    // SUMMARY CARDS

    document.getElementById("total-blocks").textContent =
        data.blocks.length;

    document.getElementById("total-floors").textContent =
        data.floors.length;

    document.getElementById("total-rooms").textContent =
        data.rooms.length;

    document.getElementById("total-students").textContent =
        totalStudents;

    // ROOM OCCUPANCY

    document.getElementById("total-capacity").textContent =
        totalCapacity;

    document.getElementById("occupied-slots").textContent =
        occupiedSlots;

    document.getElementById("available-slots").textContent =
        availableSlots;

    // PROGRESS BAR

    document.getElementById("occupancy-percentage").textContent =
        percentage.toFixed(1) + "%";

    document.getElementById("progress-fill").style.width =
        percentage + "%";

    // ROOM TABLE

    const roomTable = document.getElementById("room-table");

    roomTable.replaceChildren();

    rooms.forEach(room => {

        const tr = document.createElement("tr");

        const values = [
            room.roomNo,
            room.blockName,
            `${room.occupied}/7`,
            room.emptySlots
        ];

        values.forEach(value => {
            const td = document.createElement("td");
            td.textContent = value;
            tr.appendChild(td);
        });

        const statusCell = document.createElement("td");

        const status = document.createElement("span");

        status.className = room.emptySlots === 0
            ? "status full"
            : "status available";

        status.textContent = room.emptySlots === 0
            ? "Full"
            : "Available";

        statusCell.appendChild(status);
        tr.appendChild(statusCell);

        roomTable.appendChild(tr);

    });

    // RECENT STUDENT TABLE

    const studentTable =
        document.getElementById("student-table");

    studentTable.replaceChildren();

    data.students.slice(-5).reverse().forEach(student => {

        const room = data.rooms.find(
            r => r.id === student.roomId
        );

        const tr = document.createElement("tr");

        [
            student.studentId,
            student.name,
            student.course,
            room ? room.roomNo : "Unassigned"
        ].forEach(value => {

            const td = document.createElement("td");
            td.textContent = value;
            tr.appendChild(td);

        });

        studentTable.appendChild(tr);

    });

}

// CURRENT DATE

document.getElementById("current-date").textContent =
    new Date().toLocaleDateString("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric"
    });

// FOOTER YEAR

document.getElementById("year").textContent =
    new Date().getFullYear();

// INITIAL DASHBOARD UPDATE

updateDashboard();

// AUTOMATIC UPDATE WHEN DATA CHANGES

window.addEventListener("hostelDataUpdated", updateDashboard);

window.addEventListener("storage", updateDashboard);