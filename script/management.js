
const page = document.querySelector(".management").dataset.page;

const formContainer = document.getElementById("management-form");
const tableContainer = document.getElementById("management-table");
const message = document.getElementById("message");


// CREATE ELEMENT HELPER

function createElement(tag, text, className) {

    const element = document.createElement(tag);

    if (text !== undefined) {
        element.textContent = text;
    }

    if (className) {
        element.className = className;
    }

    return element;
}


// CREATE INPUT FIELD

function createInput(id, labelText, placeholder) {

    const group = createElement("div", undefined, "form-group");

    const label = createElement("label", labelText);
    label.htmlFor = id;

    const input = createElement("input");
    input.id = id;
    input.type = "text";
    input.placeholder = placeholder;
    input.required = true;

    group.append(label, input);

    return group;
}


// CREATE SELECT FIELD

function createSelect(id, labelText, options) {

    const group = createElement("div", undefined, "form-group");

    const label = createElement("label", labelText);
    label.htmlFor = id;

    const select = createElement("select");
    select.id = id;
    select.required = true;

    const defaultOption = createElement(
        "option",
        "Select " + labelText
    );

    defaultOption.value = "";
    defaultOption.disabled = true;
    defaultOption.selected = true;

    select.appendChild(defaultOption);

    options.forEach(option => {

        const item = createElement("option", option.label);

        item.value = option.value;

        select.appendChild(item);

    });

    group.append(label, select);

    return group;
}


// DISPLAY MESSAGE

function showMessage(text, type) {

    message.textContent = text;
    message.className =
        type === "success" ? "success-message" : "error-message";

}


// BUILD FORM

function buildForm() {

    const data = HostelData.getAll();

    const form = createElement("form");
    form.id = "add-form";

    // BLOCK FORM

    if (page === "blocks") {

        form.appendChild(
            createInput("name", "Block Name", "Enter block name")
        );

    }


    // FLOOR FORM

    else if (page === "floors") {

        const blockOptions = data.blocks.map(block => ({
            value: block.id,
            label: block.name
        }));

        form.append(
            createInput("name", "Floor Name", "Enter floor name"),
            createSelect("blockId", "Block", blockOptions)
        );

    }


    // ROOM FORM

    else if (page === "rooms") {

        const blockOptions = data.blocks.map(block => ({
            value: block.id,
            label: block.name
        }));

        const blockGroup = createSelect(
            "blockId",
            "Block",
            blockOptions
        );

        const floorGroup = createSelect("floorId", "Floor", []);

        const blockSelect = blockGroup.querySelector("select");
        const floorSelect = floorGroup.querySelector("select");

        blockSelect.addEventListener("change", function () {

            const selectedBlock = Number(this.value);

            const floors = data.floors
                .filter(floor => floor.blockId === selectedBlock);

            floorSelect.replaceChildren();

            const defaultOption = createElement(
                "option",
                "Select Floor"
            );

            defaultOption.value = "";
            defaultOption.disabled = true;
            defaultOption.selected = true;

            floorSelect.appendChild(defaultOption);

            floors.forEach(floor => {

                const option = createElement("option", floor.name);

                option.value = floor.id;

                floorSelect.appendChild(option);

            });

        });

        form.append(
            createInput(
                "roomNo",
                "Room Number",
                "Enter room number"
            ),
            blockGroup,
            floorGroup
        );

    }


    // STUDENT FORM

    else if (page === "students") {

        const availableRooms = HostelData.getRoomDetails()
            .filter(room => room.emptySlots > 0)
            .map(room => ({
                value: room.id,
                label:
                    `${room.roomNo} - ${room.blockName} - ` +
                    `${room.floorName} (${room.emptySlots} seats available)`
            }));

        form.append(
            createInput(
                "studentId",
                "Student ID",
                "Enter student ID"
            ),
            createInput(
                "name",
                "Student Name",
                "Enter student name"
            ),
            createInput(
                "course",
                "Course",
                "Enter course"
            ),
            createSelect("roomId", "Room", availableRooms)
        );

        if (availableRooms.length === 0) {

            const note = createElement(
                "p",
                "No rooms are available. Please add a room or check room capacity.",
                "empty-note"
            );

            form.appendChild(note);

        }

    }


    // ADD BUTTON

    const submitButton = createElement(
        "button",
        "Add " + page.slice(0, -1),
        "add-button"
    );

    submitButton.type = "submit";

    if (
        page === "students" &&
        HostelData.getRoomDetails().every(room => room.emptySlots <= 0)
    ) {
        submitButton.disabled = true;
    }

    form.appendChild(submitButton);

    formContainer.replaceChildren(form);


    // FORM SUBMISSION

    form.addEventListener("submit", function (event) {

        event.preventDefault();

        try {

            if (page === "blocks") {

                HostelData.addBlock(
                    document.getElementById("name").value
                );

            }

            else if (page === "floors") {

                HostelData.addFloor(
                    document.getElementById("name").value,
                    document.getElementById("blockId").value
                );

            }

            else if (page === "rooms") {

                HostelData.addRoom(
                    document.getElementById("roomNo").value,
                    document.getElementById("blockId").value,
                    document.getElementById("floorId").value
                );

            }

            else if (page === "students") {

                HostelData.addStudent(
                    document.getElementById("studentId").value,
                    document.getElementById("name").value,
                    document.getElementById("course").value,
                    document.getElementById("roomId").value
                );

            }

            showMessage("Record added successfully!", "success");

            refreshPage();

        }

        catch (error) {

            showMessage(error.message, "error");

        }

    });

}


// CREATE TABLE

function buildTable() {

    const data = HostelData.getAll();

    const table = createElement("table", undefined, "data-table");

    const thead = document.createElement("thead");
    const tbody = document.createElement("tbody");

    let headers = [];
    let records = [];

    // BLOCK TABLE

    if (page === "blocks") {

        headers = ["Block ID", "Block Name", "Total Floors", "Action"];

        records = data.blocks.map(block => {

            const floorCount = data.floors.filter(
                floor => floor.blockId === block.id
            ).length;

            return [
                block.id,
                block.name,
                floorCount,
                block.id
            ];

        });

    }


    // FLOOR TABLE

    else if (page === "floors") {

        headers = ["Floor ID", "Floor Name", "Block", "Total Rooms", "Action"];

        records = data.floors.map(floor => {

            const block = data.blocks.find(
                b => b.id === floor.blockId
            );

            const roomCount = data.rooms.filter(
                room => room.floorId === floor.id
            ).length;

            return [
                floor.id,
                floor.name,
                block ? block.name : "Unknown",
                roomCount,
                floor.id
            ];

        });

    }


    // ROOM TABLE

    else if (page === "rooms") {

        headers = [
            "Room ID",
            "Room Number",
            "Block",
            "Floor",
            "Occupied",
            "Available Seats",
            "Action"
        ];

        records = HostelData.getRoomDetails().map(room => [

            room.id,
            room.roomNo,
            room.blockName,
            room.floorName,
            `${room.occupied} / ${room.capacity}`,
            room.emptySlots,
            room.id

        ]);

    }


    // STUDENT TABLE

    else if (page === "students") {

        headers = [
            "Student ID",
            "Name",
            "Course",
            "Room Number",
            "Block",
            "Floor",
            "Action"
        ];

        records = data.students.map(student => {

            const room = data.rooms.find(
                r => r.id === student.roomId
            );

            const block = room
                ? data.blocks.find(b => b.id === room.blockId)
                : null;

            const floor = room
                ? data.floors.find(f => f.id === room.floorId)
                : null;

            return [
                student.studentId,
                student.name,
                student.course,
                room ? room.roomNo : "Unknown",
                block ? block.name : "Unknown",
                floor ? floor.name : "Unknown",
                student.id
            ];

        });

    }


    // TABLE HEADER

    const headerRow = document.createElement("tr");

    headers.forEach(header => {

        headerRow.appendChild(
            createElement("th", header)
        );

    });

    thead.appendChild(headerRow);


    // EMPTY TABLE MESSAGE

    if (records.length === 0) {

        tableContainer.innerHTML = "";

        const emptyMessage = createElement(
            "p",
            "No records found. Add a new record using the form above.",
            "empty-note"
        );

        tableContainer.appendChild(emptyMessage);

        return;

    }


    // TABLE ROWS

    records.forEach(record => {

        const row = document.createElement("tr");

        record.forEach((value, index) => {

            const cell = document.createElement("td");

            // LAST COLUMN: DELETE BUTTON

            if (index === record.length - 1) {

                const deleteButton = createElement(
                    "button",
                    "Delete",
                    "delete-button"
                );

                deleteButton.type = "button";

                deleteButton.addEventListener("click", function () {

                    const confirmDelete = confirm(
                        "Are you sure you want to delete this record?"
                    );

                    if (!confirmDelete) {
                        return;
                    }

                    try {

                        switch (page) {

                            case "blocks":
                                HostelData.deleteBlock(value);
                                break;

                            case "floors":
                                HostelData.deleteFloor(value);
                                break;

                            case "rooms":
                                HostelData.deleteRoom(value);
                                break;

                            case "students":
                                HostelData.deleteStudent(value);
                                break;

                        }

                        showMessage(
                            "Record deleted successfully!",
                            "success"
                        );

                        refreshPage();

                    }

                    catch (error) {

                        showMessage(error.message, "error");

                    }

                });

                cell.appendChild(deleteButton);

            }

            else {

                cell.textContent = value;

            }

            row.appendChild(cell);

        });

        tbody.appendChild(row);

    });


    table.append(thead, tbody);

    tableContainer.replaceChildren(table);

}


// REFRESH PAGE

function refreshPage() {

    buildForm();
    buildTable();

}


// INITIALIZE PAGE

refreshPage();


// REFRESH WHEN DATA CHANGES

window.addEventListener("storage", function (event) {

    if (
        event.key === "hostelManagementData" ||
        event.key === null
    ) {
        refreshPage();
    }

});

window.addEventListener("hostelDataUpdated", refreshPage);
