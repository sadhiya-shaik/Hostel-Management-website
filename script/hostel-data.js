
const HostelData = (() => {

    const STORAGE_KEY = "hostelManagementData";
    const MAX_STUDENTS = 7;

    // INITIAL DATA

    const initialData = {
        blocks: [
            { id: 1, name: "Block A" },
            { id: 2, name: "Block B" }
        ],

        floors: [
            { id: 1, name: "Ground Floor", blockId: 1 },
            { id: 2, name: "First Floor", blockId: 1 },
            { id: 3, name: "Ground Floor", blockId: 2 }
        ],

        rooms: [
            { id: 1, roomNo: "101", blockId: 1, floorId: 1 },
            { id: 2, roomNo: "102", blockId: 1, floorId: 1 },
            { id: 3, roomNo: "201", blockId: 1, floorId: 2 },
            { id: 4, roomNo: "301", blockId: 2, floorId: 3 }
        ],

        students: [
            {
                id: 1,
                studentId: "ST101",
                name: "Rahul Kumar",
                course: "CSE",
                roomId: 1
            },
            {
                id: 2,
                studentId: "ST102",
                name: "Priya Sharma",
                course: "ECE",
                roomId: 1
            }
        ]
    };


    // GET DATA FROM LOCAL STORAGE

    function getData() {

        const savedData = localStorage.getItem(STORAGE_KEY);

        if (!savedData) {
            localStorage.setItem(
                STORAGE_KEY,
                JSON.stringify(initialData)
            );

            return JSON.parse(JSON.stringify(initialData));
        }

        return JSON.parse(savedData);
    }


    // SAVE DATA

    function saveData(data) {
        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(data)
        );

        window.dispatchEvent(
            new Event("hostelDataUpdated")
        );
    }


    // GENERATE UNIQUE ID

    function generateId(items) {

        return items.length
            ? Math.max(...items.map(item => item.id)) + 1
            : 1;

    }


    // GET ALL DATA

    function getAll() {
        return getData();
    }


    // ADD BLOCK

    function addBlock(name) {

        const data = getData();

        if (data.blocks.some(
            b => b.name.toLowerCase() === name.toLowerCase()
        )) {
            throw new Error("Block already exists.");
        }

        data.blocks.push({
            id: generateId(data.blocks),
            name: name.trim()
        });

        saveData(data);
    }


    // DELETE BLOCK

    function deleteBlock(id) {

        const data = getData();

        const hasFloors = data.floors.some(
            f => f.blockId === Number(id)
        );

        if (hasFloors) {
            throw new Error(
                "Delete the floors in this block first."
            );
        }

        data.blocks = data.blocks.filter(
            b => b.id !== Number(id)
        );

        saveData(data);
    }


    // ADD FLOOR

    function addFloor(name, blockId) {

        const data = getData();

        blockId = Number(blockId);

        if (!data.blocks.some(b => b.id === blockId)) {
            throw new Error("Select a valid block.");
        }

        if (data.floors.some(
            f => f.blockId === blockId &&
                 f.name.toLowerCase() === name.toLowerCase()
        )) {
            throw new Error("Floor already exists in this block.");
        }

        data.floors.push({
            id: generateId(data.floors),
            name: name.trim(),
            blockId
        });

        saveData(data);
    }


    // DELETE FLOOR

    function deleteFloor(id) {

        const data = getData();

        const hasRooms = data.rooms.some(
            r => r.floorId === Number(id)
        );

        if (hasRooms) {
            throw new Error(
                "Delete the rooms on this floor first."
            );
        }

        data.floors = data.floors.filter(
            f => f.id !== Number(id)
        );

        saveData(data);
    }


    // ADD ROOM

    function addRoom(roomNo, blockId, floorId) {

        const data = getData();

        blockId = Number(blockId);
        floorId = Number(floorId);

        const floor = data.floors.find(
            f => f.id === floorId &&
                 f.blockId === blockId
        );

        if (!floor) {
            throw new Error("Select a valid floor and block.");
        }

        if (data.rooms.some(
            r => r.blockId === blockId &&
                 r.roomNo.toLowerCase() === roomNo.toLowerCase()
        )) {
            throw new Error("Room number already exists in this block.");
        }

        data.rooms.push({
            id: generateId(data.rooms),
            roomNo: roomNo.trim(),
            blockId,
            floorId
        });

        saveData(data);
    }


    // DELETE ROOM

    function deleteRoom(id) {

        const data = getData();

        const hasStudents = data.students.some(
            s => s.roomId === Number(id)
        );

        if (hasStudents) {
            throw new Error(
                "This room has students. Reassign or remove them first."
            );
        }

        data.rooms = data.rooms.filter(
            r => r.id !== Number(id)
        );

        saveData(data);
    }


    // ADD STUDENT

    function addStudent(studentId, name, course, roomId) {

        const data = getData();

        roomId = Number(roomId);

        const room = data.rooms.find(
            r => r.id === roomId
        );

        if (!room) {
            throw new Error("Select a valid room.");
        }

        if (data.students.some(
            s => s.studentId.toLowerCase() ===
                 studentId.toLowerCase()
        )) {
            throw new Error("Student ID already exists.");
        }

        const occupied = data.students.filter(
            s => s.roomId === roomId
        ).length;

        if (occupied >= MAX_STUDENTS) {
            throw new Error("Room is full. Maximum 7 students allowed.");
        }

        data.students.push({
            id: generateId(data.students),
            studentId: studentId.trim(),
            name: name.trim(),
            course: course.trim(),
            roomId
        });

        saveData(data);
    }


    // DELETE STUDENT

    function deleteStudent(id) {

        const data = getData();

        data.students = data.students.filter(
            s => s.id !== Number(id)
        );

        saveData(data);
    }


    // GET ROOM OCCUPANCY

    function getRoomDetails() {

        const data = getData();

        return data.rooms.map(room => {

            const occupied = data.students.filter(
                s => s.roomId === room.id
            ).length;

            const block = data.blocks.find(
                b => b.id === room.blockId
            );

            const floor = data.floors.find(
                f => f.id === room.floorId
            );

            return {
                ...room,
                blockName: block?.name || "Unknown",
                floorName: floor?.name || "Unknown",
                occupied,
                emptySlots: MAX_STUDENTS - occupied,
                capacity: MAX_STUDENTS
            };

        });

    }


    // PUBLIC FUNCTIONS

    return {
        getAll,
        addBlock,
        deleteBlock,
        addFloor,
        deleteFloor,
        addRoom,
        deleteRoom,
        addStudent,
        deleteStudent,
        getRoomDetails,
        MAX_STUDENTS
    };

})();
