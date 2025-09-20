# Task 2: Gulp and Nunjucks Project

This project recreates the Task 1 website deliverables using a build process powered by Gulp and the Nunjucks templating engine.

---

## 🛠️ Technology Stack

* **Task Runner**: **Gulp**
* **Templating Engine**: **Nunjucks**

---

## 🚀 Getting Started

### Prerequisites

You must have [Node.js](https://nodejs.org/) and npm installed on your machine.

### Installation

1.  Clone this repository.
2.  Navigate into the project directory:
    ```bash
    cd task2-nunjucks-gulp
    ```
3.  Install the project dependencies:
    ```bash
    npm install
    ```

### Development

To start the local development server with live reloading:

```bash
npm start
```

This command runs the default Gulp task, which builds the site, starts a `browser-sync` server, and watches for any file changes to automatically recompile and refresh your browser.

### Production Build

To generate a clean, production-ready build in the `dist` folder:

```bash
npm run build
```

This command runs the `build` task, which cleans the `dist` directory and then compiles all templates and assets. The contents of the `dist` folder can then be deployed to any static web host.