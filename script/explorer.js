
document.addEventListener("DOMContentLoaded", function () {

    const itemsContainer = document.getElementById("items-container");
    const sectionTitle = document.getElementById("section-title");
    const sectionDescription = document.getElementById("section-description");
    const detailsSection = document.getElementById("details-section");
    const breadcrumb = document.getElementById("breadcrumb");

    document.getElementById("year").textContent =
        new Date().getFullYear();


    // GET DATABASE
    function getData() {
        return HostelData.getAll();
    }


    let selectedBlockId = null;
    let selectedFloorId = null;
    let selectedRoomId = null;


    // FIND SELECTED RECORDS
    function getSelectedRecords() {

        const data = getData();

        const block = data.blocks.find(
            b => b.id === selectedBlockId
        );

        const floor = data.floors.find(
            f => f.id === selectedFloorId
        );

        const room = data.rooms.find(
            r => r.id === selectedRoomId
        );

        return { data, block, floor, room };
    }


    // SAFE TEXT DISPLAY
    function escapeHTML(value) {

        return String(value ?? "").replace(/[&<>"']/g, char => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        })[char]);

    }


    // DISPLAY EMPTY MESSAGE
    function showEmpty(messageText) {

        itemsContainer.innerHTML = `
            <div class="no-data">
                ${escapeHTML(messageText)}
            </div>
        `;

    }


    // DISPLAY DETAILS
    function showDetails(title, rows) {

        detailsSection.innerHTML = `
            <h2>${escapeHTML(title)}</h2>

            ${rows.map(row => `
                <div class="detail-row">
                    <span>${escapeHTML(row.label)}</span>
                    <span>${escapeHTML(row.value)}</span>
                </div>
            `).join("")}
        `;

    }


    // BREADCRUMB NAVIGATION
    function updateBreadcrumb(level) {

        const { block, floor } = getSelectedRecords();

        let html = `
            <button id="home-crumb">Blocks</button>
        `;

        if (level >= 2 && block) {

            html += `
                <span>›</span>
                <button id="block-crumb">
                    ${escapeHTML(block.name)}
                </button>
            `;

        }

        if (level >= 3 && floor) {

            html += `
                <span>›</span>
                <button id="floor-crumb">
                    ${escapeHTML(floor.name)}
                </button>
            `;

        }

        breadcrumb.innerHTML = html;

        document.getElementById("home-crumb").onclick =
            showBlocks;

        const blockCrumb = document.getElementById("block-crumb");

        if (blockCrumb) {
            blockCrumb.onclick = showFloors;
        }

        const floorCrumb = document.getElementById("floor-crumb");

        if (floorCrumb) {
            floorCrumb.onclick = showRooms;
        }

    }


    // DISPLAY BLOCKS
    function showBlocks() {

        const data = getData();

        selectedBlockId = null;
        selectedFloorId = null;
        selectedRoomId = null;

        sectionTitle.textContent = "Available Blocks";

        sectionDescription.textContent =
            "Select a block to explore its floors.";

        updateBreadcrumb(1);

        if (data.blocks.length === 0) {

            showEmpty("No blocks available. Please add blocks first.");

            detailsSection.innerHTML = `
                <div class="empty-details">
                    <div class="empty-icon">🏢</div>
                    <h3>No Blocks Found</h3>
                    <p>Add hostel blocks to start exploring.</p>
                </div>
            `;

            return;
        }

        itemsContainer.innerHTML = "";

        data.blocks.forEach(block => {

            const floorCount = data.floors.filter(
                f => f.blockId === block.id
            ).length;

            itemsContainer.innerHTML += `
                <div class="item-card"
                     data-id="${block.id}">

                    <div class="item-icon">🏢</div>

                    <h3>${escapeHTML(block.name)}</h3>

                    <p>${floorCount} Floors</p>

                    <span class="view-link">
                        Explore Block →
                    </span>

                </div>
            `;

        });

        document.querySelectorAll(".item-card").forEach(card => {

            card.addEventListener("click", function () {

                selectedBlockId = Number(this.dataset.id);

                showFloors();

            });

        });

        detailsSection.innerHTML = `
            <div class="empty-details">
                <div class="empty-icon">🏢</div>
                <h3>Select a Block</h3>
                <p>Select a block to view its floors.</p>
            </div>
        `;

    }


    // DISPLAY FLOORS
    function showFloors() {

        const { data, block } = getSelectedRecords();

        if (!block) {
            showBlocks();
            return;
        }

        selectedFloorId = null;
        selectedRoomId = null;

        const floors = data.floors.filter(
            f => f.blockId === block.id
        );

        sectionTitle.textContent = block.name + " - Floors";

        sectionDescription.textContent =
            "Select a floor to view its rooms.";

        updateBreadcrumb(2);

        itemsContainer.innerHTML = "";

        if (floors.length === 0) {

            showEmpty("No floors available in this block.");

        } else {

            floors.forEach(floor => {

                const roomCount = data.rooms.filter(
                    r => r.floorId === floor.id
                ).length;

                itemsContainer.innerHTML += `
                    <div class="item-card"
                         data-id="${floor.id}">

                        <div class="item-icon">🏬</div>

                        <h3>${escapeHTML(floor.name)}</h3>

                        <p>${roomCount} Rooms</p>

                        <span class="view-link">
                            View Rooms →
                        </span>

                    </div>
                `;

            });

            document.querySelectorAll(".item-card").forEach(card => {

                card.addEventListener("click", function () {

                    selectedFloorId = Number(this.dataset.id);

                    showRooms();

                });

            });

        }

        showDetails(block.name, [
            {
                label: "Total Floors",
                value: floors.length
            },
            {
                label: "Total Rooms",
                value: data.rooms.filter(
                    r => r.blockId === block.id
                ).length
            }
        ]);

    }


    // DISPLAY ROOMS
    function showRooms() {

        const { data, block, floor } = getSelectedRecords();

        if (!block || !floor) {
            showBlocks();
            return;
        }

        selectedRoomId = null;

        const rooms = data.rooms.filter(
            r => r.floorId === floor.id &&
                 r.blockId === block.id
        );

        sectionTitle.textContent = floor.name + " - Rooms";

        sectionDescription.textContent =
            "Select a room to view its students.";

        updateBreadcrumb(3);

        itemsContainer.innerHTML = "";

        if (rooms.length === 0) {

            showEmpty("No rooms available on this floor.");

        } else {

            rooms.forEach(room => {

                const students = data.students.filter(
                    s => s.roomId === room.id
                );

                const occupied = students.length;
                const available = HostelData.MAX_STUDENTS - occupied;

                itemsContainer.innerHTML += `
                    <div class="item-card"
                         data-id="${room.id}">

                        <div class="item-icon">🚪</div>

                        <h3>Room ${escapeHTML(room.roomNo)}</h3>

                        <p>${occupied} / ${HostelData.MAX_STUDENTS} Students</p>

                        <p>${available} Seats Available</p>

                        <span class="view-link">
                            View Students →
                        </span>

                    </div>
                `;

            });

            document.querySelectorAll(".item-card").forEach(card => {

                card.addEventListener("click", function () {

                    selectedRoomId = Number(this.dataset.id);

                    showStudents();

                });

            });

        }

        const totalStudents = rooms.reduce((total, room) => {

            return total + data.students.filter(
                s => s.roomId === room.id
            ).length;

        }, 0);

        showDetails(floor.name, [
            {
                label: "Block",
                value: block.name
            },
            {
                label: "Total Rooms",
                value: rooms.length
            },
            {
                label: "Total Students",
                value: totalStudents
            }
        ]);

    }


    // DISPLAY STUDENTS
    function showStudents() {

        const { data, block, floor, room } = getSelectedRecords();

        if (!block || !floor || !room) {
            showBlocks();
            return;
        }

        const students = data.students.filter(
            s => s.roomId === room.id
        );

        const capacity = HostelData.MAX_STUDENTS;

        const available = capacity - students.length;

        sectionTitle.textContent =
            "Room " + room.roomNo + " - Students";

        sectionDescription.textContent =
            "Student details and room availability.";

        updateBreadcrumb(3);

        showDetails("Room " + room.roomNo, [
            {
                label: "Block",
                value: block.name
            },
            {
                label: "Floor",
                value: floor.name
            },
            {
                label: "Capacity",
                value: capacity
            },
            {
                label: "Occupied",
                value: students.length
            },
            {
                label: "Available",
                value: available
            }
        ]);

        if (students.length === 0) {

            showEmpty("No students allocated to this room.");

            return;
        }

        itemsContainer.innerHTML = "";

        students.forEach(student => {

            itemsContainer.innerHTML += `
                <div class="student-card">

                    <h3>👤 ${escapeHTML(student.name)}</h3>

                    <p>
                        <strong>Student ID:</strong>
                        ${escapeHTML(student.studentId)}
                    </p>

                    <p>
                        <strong>Course:</strong>
                        ${escapeHTML(student.course)}
                    </p>

                </div>
            `;

        });

    }


    // INITIALIZE
    showBlocks();


    // UPDATE WHEN DATA CHANGES IN ANOTHER TAB
    window.addEventListener("storage", function(event) {

        if (
            event.key === "hostelManagementData" ||
            event.key === null
        ) {
            refreshExplorer();
        }

    });


    // UPDATE WHEN DATA CHANGES IN THE SAME TAB
    window.addEventListener("hostelDataUpdated", refreshExplorer);


    function refreshExplorer() {

        const data = getData();

        const blockExists = data.blocks.some(
            b => b.id === selectedBlockId
        );

        if (selectedBlockId !== null && !blockExists) {
            showBlocks();
            return;
        }

        const floorExists = data.floors.some(
            f => f.id === selectedFloorId &&
                 f.blockId === selectedBlockId
        );

        if (selectedFloorId !== null && !floorExists) {
            showFloors();
            return;
        }

        const roomExists = data.rooms.some(
            r => r.id === selectedRoomId &&
                 r.floorId === selectedFloorId
        );

        if (selectedRoomId !== null && !roomExists) {
            showRooms();
            return;
        }

        if (selectedRoomId !== null) {
            showStudents();
        }

        else if (selectedFloorId !== null) {
            showRooms();
        }

        else if (selectedBlockId !== null) {
            showFloors();
        }

        else {
            showBlocks();
        }

    }

});
