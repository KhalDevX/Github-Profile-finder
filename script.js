const form = document.getElementById("search-form");
const usernameInput = document.getElementById("username");
const message = document.getElementById("message");
const profile = document.getElementById("profile");

form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const username = usernameInput.value.trim();

    // Prevent empty submissions
    if (!username) {
        message.textContent = "Please enter a username.";
        profile.innerHTML = "";
        return;
    }

    // Show loading message
    message.textContent = "Loading...";
    profile.innerHTML = "";

    try {
        // Fetch GitHub user data
        const response = await fetch(
            `https://api.github.com/users/${encodeURIComponent(username)}`
        );

        // Handle invalid usernames
        if (!response.ok) {
            if (response.status === 404) {
                throw new Error("GitHub user not found.");
            }

            throw new Error("Something went wrong. Try again.");
        }

        // Convert response to JSON
        const user = await response.json();

        // Clear loading message
        message.textContent = "";

        // Display profile
        profile.innerHTML = `
            <div class="profile-card">

                <img
                    src="${user.avatar_url}"
                    alt="${user.login}'s profile picture"
                    class="avatar"
                >

                <h2>${user.login}</h2>

                <p class="bio">
                    ${user.bio || "No bio available."}
                </p>

                <div class="stats">

                    <div class="stat">
                        <h3>${user.followers}</h3>
                        <p>Followers</p>
                    </div>

                    <div class="stat">
                        <h3>${user.following}</h3>
                        <p>Following</p>
                    </div>

                    <div class="stat">
                        <h3>${user.public_repos}</h3>
                        <p>Repositories</p>
                    </div>

                </div>

            </div>
        `;

    } catch (error) {
        message.textContent = error.message;
    }
});