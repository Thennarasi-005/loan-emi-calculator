# Loan EMI Calculator

A responsive loan EMI calculator built with React and Vite. Users can enter a loan amount, annual interest rate, and tenure to calculate the estimated monthly EMI, total interest, and total repayment.

## Features

- Calculate monthly EMI using the standard reducing-balance formula
- Tenure input in years or months
- Validation for empty, negative, and out-of-range values
- Supports a 0% interest rate
- Shows principal and interest breakdown
- Reset form and responsive layout

## Tech stack

- React
- JavaScript
- CSS
- Vite
- Lucide React icons

## Run locally

1. Install [Node.js](https://nodejs.org/).
2. Extract this project and open the folder in a terminal.
3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL shown in the terminal (usually `http://localhost:5173`).

## EMI formula

For a reducing-balance loan:

`EMI = P × r × (1 + r)^n / ((1 + r)^n − 1)`

- `P` = principal loan amount
- `r` = monthly interest rate (annual rate / 12 / 100)
- `n` = number of monthly instalments

When the interest rate is 0%, EMI is calculated as `P / n`.

## Build for production

```bash
npm run build
```

The production-ready files are generated in the `dist` folder.

## Deploy / share

Push this folder to a new GitHub repository, then import the repository into CodeSandbox or deploy it using Vercel or Netlify. No API key or backend is required.

## Note

This tool provides an estimate for learning and planning purposes. Actual lender calculations, fees, taxes, and rounding may vary.
