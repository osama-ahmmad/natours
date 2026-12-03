# Natours

[![Node.js](https://img.shields.io/badge/Node.js-runtime-339933?logo=node.js&logoColor=white)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express-5-000000?logo=express&logoColor=white)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-database-47A248?logo=mongodb&logoColor=white)](https://www.mongodb.com/)

Natours is a tour-booking application project built with Node.js, Express, and MongoDB. It is being developed as part of Jonas Schmedtmann's **Node.js, Express, MongoDB & More** course. The repository currently contains a tours REST API and static HTML mockups.

## Project Status

**Under development.** This is an ongoing learning project, not a finished or production-ready application. Features and implementation will change as development continues.

## Current Features

- Express server with JSON request parsing and static-file serving from `public/`.
- Tour API backed by a Mongoose `Tour` model.
- Tour listing with filtering, sorting, field selection, and pagination query options.
- Tour retrieval, creation, update, and deletion endpoints.
- A top-five route with preset sorting and selected fields (`ratingsAverage` descending, then `price` ascending).
- Static tour overview and tour-detail HTML mockups.
- Development data import and deletion utility for tour records.

The user API paths are registered, but their handlers are placeholders and currently return an error response. The static pages are not connected to the API.

## Tech Stack

- **Runtime:** Node.js
- **Server:** Express 5
- **Database/ODM:** MongoDB with Mongoose
- **Environment configuration:** dotenv
- **Development server:** nodemon
- **Request logging:** Morgan (when `NODE_ENV=development`)
- **Static UI:** HTML and CSS; the tour-detail mockup loads Mapbox GL JS from its CDN
- **Code quality:** ESLint and Prettier

## Project Structure

```text
.
├── app.js                       # Express app, middleware, and route mounting
├── server.js                    # Environment loading, MongoDB connection, and listener
├── controllers/
│   ├── tourController.js        # Tour API handlers
│   └── userController.js        # Placeholder user API handlers
├── models/
│   └── tourModel.js             # Mongoose tour schema and model
├── routes/
│   ├── tourRoutes.js            # Tour endpoints
│   └── userRouts.js             # User endpoints (filename as currently named)
├── dev-data/
│   ├── data/                    # JSON data and development import utility
│   ├── img/                     # Development images
│   └── templates/               # Course template files
├── public/
│   ├── css/                     # Static styles
│   ├── img/                     # Static images and icons
│   ├── overview.html            # Static tour overview mockup
│   └── tour.html                # Static tour detail mockup
├── .gitignore                   # Excludes local dependencies and credentials
├── package.json
└── package-lock.json
```

## Installation and Setup

### Prerequisites

- Node.js and npm
- Access to a MongoDB database

1. Clone the repository and move into the project directory.
2. Install dependencies:

   ```bash
   npm install
   ```

3. Create a `config.env` file in the project root and set the variables described below.
4. Ensure the MongoDB connection string points to a database you can access.

The root `.gitignore` excludes `node_modules/`, `config.env`, and `atlas-credentials.env`. Keep credentials in local environment files and never commit them.

### Environment Variables

`server.js` loads `config.env` from the project root.

| Variable           | Required | Purpose                                                                                                                   |
| ------------------ | -------- | ------------------------------------------------------------------------------------------------------------------------- |
| `DATABASE`         | Yes      | MongoDB connection string. The application replaces the literal `<PASSWORD>` token in this value with `MONGODB_PASSWORD`. |
| `MONGODB_PASSWORD` | Yes      | Database password substituted into `DATABASE`.                                                                            |
| `PORT`             | Yes      | Port used by the Express server.                                                                                          |
| `NODE_ENV`         | No       | Set to `development` to enable Morgan request logging.                                                                    |

Example shape (replace every placeholder with your own values; do not commit real credentials):

```dotenv
NODE_ENV=development
PORT=3000
DATABASE=mongodb+srv://<database-user>:<PASSWORD>@<cluster-host>/<database-name>?retryWrites=true&w=majority
MONGODB_PASSWORD=your_database_password
```

The connection string must include the literal `<PASSWORD>` placeholder for the current replacement logic to work. Keep database credentials private.

## Running Locally

Start the application with the package's development script:

```bash
npm start
```

The server connects to MongoDB and listens on the configured `PORT`. With `PORT=3000`, for example:

- Static overview: `http://localhost:3000/overview.html`
- Static tour detail: `http://localhost:3000/tour.html`
- Tours API: `http://localhost:3000/api/v1/tours`

The static pages are sample layouts and do not currently fetch data from the API.

## API Routes

All API routes are mounted under `/api/v1`.

### Tours

| Method   | Path                 | Current behavior                                                                                                |
| -------- | -------------------- | --------------------------------------------------------------------------------------------------------------- |
| `GET`    | `/tours`             | List tours. Supports `filter` query parameters and `sort`, `fields`, `page`, and `limit`.                       |
| `POST`   | `/tours`             | Create a tour from the JSON request body.                                                                       |
| `GET`    | `/tours/top-5-cheap` | List up to five tours sorted by `ratingsAverage` descending, then `price` ascending, returning selected fields. |
| `GET`    | `/tours/:id`         | Get a tour by its MongoDB ID.                                                                                   |
| `PATCH`  | `/tours/:id`         | Update a tour by ID.                                                                                            |
| `DELETE` | `/tours/:id`         | Delete a tour by ID.                                                                                            |

Filtering, sorting, field selection, and pagination are applied by the list handler. For example:

```text
GET /api/v1/tours?difficulty=easy&sort=price&fields=name,price&page=1&limit=10
```

Tour creation requires the fields marked as required by the tour schema: `name`, `duration`, `maxGroupSize`, `difficulty`, `price`, `summary`, and `imageCover`.

### Users

The following paths are registered, but all currently return an error indicating that the handler is not defined:

- `GET` and `POST` `/api/v1/users`
- `GET`, `PATCH`, and `DELETE` `/api/v1/users/:id`

## Database and Development Data

The application connects to MongoDB at startup using `DATABASE` and `MONGODB_PASSWORD`. The development data utility reads `dev-data/data/tours-simple.json` and can add its tour records to the configured database:

```bash
node dev-data/data/import-dev-data.js --import
```

To delete all tour records from that database, the utility also supports:

```bash
node dev-data/data/import-dev-data.js --delete
```

**Caution:** `--delete` removes every document in the `Tour` collection. Use it only with a development database whose data you are willing to erase.

## Future Improvements

These are possible next steps, not implemented features:

- Implement user handlers instead of returning placeholder errors.
- Connect the static pages to live API data.
- Continue developing the booking and account flows represented in the course UI assets.
- Add automated tests and document their usage if/when test scripts are introduced.

## Learning Resource and Acknowledgment

This project is being built while following Jonas Schmedtmann's **Node.js, Express, MongoDB & More** course. The static UI assets and course materials are included as learning references; credit for the course design and materials belongs to their author.
