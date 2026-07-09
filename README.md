# Custom Logger Middleware

A simple Express.js application that demonstrates how to create and use a custom logger middleware. The middleware logs the HTTP request method and the current timestamp for every incoming request.

## Features

* Custom Logger Middleware
* Logs request method (GET, POST, PUT, DELETE, etc.)
* Logs the current date and time
* Executes for every incoming request
* Easy to understand and beginner-friendly

## Project Structure

```
project/
│── server.js
└── middleware/
    └── logger.js
```

## Installation

1. Clone the repository.

```bash
git clone <repository-url>
```

2. Navigate to the project folder.

```bash
cd project
```

3. Install dependencies.

```bash
npm install
```

4. Start the server.

```bash
node server.js
```

## Usage

Open your browser and visit:

```
http://localhost:3000/
```

You can also visit other routes such as:

```
http://localhost:3000/about
http://localhost:3000/contact
```

Each request will generate a log in the terminal similar to:

```
[7/9/2026, 8:00:15 AM] GET request received
```

## Example

**logger.js**

```javascript
function logger(req, res, next) {
    const currentTime = new Date().toLocaleString();

    console.log(`[${currentTime}] ${req.method} request received`);

    next();
}

module.exports = logger;
```

## Concepts Covered

* Express.js Middleware
* Custom Middleware
* HTTP Request Methods
* Request Logging
* `app.use()`
* `next()` Function

## Screenshots

### 1. `server.js`

Shows the Express server setup and the registration of the custom logger middleware.

![server.js]
(screenshots/server-js.png)

---

### 2. `logger.js`

Shows the custom logger middleware that logs the request method and timestamp.

![logger.js]
(screenshots/logger-js.png)

---

### 3. Terminal Output

Displays the server running and the logger middleware printing the request method and timestamp for incoming requests.

![Terminal Output]
(screenshots/terminal-output.png)

---

### 4. Browser Output

Shows the application running successfully at `http://localhost:3000/`.

![Browser Output]
(screenshots/browser-output.png)


## Author

Developed as a practice project for learning Express.js middleware.


