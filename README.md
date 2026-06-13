![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)
![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![License](https://img.shields.io/badge/License-MIT-green)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-4-38B2AC?logo=tailwind-css)

# AI Startup Validator

An AI-powered startup evaluation platform built on **GenLayer Intelligent Contracts**.

Users can submit startup ideas, receive AI generated investment analysis, and compete on a public leaderboard ranked by AI evaluation scores.

---

## Features

### AI Startup Evaluation

Every startup submission is analyzed by AI through a GenLayer Intelligent Contract.

The AI evaluates:

* Market Potential
* Revenue Potential
* Innovation Level

and generates:

* AI Summary
* Individual Scores
* Overall Investment Score

---

### Public Leaderboard

View the highest rated startups ranked by AI generated scores.

Features:

* Global Leaderboard
* Category Filtering
* Startup Detail Pages
* Real time Ranking Updates

---

### Personal Dashboard

Connected wallet users can:

* Submit startups
* View their submissions
* Track AI evaluation results
* Compare performance against other founders

---

### Wallet Integration

Supports Web3 wallet connections.

Users can:

* Connect Wallet
* Disconnect Wallet
* Submit only when authenticated

---

### Intelligent Contracts

This project uses **GenLayer's non-deterministic execution model**.

The AI evaluation is executed through:

* `gl.nondet.exec_prompt()`
* Validator consensus verification
* On-chain storage of AI results

This ensures that AI generated outputs become part of the contract state while remaining verifiable through GenLayer consensus.

---

## Architecture

Frontend:

* Next.js 15
* React
* TailwindCSS

Blockchain:

* GenLayer
* Intelligent Contracts
* Python Smart Contracts

AI Layer:

* GenLayer Non-Deterministic Execution
* Consensus Validation

---

## Project Structure

```text
src/
│
├── app/
│   ├── leaderboard/
│   ├── startup/
│   └── page.js
│
├── components/
│   ├── HeroSection.jsx
│   ├── Navbar.jsx
│   ├── Footer.jsx
│   ├── StartupCard.jsx
│   ├── StartupForm.jsx
│   └── ScoreBar.jsx
│
├── hooks/
│   ├── useMyStartups.js
│   └── usePlatformStats.js
│
├── services/
│   └── contract.js
│
└── context/
    └── WalletContext.js
```

---

## Startup Evaluation Flow

```text
User
  │
  ▼
Submit Startup
  │
  ▼
GenLayer Contract
  │
  ▼
AI Evaluation
  │
  ▼
Consensus Validation
  │
  ▼
Store Results On-Chain
  │
  ▼
Leaderboard Update
```

---

## Installation

### Clone Repository

```bash
git clone https://github.com/yourusername/ai-startup-validator.git
```

### Install Dependencies

```bash
npm install
```

### Start Development Server

```bash
npm run dev
```

---

## Smart Contract

The Intelligent Contract:

* Accepts startup submissions
* Executes AI evaluation
* Verifies output through validators
* Stores scores and summaries
* Maintains leaderboards

---

## Use Cases

* Startup Screening
* Venture Capital Research
* AI Powered Incubators
* Innovation Competitions
* Founder Discovery Platforms

---

## Security

The contract validates:

* Title length
* Description length
* AI score ranges
* JSON structure integrity

before storing any result.

---

## Future Improvements

* AI Investment Recommendation
* Risk Analysis
* Founder Reputation System
* Investor Dashboard
* Startup Comparison Engine
* Multi Model Consensus Evaluation

---

## License

Released under the MIT License.

See the LICENSE file for details.

---

## Built With

* GenLayer
* Next.js
* React
* TailwindCSS
* Intelligent Contracts

# Screenshots
## Home
![Home](/public/images/Home0.png)
![Home](/public/images/Home1.png)
![Home](/public/images/Home2.png)
![Home](/public/images/Home3.png)
![Home](/public/images/Home4.png)

## Leaderboard
![Leaderboard](/public/images/Leaderboard0.png)
![Leaderboard](/public/images/Leaderboard1.png)

## Startup
![Startup](/public/images/Startup0.png)
![Startup](/public/images/Startup1.png)
![Startup](/public/images/Startup2.png)