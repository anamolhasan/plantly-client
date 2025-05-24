# 🌿 Plant Care Tracker

A full-stack, responsive web application to help plant lovers manage and monitor their indoor and outdoor plants with ease. Users can add, track, update, and delete plant records, with built-in reminders and care information.

🔗 **Live Website:** [https://plantly-ff2fd.web.app/AddPlantForm](https://plantly-ff2fd.web.app/AddPlantForm)

---

## 🚀 Features

- 🔐 **User Authentication:** Register, Login (Email/Password, Google), and private routes with user session persistence.
- 🪴 **Personalized Dashboard:** Users can add, view, update, and delete their own plants with full details.
- 📅 **Smart Scheduling:** Track watering schedules, care levels, and health status.
- 📊 **Sorting & Filtering:** Sort plants by next watering date or care level.
- 🌙 **Dark/Light Theme Toggle:** Seamlessly switch between light and dark mode.
- 🎨 **Beautiful UI:** Mobile-first, responsive design with creative theming.
- 🎥 **Animations & Tooltips:** Includes Lottie animations, tooltips, and date utilities for a dynamic experience.

---

## 📁 Tech Stack

### 🔧 Frontend
- React.js
- React Router 
- Firebase Auth (Email + Google)
- Tailwind CSS & daysi ui
- React Hook Form
- SweetAlert2 & React Toastify
- React Tooltip
- Date-fns

### 🛠️ Backend
- Node.js
- Express.js
- MongoDB (with Mongoose)
- CORS, dotenv

---

## 🌱 Pages & Routes

| Page               | Route                 | Access    |
|--------------------|-----------------------|-----------|
| Home               | `/`                   | Public    |
| All Plants         | `/all-plants`         | Public    |
| Add Plant          | `/add-plant`          | Private   |
| My Plants          | `/my-plants`          | Private   |
| View Details       | `/plant/:id`          | Private   |
| Update Plant       | `/update/:id`         | Private   |
| Login              | `/login`              | Public    |
| Register           | `/register`           | Public    |
| 404 Not Found      | `*`                   | Public    |

---

## ✅ Requirements Checklist

- [x] Minimum 15 client-side commits
- [x] Minimum 8 server-side commits
- [x] Environment variables used for Firebase/Mongo credentials
- [x] Private route redirection maintained after reload
- [x] Responsive UI (mobile, tablet, desktop)
- [x] Dark/Light mode
- [x] No Lorem Ipsum used
- [x] Toast & SweetAlert for feedback (no default alert)
- [x] Creative theme (e.g., Succulents)
- [x] Custom 404 page
- [x] Loading Spinner included

---

## 📷 Screenshots

_Include screenshots of your homepage, plant details page, dark/light theme toggle, etc._

---

## 🧑‍💻 Author

👤 [Your Name]  
🔗 Portfolio: [your-portfolio-link.com]  
📧 Email: your-email@example.com  

---

## 📜 License

This project is open source and free to use under the [MIT License](LICENSE).
