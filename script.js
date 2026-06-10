/* ================= SEARCH USER ================= */

async function searchUser() {
    let username = document.getElementById("username").value;

    if (!username) return;

    // ---------------- LOADING UI ----------------
    document.getElementById("profile").innerHTML = "Loading...";
    document.getElementById("repos").innerHTML = "Loading repos...";
    document.getElementById("prs").innerHTML = "Loading PRs...";
    document.getElementById("issues").innerHTML = "Loading issues...";
    document.getElementById("heatmap").innerHTML = "";

    // ---------------- FETCH DATA ----------------
    let [userRes, repoRes, prRes, issueRes] = await Promise.all([
        fetch(`/user/${username}`),
        fetch(`/repos/${username}`),
        fetch(`/prs/${username}`),
        fetch(`/issues/${username}`)
    ]);

    let user = await userRes.json();
    let repos = await repoRes.json();
    let prs = await prRes.json();
    let issues = await issueRes.json();

    // ---------------- RENDER UI ----------------
    renderProfile(user, username);
    renderRepos(repos);
    renderPRs(prs);
    renderIssues(issues);

    renderLanguageChart(repos);
    renderActivityChart(prs, issues);

    // ---------------- SCORE FIRST ----------------
    await renderScore(username);

    // ---------------- THEN LEADERBOARD ----------------
    await loadLeaderboard();

    // ---------------- REAL HEATMAP ----------------
    await renderHeatmap(username);
}


/* ================= PROFILE ================= */

function renderProfile(user, username) {
    document.getElementById("profile").innerHTML = `
        <h2>Profile</h2>
        <img src="${user.avatar}" width="90">
        <h3>${user.name || username}</h3>
        <p>📦 Repos: ${user.repos}</p>
        <p>👥 Followers: ${user.followers}</p>
        <p>➡️ Following: ${user.following}</p>
    `;
}


/* ================= REPOS ================= */

function renderRepos(repos) {
    let html = "<h2>Repositories</h2>";

    repos.forEach(repo => {
        html += `
            <div class="repo">
                <b>${repo.name}</b><br>
                ⭐ ${repo.stars} | 🧑‍💻 ${repo.language || "Unknown"}<br>
                <a href="${repo.url}" target="_blank">View Repo</a>
            </div>
        `;
    });

    document.getElementById("repos").innerHTML = html;
}


/* ================= PRs ================= */

function renderPRs(prs) {
    let html = "<h2>Pull Requests</h2>";

    prs.forEach(pr => {
        html += `
            <div class="repo">
                <b>${pr.title}</b><br>
                📦 ${pr.repo}<br>
                🔖 ${pr.state}<br>
                <a href="${pr.url}" target="_blank">View PR</a>
            </div>
        `;
    });

    document.getElementById("prs").innerHTML = html;
}


/* ================= ISSUES ================= */

function renderIssues(issues) {
    let html = "<h2>Issues</h2>";

    issues.forEach(issue => {
        html += `
            <div class="repo">
                <b>${issue.title}</b><br>
                📦 ${issue.repo}<br>
                🔖 ${issue.state}<br>
                <a href="${issue.url}" target="_blank">View Issue</a>
            </div>
        `;
    });

    document.getElementById("issues").innerHTML = html;
}


/* ================= LANGUAGE CHART ================= */

function renderLanguageChart(repos) {
    let langCount = {};

    repos.forEach(r => {
        let lang = r.language || "Unknown";
        langCount[lang] = (langCount[lang] || 0) + 1;
    });

    new Chart(document.getElementById("langChart"), {
        type: "pie",
        data: {
            labels: Object.keys(langCount),
            datasets: [{
                data: Object.values(langCount)
            }]
        }
    });
}


/* ================= ACTIVITY CHART ================= */

function renderActivityChart(prs, issues) {
    new Chart(document.getElementById("activityChart"), {
        type: "bar",
        data: {
            labels: ["Pull Requests", "Issues"],
            datasets: [{
                label: "Activity",
                data: [prs.length, issues.length]
            }]
        }
    });
}


/* ================= REAL HEATMAP ================= */

async function renderHeatmap(username) {
    const container = document.getElementById("heatmap");

    container.innerHTML = "Loading...";

    let res = await fetch(`/heatmap/${username}`);
    let data = await res.json();

    console.log("HEATMAP DATA:", data);

    container.innerHTML = "";

    if (!data || data.length === 0) {
        container.innerHTML = "No activity data found";
        return;
    }

    data.forEach(day => {
        let cell = document.createElement("div");
        cell.className = "cell";

        // Tooltip
        cell.title = `${day.date} : ${day.count} contributions`;

        // GitHub-style colors
        if(day.count === 0){
            cell.style.backgroundColor = "#2d333b";
        }
        else if(day.count < 3){
            cell.style.backgroundColor = "#0e4429";
        }
        else if(day.count < 6){
            cell.style.backgroundColor = "#006d32";
        }
        else if(day.count < 10){
            cell.style.backgroundColor = "#26a641";
        }
        else{
            cell.style.backgroundColor = "#39d353";
        }

        container.appendChild(cell);
    });

    console.log("CELLS CREATED:", container.children.length);
}


/* ================= SCORE ================= */

async function renderScore(username) {
    let res = await fetch(`/score/${username}`);
    let data = await res.json();

    console.log("SCORE DATA:", data);

    document.querySelector("#scoreBox .score-value").innerText = data.score;
    document.querySelector("#scoreBox .score-level").innerText = data.level;
}


/* ================= LEADERBOARD ================= */

async function loadLeaderboard() {
    let res = await fetch("/leaderboard");
    let data = await res.json();

    console.log("LEADERBOARD:", data);

    let html = "";

    data.forEach(user => {
        html += `
            <div class="repo">
                🏆 #${user.rank} <b>${user.username}</b><br>
                ⭐ Score: ${user.score}
            </div>
        `;
    });

    document.getElementById("leaderboard").innerHTML = html;
}
