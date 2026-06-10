from flask import Flask, render_template, jsonify
import requests
import json
import os

app = Flask(__name__)

# ================== GITHUB TOKEN ==================
GITHUB_TOKEN = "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"

if not GITHUB_TOKEN:
    print("⚠️ WARNING: GITHUB_TOKEN not set. Heatmap may fail.")

HEADERS = {
    "Authorization": f"Bearer {GITHUB_TOKEN}" if GITHUB_TOKEN else {}
}

# ================== LEADERBOARD STORAGE ==================
leaderboard = {}

def load_board():
    global leaderboard
    try:
        with open("leaderboard.json", "r") as f:
            leaderboard = json.load(f)
    except:
        leaderboard = {}

def save_board():
    with open("leaderboard.json", "w") as f:
        json.dump(leaderboard, f)

load_board()


# ================== HOME ==================
@app.route("/")
def home():
    return render_template("index.html")


# ================== USER PROFILE ==================
@app.route("/user/<username>")
def user(username):
    res = requests.get(f"https://api.github.com/users/{username}")
    if res.status_code != 200:
        return jsonify({"error": "User not found"})

    d = res.json()

    return jsonify({
        "name": d.get("name"),
        "avatar": d.get("avatar_url"),
        "followers": d.get("followers", 0),
        "following": d.get("following", 0),
        "repos": d.get("public_repos", 0)
    })


# ================== REPOS ==================
@app.route("/repos/<username>")
def repos(username):
    res = requests.get(f"https://api.github.com/users/{username}/repos")
    data = res.json()

    if not isinstance(data, list):
        return jsonify([])

    return jsonify([
        {
            "name": r["name"],
            "stars": r["stargazers_count"],
            "language": r["language"],
            "url": r["html_url"]
        }
        for r in data
    ])


# ================== PRs ==================
@app.route("/prs/<username>")
def prs(username):
    res = requests.get(
        f"https://api.github.com/search/issues?q=author:{username}+type:pr"
    )

    items = res.json().get("items", [])

    return jsonify([
        {
            "title": i["title"],
            "state": i["state"],
            "repo": i["repository_url"].split("/")[-1],
            "url": i["html_url"]
        }
        for i in items
    ])


# ================== ISSUES ==================
@app.route("/issues/<username>")
def issues(username):
    res = requests.get(
        f"https://api.github.com/search/issues?q=author:{username}+type:issue"
    )

    items = res.json().get("items", [])

    return jsonify([
        {
            "title": i["title"],
            "state": i["state"],
            "repo": i["repository_url"].split("/")[-1],
            "url": i["html_url"]
        }
        for i in items
    ])


# ================== HEATMAP ==================
@app.route("/heatmap/<username>")
def heatmap(username):

    if not GITHUB_TOKEN:
        return jsonify([
            {"date": "2025-01-01", "count": 5},
            {"date": "2025-01-02", "count": 2},
            {"date": "2025-01-03", "count": 8},
            {"date": "2025-01-04", "count": 1},
            {"date": "2025-01-05", "count": 10}
        ])

    query = """
    query($login: String!) {
      user(login: $login) {
        contributionsCollection {
          contributionCalendar {
            weeks {
              contributionDays {
                date
                contributionCount
              }
            }
          }
        }
      }
    }
    """

    headers = {
        "Authorization": f"Bearer {GITHUB_TOKEN}"
    }

    try:
        res = requests.post(
            "https://api.github.com/graphql",
            json={
                "query": query,
                "variables": {
                    "login": username
                }
            },
            headers=headers,
            timeout=10
        )

        data = res.json()

        if "errors" in data:
            print(data["errors"])
            return jsonify([])

        weeks = data["data"]["user"]["contributionsCollection"]["contributionCalendar"]["weeks"]

        result = []

        for week in weeks:
            for day in week["contributionDays"]:
                result.append({
                    "date": day["date"],
                    "count": day["contributionCount"]
                })

        return jsonify(result)

    except Exception as e:
        print("HEATMAP ERROR:", e)
        return jsonify([])


# ================== SCORE SYSTEM ==================
@app.route("/score/<username>")
def score(username):

    user = requests.get(f"https://api.github.com/users/{username}").json()
    repos = requests.get(f"https://api.github.com/users/{username}/repos").json()

    prs = requests.get(
        f"https://api.github.com/search/issues?q=author:{username}+type:pr"
    ).json().get("items", [])

    issues = requests.get(
        f"https://api.github.com/search/issues?q=author:{username}+type:issue"
    ).json().get("items", [])

    followers = user.get("followers", 0) if isinstance(user, dict) else 0

    stars = sum(r.get("stargazers_count", 0) for r in repos if isinstance(repos, list))

    score_value = (
        len(repos) * 3 +
        followers * 1.5 +
        len(prs) * 6 +
        len(issues) * 3 +
        stars
    )

    score_value = round(score_value, 2)

    if score_value < 50:
        level = "Beginner 🟢"
    elif score_value < 150:
        level = "Intermediate 🟡"
    elif score_value < 300:
        level = "Advanced 🔵"
    else:
        level = "Elite 🔥"

    # save leaderboard
    leaderboard[username] = score_value
    save_board()

    return jsonify({
        "score": score_value,
        "level": level
    })


# ================== LEADERBOARD ==================
@app.route("/leaderboard")
def get_leaderboard():

    sorted_board = sorted(
        leaderboard.items(),
        key=lambda x: x[1],
        reverse=True
    )

    return jsonify([
        {
            "rank": i + 1,
            "username": u,
            "score": s
        }
        for i, (u, s) in enumerate(sorted_board)
    ])


# ================== RUN APP ==================
if __name__ == "__main__":
    app.run(debug=True)