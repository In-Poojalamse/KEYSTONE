\# KEYSTONE – Field Service Management Platform



KEYSTONE is a full-stack Field Service Management Platform developed to manage service requests, technician assignments, and request progress through role-based access.



\## Features



\- User registration and secure login

\- JWT-based authentication

\- Role-based access control

\- Admin dashboard and request management

\- Manager request monitoring

\- Technician assigned request management

\- Technician request status updates

\- Service request creation and tracking

\- PostgreSQL database integration



\## User Roles



| Role | Permissions |

|---|---|

| ADMIN | Manage requests, assign technicians, update status |

| MANAGER | View and monitor all service requests, update status |

| TECHNICIAN | View assigned requests and update progress |

| USER | Create and track service requests |



\## Technology Stack



\### Backend

\- Java 21

\- Spring Boot

\- Spring Security

\- Spring Data JPA

\- JWT Authentication

\- Maven



\### Frontend

\- React

\- TypeScript

\- Vite

\- Axios

\- CSS



\### Database

\- PostgreSQL



\## Project Structure



```text

KEYSTONE/

├── src/

│   └── main/

│       ├── java/

│       │   └── com/pooja/keystone/

│       └── resources/

├── keystone-frontend/

│   ├── src/

│   │   ├── pages/

│   │   └── services/

│   └── package.json

├── pom.xml

└── README.md

```



\## Prerequisites



\- Java 21

\- Node.js and npm

\- PostgreSQL

\- IntelliJ IDEA



\## Backend Setup



1\. Clone the repository.

2\. Create a PostgreSQL database named `keystone\_db`.

3\. Configure database credentials in `src/main/resources/application.properties`.

4\. Open the project root directory and run:



```bash

.\\mvnw.cmd spring-boot:run

```



Backend URL: `http://localhost:8080`



\## Frontend Setup



Open a new terminal and navigate to the frontend directory:



```bash

cd keystone-frontend

npm install

npm run dev

```



Frontend URL: `http://localhost:5173`



\## API Endpoints



| Method | Endpoint | Purpose |

|---|---|---|

| POST | `/api/auth/register` | Register user |

| POST | `/api/auth/login` | User login |

| POST | `/api/requests` | Create service request |

| GET | `/api/requests` | View own requests |

| GET | `/api/requests/manager/all` | Manager views all requests |

| GET | `/api/requests/assigned-to-me` | Technician views assigned requests |

| PATCH | `/api/requests/{id}/status` | Update request status |

| PATCH | `/api/requests/{id}/technician-status` | Technician updates status |

| POST | `/api/requests/{id}/assign` | Assign technician |



\## Security



\- JWT-based authentication

\- BCrypt password hashing

\- Role-based authorization

\- Protected API endpoints



\## Build Verification



Backend build:



```bash

.\\mvnw.cmd clean package

```



Frontend build:



```bash

npm run build

```



Both backend and frontend builds have been successfully verified.



\## Developer



\*\*Pooja Ashok Lamse\*\*



GitHub: \[In-Poojalamse](https://github.com/In-Poojalamse)



\---



\*\*KEYSTONE – Field Service Management Platform\*\*
