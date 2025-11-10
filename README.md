# Install Dependancies

Install Husky for git hooks
npm install --save-dev husky

Install lint-staged for running tasks on staged files
npm install --save-dev lint-staged

Install Prettier and its plugins
npm install --save-dev prettier eslint-config-prettier eslint-plugin-prettier

Install ESLint TypeScript plugins (if not already installed)
npm install --save-dev @typescript-eslint/eslint-plugin @typescript-eslint/parser

Install ESLint React plugins
npm install --save-dev eslint-plugin-react eslint-plugin-react-hooks

# initialize husky

npx husky init

this will make a .husky folder and allow us to setup our pre-commit hook

# Create Config files in root

.prettierrc:

{
  "semi": true,
  "trailingComma": "es5",
  "singleQuote": true,
  "printWidth": 80,
  "tabWidth": 2,
  "useTabs": false,
  "endOfLine": "lf"
}

.prettierignore:

node_modules
dist
build
coverage
.storybook-static
storybook-static
*.md
package-lock.json
.husky
.github

.eslintrc.json:

{
  "env": {
    "browser": true,
    "es2021": true,
    "node": true
  },
  "extends": [
    "eslint:recommended",
    "plugin:react/recommended",
    "plugin:react-hooks/recommended",
    "plugin:@typescript-eslint/recommended",
    "prettier"
  ],
  "parser": "@typescript-eslint/parser",
  "parserOptions": {
    "ecmaFeatures": {
      "jsx": true
    },
    "ecmaVersion": "latest",
    "sourceType": "module"
  },
  "plugins": ["react", "@typescript-eslint", "prettier"],
  "rules": {
    "prettier/prettier": "error",
    "react/react-in-jsx-scope": "off",
    "@typescript-eslint/no-unused-vars": [
      "error",
      {
        "argsIgnorePattern": "^_",
        "varsIgnorePattern": "^_"
      }
    ],
    "@typescript-eslint/explicit-module-boundary-types": "off",
    "react/prop-types": "off"
  },
  "settings": {
    "react": {
      "version": "detect"
    }
  }
}

.eslintignore:

node_modules
dist
build
coverage
.storybook-static
storybook-static
vite.config.ts
vitest.config.ts
*.config.js
*.config.ts
.husky
.github

note: the ignore files are optional for runtime.

# Update package.json

add/update:

{
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "lint": "eslint . --ext .ts,.tsx --max-warnings=0",
    "lint:fix": "eslint . --ext .ts,.tsx --fix",
    "format": "prettier --write \"src/**/*.{ts,tsx,json,css,md}\"",
    "format:check": "prettier --check \"src/**/*.{ts,tsx,json,css,md}\"",
    "preview": "vite preview",
    "storybook": "storybook dev -p 6006",
    "build-storybook": "storybook build",
    "test": "vitest run",
    "test:watch": "vitest",
    "test:related": "vitest related",
    "prepare": "husky"
  },
  "lint-staged": {
    "*.{ts,tsx}": [
      "prettier --write",
      "eslint --fix --max-warnings=0",
      "vitest related --run"
    ],
    "*.{json,css,md}": [
      "prettier --write"
    ]
  }
}

# Create Github Actions workflow

Create .github/workflows/ci.yml

inside:

name: Code Quality CI/CD Pipeline

on:
  push:
    branches: [ main, master, develop ]
  pull_request:
    branches: [ main, master, develop ]

jobs:
  code-quality-checks:
    name: Code Quality & Tests
    runs-on: ubuntu-latest

    strategy:
      matrix:
        node-version: [20.x]

    steps:
    - name:  Checkout Repository
      uses: actions/checkout@v4

    - name:  Setup Node.js ${{ matrix.node-version }}
      uses: actions/setup-node@v4
      with:
        node-version: ${{ matrix.node-version }}
        cache: 'npm'

    - name:  Install Dependencies
      run: npm ci

    - name:  Prettier Check
      run: npm run format:check

    - name:  ESLint Check
      run: npm run lint

    - name:  Run Tests
      run: npm test

    - name:  Build Application
      run: npm run build

    - name:  Build Storybook
      run: npm run build-storybook

  docker-build:
    name: Docker Build Verification
    runs-on: ubuntu-latest
    needs: code-quality-checks

    steps:
    - name:  Checkout Repository
      uses: actions/checkout@v4

    - name:  Build Docker Image
      run: docker build -t component-library-test .

    - name:  Verify Docker Build
      run: docker images | grep component-library-test

# Update Dockerfile

 Build stage
FROM node:20-alpine AS builder

 Set working directory with YOUR name
WORKDIR /lastName_firstName_ui_garden_build_checks

 Copy package files
COPY package*.json ./

 Install dependencies
RUN npm ci --only=production && npm cache clean --force

 Copy all source files
COPY . .

 Build the production application
RUN npm run build

 Production stage
FROM node:20-alpine

 Set working directory
WORKDIR /lastName_firstName_ui_garden_build_checks

 Install serve globally
RUN npm install -g serve@14.2.0

 Copy built files from builder stage
COPY --from=builder /lastName_firstName_ui_garden_build_checks/dist ./dist

 Expose port 8018
EXPOSE 8018

 Add label for container name
LABEL name="lastName_firstName_coding_assignment13"
LABEL description="UC Component Library with Code Quality Checks"
LABEL version="1.0"

 Health check
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s \
  CMD node -e "require('http').get('http://localhost:8018', (r) => {if (r.statusCode !== 200) throw new Error(r.statusCode)})"

 Start the application on port 8018
CMD ["serve", "-s", "dist", "-l", "8018", "-n"]

# Verify everything works

run:

npm run format:check

npm run format

npm run lint

npm run lint:fix

# Dockerize

docker build -t lastName_firstName_coding_assignment13 .

docker run -d -p 8018:8018 --name lastName_firstName_coding_assignment13 lastName_firstName_coding_assignment13

# Run something

