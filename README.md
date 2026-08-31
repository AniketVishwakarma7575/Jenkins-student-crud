<div align="center">

# 🚀 Student CRUD

### ⚡ Node.js • PostgreSQL • Docker • Jenkins CI/CD

<img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=24&pause=1000&color=36BCF7&center=true&vCenter=true&width=650&lines=Student+CRUD+Application;Dockerized+Node.js+Application;PostgreSQL+Database+Integration;Jenkins+CI%2FCD+Pipeline;Automated+Build+%26+Deployment" alt="Typing Animation" />

<br/>

![Node.js](https://img.shields.io/badge/Node.js-24-green?style=for-the-badge&logo=node.js)
![Express](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-336791?style=for-the-badge&logo=postgresql)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker)
![Jenkins](https://img.shields.io/badge/Jenkins-D24939?style=for-the-badge&logo=jenkins)
![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github)

<br/>

![Stars](https://img.shields.io/github/stars/yourusername/student-crud?style=for-the-badge&color=yellow)
![Forks](https://img.shields.io/github/forks/yourusername/student-crud?style=for-the-badge&color=blue)
![Issues](https://img.shields.io/github/issues/yourusername/student-crud?style=for-the-badge&color=red)
![License](https://img.shields.io/badge/License-MIT-brightgreen?style=for-the-badge)

<img src="https://user-images.githubusercontent.com/74038190/212284100-561aa473-3905-4a80-b561-0d28506553ee.gif" width="500">

</div>

---

## 🌟 About The Project

**Student CRUD** is a fully containerized Node.js application that provides complete
**Create, Read, Update, and Delete** operations for student records, backed by a
PostgreSQL database.

The project is built as a hands-on demonstration of a real-world **DevOps CI/CD workflow**,
taking code all the way from a `git push` to a running containerized application — automatically.

<table>
<tr>
<td width="50%" valign="top">

### 🧩 Application Stack
- 🟢 Node.js
- 🚀 Express.js
- 🐘 PostgreSQL
- 📦 REST API architecture

</td>
<td width="50%" valign="top">

### ⚙️ DevOps Stack
- 🐳 Docker
- 🔄 Docker Compose
- ⚙️ Jenkins CI/CD
- 🐙 GitHub + Git

</td>
</tr>
</table>

---

## 🎯 Features

| Feature | Description | Status |
|---|---|:---:|
| 👨‍🎓 Create Student | Add a new student record | ✅ |
| 📋 Read Students | List all students | ✅ |
| 🔍 Get Student by ID | Fetch a single student | ✅ |
| ✏️ Update Student | Edit existing student data | ✅ |
| 🗑️ Delete Student | Remove a student record | ✅ |
| 🐘 PostgreSQL Database | Persistent relational storage | ✅ |
| 🐳 Docker Support | Fully containerized app | ✅ |
| 🔄 Docker Compose | Multi-container orchestration | ✅ |
| ⚙️ Jenkins CI/CD | Automated build & deploy pipeline | ✅ |
| 🔐 Environment Config | `.env`-based configuration | ✅ |

---

## 🔥 CI/CD Pipeline

The core goal of this project is to demonstrate a fully automated
**GitHub → Jenkins → Docker → Deployment** pipeline.

```mermaid
flowchart TD
    A["👨‍💻 Developer"] -->|git push| B["🐙 GitHub Repository"]
    B -->|Webhook Trigger| C["⚙️ Jenkins Server"]

    C --> D["📥 Checkout Code"]
    D --> E["📦 Install Dependencies"]
    E --> F["🧪 Run Tests"]
    F --> G["🐳 Docker Build"]
    G --> H["🚀 Docker Compose Up"]

    H --> I["🟢 Node.js Container"]
    H --> J["🐘 PostgreSQL Container"]

    I --> K["🌐 Application Live<br/>localhost:3000"]
    J --> K

    style A fill:#36BCF7,color:#000
    style B fill:#181717,color:#fff
    style C fill:#D24939,color:#fff
    style G fill:#2496ED,color:#fff
    style I fill:#3C873A,color:#fff
    style J fill:#336791,color:#fff
    style K fill:#36BCF7,color:#000
```

> 💡 GitHub renders this diagram natively — no extra image files needed.

### Pipeline Stages

1. **📥 Checkout** — Jenkins pulls the latest code from GitHub via webhook
2. **📦 Install** — `npm install` resolves project dependencies
3. **🧪 Test** — Automated tests validate the build
4. **🐳 Build** — A Docker image is built from the `Dockerfile`
5. **🚀 Deploy** — `docker-compose up` spins up the Node.js + PostgreSQL stack
6. **🌐 Live** — App becomes available at `localhost:3000`

---

## 📁 Project Structure

```text
student-crud/
│
├── node_modules/          # Installed dependencies
├── .env                    # Environment variables
├── .gitignore
├── Dockerfile               # Node.js app image definition
├── docker-compose.yml        # Node.js + PostgreSQL orchestration
├── Jenkinsfile                # CI/CD pipeline definition
├── package.json
├── package-lock.json
├── server.js                   # Application entry point
└── README.md
```

---

## ⚙️ Getting Started

### ✅ Prerequisites

- [Node.js](https://nodejs.org/) v24+
- [Docker](https://www.docker.com/) & Docker Compose
- [Git](https://git-scm.com/)
- (Optional) [Jenkins](https://www.jenkins.io/) for CI/CD

### 📦 Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/student-crud.git
cd student-crud

# Install dependencies
npm install

# Copy and configure environment variables
cp .env.example .env
```

### 🐳 Run with Docker Compose

```bash
docker-compose up --build
```

The app will be available at **http://localhost:3000** 🎉

### 🖥️ Run Locally (without Docker)

```bash
npm start
```

---

## 🔌 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/students` | Create a new student |
| `GET` | `/students` | Get all students |
| `GET` | `/students/:id` | Get a student by ID |
| `PUT` | `/students/:id` | Update a student |
| `DELETE` | `/students/:id` | Delete a student |

---

## 🔐 Environment Variables

Create a `.env` file in the root directory:

```env
PORT=3000
DB_HOST=postgres
DB_PORT=5432
DB_USER=your_db_user
DB_PASSWORD=your_db_password
DB_NAME=student_crud
```

---

## 🗺️ Roadmap

- [x] Core CRUD operations
- [x] Dockerize application
- [x] Jenkins CI/CD pipeline
- [ ] Add automated unit/integration tests
- [ ] Add Swagger/OpenAPI documentation
- [ ] Deploy to a cloud provider (AWS/Render/Railway)

---

## 🤝 Contributing

Contributions are welcome! Feel free to open an issue or submit a pull request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📜 License

This project is licensed under the **MIT License**.

---

<div align="center">

### 💻 Built with ❤️ using Node.js, PostgreSQL, Docker & Jenkins

<img src="https://user-images.githubusercontent.com/74038190/212284158-e840e285-664b-44d7-b79b-e264b5e54825.gif" width="500">

⭐ **If you found this project useful, consider giving it a star!** ⭐

</div>
