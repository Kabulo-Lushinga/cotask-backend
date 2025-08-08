CoTask — Collaborative Task Management System

Welcome to CoTask, a clean, modern, and efficient role-based task management system built for teams that value clarity, collaboration and accountability. Whether you're an admin, supervisor, or employee — Co-Task ensures that everyone stays on track, empowered, and productive.


The Features

Role-Based Access Control
  - Admins: Full access to manage users and assign tasks across the system.
  - Supervisors: Manage and assign tasks to their own team members.
  - Employees: View and manage only their assigned tasks.

  Task Management
  - Create, assign, update, and track tasks in real-time.
  - Filter tasks by status (e.g., In Progress, Complete).

  Activity Logs
  - Keep a detailed log of who did what and when.
  - Enhances accountability and transparency.

  User Profiles
  - Personalized dashboards with initials-based profile images.
  - Supervisor visibility and role-specific data.

  Clean Architecture
  - Built with the MVC pattern for scalability and maintainability.



Tech Stack

**Frontend**  
- [Vue 3](https://vuejs.org/) (Composition API + `<script setup>`)
- [Pinia](https://pinia.vuejs.org/) for state management  
- [Tailwind CSS v4](https://tailwindcss.com/) for UI styling  
- [Axios](https://axios-http.com/) for API communication

**Backend**  
- [Node.js](https://nodejs.org/) with [Express.js](https://expressjs.com/)
- [Sequelize ORM](https://sequelize.org/) + [MySQL](https://www.mysql.com/)
- Follows full **MVC architecture** with service-based structure



Project Structure


cotask/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middlewares/
│   ├── models/
│   ├── routes/
│   ├── services/
│   └── app.js
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── router/
│   │   ├── services/
│   │   ├── stores/
|   |   └── views/
│   │   └── App.vue
└── README.md




How to Run Locally
Prerequisites

- Node.js & npm
- MySQL server running
- Docker for easy setup

Backend Setup

Bash
cd backend
npm install
cp .env.example .env  # Fill in DB and secret config
npm run dev  # Starts development server


Frontend Setup

Bash
cd frontend
npm install
npm run dev  # Starts the Vite dev server



User Roles Overview

| Role       | Permissions                              |
|------------|------------------------------------------|
| Admin      | Full access — manage users and tasks     |
| Supervisor | Assign tasks to employees they supervise |
| Employee   | View/update their own assigned tasks     |


Screenshots

<!-- Add screenshots here later -->
"Clean UI, minimal friction, and fast interactions."


Roadmap

- Real-time notifications
- Mobile responsiveness
- Analytics dashboard
  

Contributing

1. Fork the repo
2. Create your feature branch (`git checkout -b feature/awesome`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/awesome`)
5. Open a Pull Request


Author ~ Kabulo Lushinga
Softwarer Developer & IT Specialist

[LinkedIn](https://www.linkedin.com/in/kabulo-lushinga-1370a6372?trk=contact-info))
[Portfolio](https://ptyhfdv.com)
[Email](mailto:kabulolushinga@gmail.com)


License

This project is licensed under the [MIT License](LICENSE).

"Well managed teams don’t just work — they flow. Let CoTask help you build that flow."
