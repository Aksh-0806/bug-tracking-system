
let bugs = JSON.parse(localStorage.getItem("bugs") || "[]");

let editIndex = -1;

function saveData() {
    localStorage.setItem("bugs", JSON.stringify(bugs));
}

function addBug() {

    let title = document.getElementById("title").value.trim();
    let description = document.getElementById("description").value.trim();

    if (title === "" || description === "") {
        alert("Please enter bug title and description!");
        return;
    }

    let bug = {
        title: title,
        description: description,
        severity: document.getElementById("severity").value,
        priority: document.getElementById("priority").value,
        status: document.getElementById("status").value,
        notes: document.getElementById("notes").value.trim()
    };

    if (editIndex === -1) {
        bugs.push(bug);
        alert("Bug added successfully!");
    } else {
        bugs[editIndex] = bug;
        editIndex = -1;
        document.getElementById("saveBtn").innerText = "Add Bug";
        alert("Bug updated successfully!");
    }

    saveData();
    clearForm();
    displayBugs();
}

function displayBugs() {

    let list = document.getElementById("bugList");
    let search = document.getElementById("search").value.toLowerCase();
    let filter = document.getElementById("filter").value;

    list.innerHTML = "";

    bugs.forEach((bug, index) => {

        if (
            !bug.title.toLowerCase().includes(search) ||
            (filter !== "All" && bug.status !== filter)
        ) {
            return;
        }

        list.innerHTML += `
            <div class="bug">
                <h3>${escapeHTML(bug.title)}</h3>
                <p>${escapeHTML(bug.description)}</p>
                <p><b>Severity:</b> ${escapeHTML(bug.severity)}</p>
                <p><b>Priority:</b> ${escapeHTML(bug.priority)}</p>
                <p><b>Status:</b> ${escapeHTML(bug.status)}</p>
                <p><b>Resolution Notes:</b> ${escapeHTML(bug.notes || "Not added")}</p>

                <div class="actions">
                    <button onclick="editBug(${index})">Edit</button>
                    <button class="delete" onclick="deleteBug(${index})">Delete</button>
                </div>
            </div>
        `;
    });
}

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

function editBug(index) {

    let bug = bugs[index];

    document.getElementById("title").value = bug.title;
    document.getElementById("description").value = bug.description;
    document.getElementById("severity").value = bug.severity;
    document.getElementById("priority").value = bug.priority;
    document.getElementById("status").value = bug.status;
    document.getElementById("notes").value = bug.notes;

    editIndex = index;

    document.getElementById("saveBtn").innerText = "Update Bug";

    window.scrollTo(0, 0);
}

function deleteBug(index) {

    if (confirm("Are you sure you want to delete this bug?")) {
        bugs.splice(index, 1);
        saveData();
        displayBugs();
    }
}

function clearForm() {

    document.getElementById("title").value = "";
    document.getElementById("description").value = "";
    document.getElementById("severity").value = "Low";
    document.getElementById("priority").value = "Low";
    document.getElementById("status").value = "Open";
    document.getElementById("notes").value = "";
}

displayBugs();
