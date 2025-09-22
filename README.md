# Customer Rewards Program

React application that calculates customer rewards points based on their transaction amounts.

## Project Setup

1. Clone the repository
2. Install dependencies - npm install
3. Start the development server - npm start
4. Run tests - npm test

## Component Structure

### App.js
- Main application container
- Handles state management for filters and data
- Implements loading and error states
- Customer selection dropdown

### Components

#### TransactionTable.js
- Displays paginated transaction list
- Shows transaction details and reward points
- Material-UI table with pagination

#### CustomerRewards.js
- Calculates and displays monthly reward points
- Shows total rewards for selected period
- Material-UI table for rewards summary

#### MonthYearFilter.js
- Month and year filter dropdowns
- Uses Material-UI Select components
- Default view shows recent 3 months

### Utils

#### rewardCalculator.js
- Calculates reward points based on transaction amount
- Handles edge cases and fractional amounts

#### logger.js
- Pino logger configuration
- Logs API calls, calculations, and errors

## Screenshots

![App Screenshot](/src/assets/image.png)

![Test Cases Screenshot](/src/assets/image-1.png)

## Technologies Used

- React 18
- Material-UI
- Pino Logger
- Jest for testing