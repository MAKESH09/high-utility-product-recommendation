# High Utility Product Recommendation System

Final year MERN stack project using Apriori Algorithm and High Utility Pattern Mining.

## Technologies Used
- React.js
- Node.js
- Express.js
- MongoDB

## Features
- Product Recommendation
- Market Basket Analysis
- Association Rule Mining
- Data Visualization

FEATURES INCLUDED
- Login screen
- Register screen
- Upload CSV screen
- Supportc + Itemsets screen
- SVI graph screen
- Apriori rules table screen
- 7 graph visualization screen
- Top N rules lift screen
- Top N rules leverage screen
- Top N rules conviction screen
- Optimization graph screen

HOW TO RUN

1) START MONGODB
Make sure MongoDB is running locally.
Default connection used:
mongodb://127.0.0.1:27017/high_utility_project

2) BACKEND
Open terminal:
cd backend
npm install
copy .env.example .envct
npm run dev

3) FRONTEND
Open another terminal:
cd frontend
npm install
npm start

4) LOGIN FLOW
- First register a user using NewLogin
- Then login with registered username and password
- Upload sample_retail_dataset.csv or your own CSV file
- Click Upload first to display CSV content
- Then continue through all screens

NOTES
- UI does not show page numbers.
- All screens use blue / dark blue split layout.
- Advanced Apriori is implemented up to itemset size 3.
- Charts are included using Chart.js.


Latest update: Lift and conviction pages now include the same dual-table and dual-graph layout as leverage.
