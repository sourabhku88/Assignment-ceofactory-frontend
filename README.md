# Assignment - CEOFactory (Frontend)

## Project Overview

This is the frontend application built for the Full Stack Developer assignment provided by CEOFactory (DWISON ADVISORY LLP).
The application provides a user interface for authentication and opportunity management, communicating with the backend APIs.

The UI is fully designed and implemented independently, as no design was provided in the assignment.

---

## Tech Stack Used

* React.js
* Vite / CRA (based on setup)
* Axios (API calls)
* React Router DOM
* Tailwind CSS / CSS 


---

## Frontend Setup Instructions

1. Clone the repository:

```bash
git clone https://github.com/sourabhku88/Assignment-ceofactory-frontend
```

2. Navigate to the project folder:

```bash
cd Assignment-ceofactory-frontend
```

3. Install dependencies:

```bash
pnpm install
```

4. Start the development server:

```bash
pnpm run dev
```

or

```bash
pnpm start
```

5. Open in browser:

```
http://localhost:5173
```

---

## Environment Variables Required

Create a `.env` file in the root directory:

```env
VITE_API_URL=http://localhost:4000
```

(Adjust based on backend deployment URL)

---

## API Integration Details

The frontend communicates with the backend using the following APIs:

### Authentication APIs

* `POST /api/auth/register` – Register new user
* `POST /api/auth/login` – Login user
* `GET /api/auth/me` – Get logged-in user details

---

### Opportunity APIs

* `GET /api/opportunities` – Get all opportunities
* `POST /api/opportunities` – Create new opportunity
* `GET /api/opportunities/:id` – Get single opportunity
* `PUT /api/opportunities/:id` – Update opportunity
* `DELETE /api/opportunities/:id` – Delete opportunity

---

## Features

* User authentication (Login/Register)
* Protected routes
* Opportunity CRUD operations
* Token-based authentication (JWT)
* Responsive UI (mobile + desktop)
* Clean and simple dashboard interface