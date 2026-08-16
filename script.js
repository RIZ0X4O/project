const userContainer = document.getElementById("userContainer");
const loading = document.getElementById("loading");
const errorBox = document.getElementById("error");

const API_URL = "https://jsonplaceholder.typicode.com/users";

async function loadUsers() {
    try {
        const response = await fetch(API_URL, {
            method: "GET",
            headers: {
                "Accept": "application/json"
            }
        });

        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }

        const users = await response.json();

        if (!Array.isArray(users)) {
            throw new Error("Unexpected API response.");
        }

        loading.style.display = "none";

        users.forEach(user => {
            const card = document.createElement("article");
            card.className = "card";

            card.innerHTML = `
                <h2>${escapeHTML(user.name)}</h2>
                <p><strong>Username:</strong> ${escapeHTML(user.username)}</p>
                <p><strong>Email:</strong> ${escapeHTML(user.email)}</p>
                <p><strong>Phone:</strong> ${escapeHTML(user.phone)}</p>
                <p><strong>City:</strong> ${escapeHTML(user.address.city)}</p>
                <p><strong>Company:</strong> ${escapeHTML(user.company.name)}</p>
            `;

            userContainer.appendChild(card);
        });
    } catch (error) {
        loading.style.display = "none";
        errorBox.innerHTML =
            "Could not load the API data.<br>" +
            "Please check your internet connection and run this project using Live Server in VS Code. " +
            "Opening the HTML file directly (file://) may cause browser restrictions.";
        console.error("API Error:", error);
    }
}

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    }[char]));
}

loadUsers();
