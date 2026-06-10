# 🚀 Open Source Tracker

A modern GitHub analytics dashboard that helps developers track, visualize, and measure their open-source contributions.

![Python](https://img.shields.io/badge/Python-3.10+-blue)
![Flask](https://img.shields.io/badge/Flask-Web%20Framework-green)
![GitHub API](https://img.shields.io/badge/GitHub-API-black)
![Chart.js](https://img.shields.io/badge/Chart.js-Analytics-orange)

---

## 📌 Overview

Open Source Tracker is a web-based platform that transforms GitHub activity into meaningful insights.

Simply enter a GitHub username and instantly view:

* 👤 Profile Information
* 📦 Repository Statistics
* 🔥 Contribution Heatmap
* 📈 Pull Request Activity
* 📝 Issue Activity
* 🏆 Open Source Score
* 📊 Language Analytics
* 🌍 Contributor Leaderboard

The goal is to provide a LinkedIn-style experience for open-source contributors and help developers showcase their impact in the open-source ecosystem.

---

## ✨ Features

### 👤 Developer Profile

* GitHub profile information
* Avatar
* Followers & Following count
* Public repository count

### 📦 Repository Analytics

* Repository list
* Programming languages used
* Star count
* Direct repository links

### 🔥 Contribution Heatmap

* GitHub-style contribution visualization
* Daily activity tracking
* Color-coded contribution intensity

### 📈 Pull Request Tracking

* View all public pull requests
* PR status monitoring
* Repository information

### 📝 Issue Tracking

* Track created issues
* Issue status
* Repository references

### 🏆 Open Source Score

Custom scoring algorithm based on:

* Repositories
* Pull Requests
* Issues
* Followers
* Stars

Contributor levels:

* 🟢 Beginner
* 🟡 Intermediate
* 🔵 Advanced
* 🔥 Elite

### 🌍 Leaderboard

* Persistent ranking system
* Contributor comparison
* Global score ranking

### 📊 Analytics Dashboard

* Language distribution chart
* Activity comparison chart
* Interactive visualizations

---

## 🛠️ Tech Stack

### Backend

* Python
* Flask
* Requests

### Frontend

* HTML5
* CSS3
* JavaScript

### APIs

* GitHub REST API
* GitHub GraphQL API

### Visualization

* Chart.js

### Storage

* JSON-based leaderboard persistence

---

## 📂 Project Structure

```bash
Open-Source-Tracker/
│
├── app.py
│
├── templates/
│   └── index.html
│
├── static/
│   ├── style.css
│   └── script.js
│
├── leaderboard.json
│
└── README.md
```

---

## ⚙️ Installation

### 1️⃣ Clone Repository

```bash
git clone https://github.com/yourusername/open-source-tracker.git

cd open-source-tracker
```

### 2️⃣ Create Virtual Environment

```bash
python -m venv venv
```

Activate environment:

Windows

```bash
venv\Scripts\activate
```

Linux/Mac

```bash
source venv/bin/activate
```

### 3️⃣ Install Dependencies

```bash
pip install flask requests
```

### 4️⃣ Configure GitHub Token

Generate a GitHub Personal Access Token.

Then inside `app.py`:

```python
GITHUB_TOKEN = "YOUR_GITHUB_TOKEN"
```

or

```bash
set GITHUB_TOKEN=YOUR_GITHUB_TOKEN
```

### 5️⃣ Run Application

```bash
python app.py
```

Open:

```text
http://127.0.0.1:5000
```

---

## 📸 Dashboard Preview

### Profile Overview

* User information
* Followers
* Repositories

### Analytics

* Language distribution
* Activity comparison

### Heatmap

* GitHub-style contribution graph

### Leaderboard

* Contributor ranking system

---

## 🎯 Future Enhancements

* 🔐 GitHub OAuth Login
* 🏅 Achievement & Badge System
* 🤖 AI Contribution Analysis
* 📄 Open Source Resume Generator
* 🌐 Global Contributor Network
* 📊 Advanced Statistics
* 📱 Mobile Responsive Design
* 🏢 Organization Analytics
* 🧠 Contribution Recommendations

---

## 🤝 Contributing

Contributions are welcome!

1. Fork the repository
2. Create a feature branch

```bash
git checkout -b feature-name
```

3. Commit changes

```bash
git commit -m "Added new feature"
```

4. Push to GitHub

```bash
git push origin feature-name
```

5. Open a Pull Request

---

## ⭐ Support

If you found this project useful:

⭐ Star the repository

🍴 Fork the project

🛠️ Contribute improvements

---

## 👨‍💻 Author

**Souhrid Khanra**

Passionate about Open Source, Python Development, Data Science, and AI-powered Developer Tools.

---

## 📜 License

This project is licensed under the MIT License.
