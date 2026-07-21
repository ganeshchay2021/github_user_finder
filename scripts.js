const searchInput = document.getElementById("search-user");
const searchBtn = document.getElementById("search-btn");
const loadingIndicator = document.getElementById("loading");
const profileContainer = document.getElementById("profile-container");
const frofilePic = document.getElementById("avatar");
const name = document.getElementById("name");
const userName = document.getElementById("username");
const userBio = document.getElementById("bio");
const userLocation = document.getElementById("location");
const userDate = document.getElementById("date");
const viewProfileBtn = document.getElementById("view-profile-btn");
const followers = document.getElementById("followers");
const following = document.getElementById("following");
const repo = document.getElementById("repositories");
const companyEl = document.getElementById("company");
const blogEL = document.getElementById("blog");
const twitterEl = document.getElementById("twitter");
const companyContainer = document.getElementById("company-container");
const blogContainer = document.getElementById("blog-container");
const twitterContainer = document.getElementById("twitter-container");
const repoContainer = document.getElementById("repo-container");
const repoError = document.getElementById("repo-error");

const errorContainer = document.querySelector("#error-container");

searchBtn.addEventListener("click", searchUser);

searchInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") searchUser();
});

async function searchUser() {
    const inputText = searchInput.value.trim();

    if (!inputText) {
        alert("Please enter username");
        return;
    }

    try {
        searchInput.value = "";
        loadingIndicator.classList.remove("hidden");
        loadingIndicator.textContent = "Loading...!";
        errorContainer.classList.add("hidden");
        profileContainer.classList.add("hidden");

        const response = await fetch(`https://api.github.com/users/${inputText}`);

        if (!response.ok) {
            loadingIndicator.classList.add("hidden");
            errorContainer.classList.remove("hidden");
            errorContainer.textContent = "User not Found. Please try again";
        } else {
            loadingIndicator.classList.add("hidden");
            const userData = await response.json();
            displayData(userData);
            fetctRepositories(userData.repos_url);
        }
    } catch (error) {
        showError();
    }
}

function showError() {
    loadingIndicator.classList.add("hidden");
    profileContainer.classList.add("hidden");
    errorContainer.classList.remove("hidden");
    errorContainer.textContent = "Something went wrong. Try again..!";
}

function formatDate(dateString) {
    return new Date(dateString).toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
    });
}

function displayData(user) {
    frofilePic.src = user.avatar_url;
    name.textContent = user.name || user.login;
    userName.textContent = `@${user.login}`;
    userBio.textContent = user.bio || "No Bio Available";
    userLocation.textContent = user.location || "Not Specified";
    //    formatdate
    userDate.textContent = formatDate(user.created_at);
    viewProfileBtn.href = user.html_url;

    followers.textContent = user.followers;
    following.textContent = user.following;
    repo.textContent = user.public_repos;
    companyEl.textContent = user.company || "Not Specified";


    if (user.blog) {
        blogEL.textContent = user.blog;
        blogEL.href = user.blog.startsWith("http") ? user.blog : `https://${user.blog}`;

    } else {
        blogEL.textContent = "No website";
        blogEL.href = "#";

    }

    if (user.twitter_username) {
        twitterEl.textContent = user.twitter_username;
        twitterEl.href = `https://twitter.com${user.twitter_username}`;

    } else {
        twitterEl.textContent = "No Specified";
        twitterEl.href = "#";

    }

    profileContainer.classList.remove("hidden");

}

async function fetctRepositories(repoUrl) {
    repoContainer.innerHTML = "";

    try {
        const response = await fetch(`${repoUrl}?&per_page=6`);
        const data = await response.json();
        displayRepo(data);
    } catch (e) {
        repoError.classList.remove("hidden");
        repoError.textContent = "Failed to fetch repositories";
    }
}

function displayRepo(data) {
    repoContainer.innerHTML = "";

    data.forEach((repo) => {
        const date = formatDate(repo.updated_at);
        repoContainer.innerHTML += `
            <div class="repo">
                <div>
                    <div class="repo-header">
                        <i class="fas fa-code-branch"></i>
                        <a href="${repo.html_url}" class="repo-name" target="_blank">${repo.name}</a>
                    </div>
                    <p class="repo-description">${repo.description ? repo.description : "Not Specified"}</p>
                </div>
                <div class="repo-info">
                    <div class="info">
                        <i class="fas fa-circle"></i>
                        <span class="language">${repo.language || "N/A"}</span>
                    </div>
                    <div class="info">
                        <i class="fa-solid fa-star"></i>
                        <span class="stars">${repo.stargazers_count}</span>
                    </div>
                    <div class="info">
                        <i class="fas fa-code-branch"></i>
                        <span class="forks">${repo.forks_count}</span>
                    </div>
                    <div class="info">
                        <i class="fa-solid fa-rotate-left"></i>
                        <span class="date">${date}</span>
                    </div>
                </div>
            </div>
        `;
    });
}






