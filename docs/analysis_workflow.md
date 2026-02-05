# Brent Oil Prices Analysis Workflow

## 1. Data Acquisition & Preparation
- Load historical Brent oil prices dataset
- Convert Date column to datetime format
- Handle missing values and outliers
- Create derived features (returns, volatility)

## 2. Exploratory Data Analysis (EDA)
- Time series decomposition (trend, seasonality, residuals)
- Stationarity testing (ADF test)
- Volatility analysis (rolling standard deviation)
- Distribution analysis of returns

## 3. Event Research & Compilation
- Research major geopolitical/economic events
- Create structured event database
- Map events to timeline

## 4. Change Point Modeling
- Implement Bayesian change point detection
- Model specification with PyMC
- MCMC sampling and convergence checking
- Posterior analysis and interpretation

## 5. Impact Quantification
- Calculate pre/post change point statistics
- Compute percentage changes
- Statistical significance testing

## 6. Visualization & Dashboard Development
- Create interactive visualizations
- Build Flask API backend
- Develop React frontend dashboard

## 7. Insight Generation & Reporting
- Correlate change points with events
- Generate actionable insights
- Create final report and presentation