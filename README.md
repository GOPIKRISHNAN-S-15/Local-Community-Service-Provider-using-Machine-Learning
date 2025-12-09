# 🏘️ Smart Local Community Service Provider Platform

**AI-Powered Service Provider Recommendation System with Machine Learning**

---

## 📋 Table of Contents
- [Project Overview](#project-overview)
- [Key Features](#key-features)
- [Technology Stack & Modules](#technology-stack--modules)
- [Machine Learning Models](#machine-learning-models)
- [New Features Implementation](#new-features-implementation)
- [Installation & Setup](#installation--setup)
- [Admin & User Credentials](#admin--user-credentials)
- [Project Structure](#project-structure)
- [API Endpoints](#api-endpoints)
- [Usage Guide](#usage-guide)

---

## 🎯 Project Overview

This is a **complete ML-powered web application** that connects users to verified local service providers in **Chennai, India**. The platform uses advanced machine learning algorithms for intelligent recommendations, reliability classification, and sentiment analysis of customer reviews.

**Location:** Chennai, Tamil Nadu, India  
**Currency:** Indian Rupees (₹)  
**Service Areas:** T Nagar, Anna Nagar, Velachery, Adyar, Mylapore, Chromepet, Tambaram, Porur, Guindy, and more

---

## ✨ Key Features

### 🔐 Authentication System
- **Admin Panel**: Full CRUD operations for managing service providers
- **User Registration**: New users can sign up with email verification
- **Secure Login**: Password hashing using Werkzeug security
- **Session Management**: Maintains user authentication state

### 🤖 Machine Learning Features
1. **Provider Reliability Classification** - Predicts provider trustworthiness
2. **Hybrid Recommendation Engine** - Personalized provider suggestions
3. **Sentiment Analysis** - Analyzes customer review sentiments
4. **Collaborative Filtering** - Based on user interaction patterns
5. **Location-Based Matching** - Chennai area-specific recommendations

### 🌐 User Features
- Browse 100+ verified service providers with enhanced UI
- Filter by service type, location, and ratings with improved responsive controls
- Get AI-powered recommendations with modern card layouts
- Submit and view reviews with sentiment scores
- Real-time provider search
- Interactive dashboard with analytics and improved data visualization

### 👨‍💼 Admin Features
- Add new service providers
- Edit provider information
- Delete providers
- View all users and reviews
- Manage platform statistics

---

## 🛠️ Technology Stack & Modules

### **5 Core Modules**

#### 1. **Backend Framework** - Flask 3.0.0
- RESTful API architecture
- Session-based authentication
- CORS support for cross-origin requests
- Database ORM with SQLAlchemy

#### 2. **Machine Learning** - scikit-learn 1.3.2
- Random Forest Classifier for reliability prediction
- Logistic Regression for multi-class classification
- StandardScaler for feature normalization
- Model persistence with joblib

#### 3. **Data Processing** - pandas 2.1.4 & numpy 1.26.2
- DataFrame manipulation for training data
- Numerical computations for ML algorithms
- Data aggregation and analysis
- Feature engineering pipelines

#### 4. **NLP & Sentiment Analysis** - TextBlob 0.17.1 & NLTK 3.8.1
- Real-time sentiment analysis on reviews
- Polarity score calculation (-1 to +1)
- Text preprocessing and tokenization
- Stopword removal and keyword extraction

#### 5. **Frontend Framework** - React 18 + TailwindCSS
- Modern, responsive UI design
- Component-based architecture
- State management with hooks
- Beautiful animations with Framer Motion

### **Additional Technologies**
- **Database**: SQLite (SQLAlchemy ORM)
- **Visualization**: Chart.js, matplotlib, seaborn
- **Security**: Werkzeug password hashing
- **HTTP Client**: Axios
- **Routing**: React Router 6
- **Icons**: React Icons
- **Notifications**: React Toastify

---

## 🧠 Machine Learning Models

### 1. **Random Forest Classifier**
- **Purpose**: Provider reliability classification
- **Algorithm**: Ensemble learning with 100 decision trees
- **Features**: 
  - Experience years
  - Rating (1-5)
  - Total jobs completed
  - Completion rate (%)
  - Response time (hours)
  - Verification status
- **Output Classes**:
  - Highly Reliable
  - Moderately Reliable
  - Low Reliability
- **Accuracy**: ~95% on test data
- **File**: `models/rf_classifier.pkl`

### 2. **Logistic Regression**
- **Purpose**: Multi-class classification backup
- **Algorithm**: Multinomial logistic regression
- **Max Iterations**: 1000
- **Class Weight**: Balanced
- **Accuracy**: ~80% on test data
- **File**: `models/lr_classifier.pkl`

### 3. **Hybrid Recommender System**
- **Purpose**: Personalized provider recommendations
- **Components**:
  - **Collaborative Filtering** (40%): User-provider interactions
  - **Content-Based Filtering** (30%): Provider features similarity
  - **Rating-Based** (20%): Average ratings
  - **Location-Based** (10%): Haversine distance calculation
- **Similarity Metric**: Cosine similarity
- **File**: `models/recommender.pkl`

### 4. **Sentiment Analyzer**
- **Purpose**: Review sentiment classification
- **Library**: TextBlob
- **Features**:
  - Polarity: -1 (negative) to +1 (positive)
  - Subjectivity: 0 (objective) to 1 (subjective)
- **Labels**: Positive, Neutral, Negative
- **Real-time**: Instant analysis on review submission

---

## 🆕 New Features Implementation

### 🔐 Email / Password Recovery System

#### Backend Implementation
- **New Models Added:**
  - `PasswordResetToken` model with fields: user_id, token, expires_at, used, created_at
  - 15-minute token expiration
  - Secure UUID token generation using `URLSafeTimedSerializer`

- **API Endpoints:**
  1. `POST /api/request-password-reset`
     - Accepts email address
     - Generates secure token
     - Stores token in database with 15-minute expiration
     - Sends password reset email via Flask-Mail
     - Returns success message (security best practice)

  2. `POST /api/reset-password/<token>`
     - Validates token with timestamp (max 15 minutes)
     - Checks token in database (not used)
     - Updates user password with Werkzeug hashing
     - Marks token as used
     - Returns success confirmation

- **Email Configuration:**
  - Flask-Mail integrated with SMTP support
  - Gmail SMTP configuration (smtp.gmail.com:587 TLS)
  - Environment variables for credentials
  - HTML email template with styled reset link

#### Frontend Implementation
- **Pages Created:**
  1. **ForgotPasswordPage.js** (`/forgot-password`)
     - Email input form
     - Success/error handling
     - Toast notifications
     - "Email Sent" confirmation view
     - Instructions for next steps
     - Resend link option

  2. **ResetPasswordPage.js** (`/reset-password/:token`)
     - Token extracted from URL params
     - New password + confirm password fields
     - Real-time password strength validation
     - Success confirmation with auto-redirect
     - Error handling for expired/invalid tokens

- **LoginPage.js Updated:**
  - Added "Forgot Password?" link (user login only)
  - Link positioned next to password field
  - Styled with purple theme

### 💸 Real-Time Booking & Simplified Payment System

#### Backend Implementation
- **New Models Added:**
  1. **Booking Model:**
     - Fields: user_id, provider_id, date, time_slot, status, payment_status, total_amount, service_description, created_at, updated_at
     - Status options: Pending, Confirmed, Completed, Cancelled
     - Payment status: Unpaid, Paid
     - Automatic timestamps

  2. **ServiceProvider Model Extended:**
     - Added `upi_id` field for UPI payments
     - Added `qr_code_url` field for QR code image path
     - Added `price_range` field (e.g., "₹300–₹1500")

- **API Endpoints:**
  1. `POST /api/bookings/create`
     - Creates new booking
     - Requires: provider_id, date, time_slot, total_amount
     - Optional: service_description
     - Returns booking details with provider info

  2. `GET /api/bookings/user/<user_id>`
     - Fetches all bookings for a user
     - Ordered by created_at (descending)
     - Includes provider details
     - User can only see own bookings (unless admin)

  3. `GET /api/bookings/all`
     - Admin-only endpoint
     - Returns all bookings from all users
     - Full booking + user + provider details

  4. `POST /api/bookings/payment/confirm`
     - Accepts booking_id
     - Marks payment_status as "Paid"
     - Updates status to "Confirmed"
     - Returns updated booking

  5. `PUT /api/bookings/<booking_id>/status`
     - Admin-only endpoint
     - Updates booking status
     - Valid statuses: Pending, Confirmed, Completed, Cancelled

#### Frontend Implementation
- **Pages Created:**

  1. **BookingPage.js** (`/booking/:providerId`)
     - Provider information display
     - Date picker (min: today)
     - Time slot selector (8 predefined slots)
     - Amount input (pre-filled from price_range)
     - Service description textarea
     - Total summary with visual breakdown
     - "Proceed to Payment" button
     - Navigates to PaymentPage after booking creation

  2. **PaymentPage.js** (`/payment/:bookingId`)
     - Booking summary display
     - Demo QR code placeholder (large, centered)
     - UPI ID display with copy-to-clipboard
     - Payment instructions (step-by-step)
     - "I Have Paid" confirmation button
     - Demo mode notice
     - Redirect to bookings after confirmation

  3. **BookingsListPage.js** (`/bookings`)
     - Lists all user bookings
     - Filter tabs: All, Pending, Paid, Completed
     - Each booking card shows:
       - Provider name and service type
       - Status and payment status badges
       - Date, time slot, amount
       - Service description (if any)
       - Action buttons (Complete Payment, View Provider)
     - Empty state with "Browse Services" CTA
     - Real-time status updates
     - Responsive grid layout

- **Updated Pages:**
  1. **ServicesPage.js:**
     - Added "Book Now" button next to "View Details"
     - Split button layout (50/50)
     - Green gradient for booking button
     - Direct navigation to booking page

  2. **App.js:**
     - Added routes: `/forgot-password`, `/reset-password/:token`
     - Added routes: `/booking/:providerId`, `/payment/:bookingId`, `/bookings`
     - Imported all new page components

  3. **Sidebar.js:**
     - Added "My Bookings" to user navigation (main section)
     - Added "All Bookings" to admin navigation (main section)
     - Uses `FaCalendarCheck` icon
     - Always visible when logged in

### 🛠️ Technologies & Tools Used in New Features

#### Backend Dependencies Added
- `Flask-Mail==0.9.1` - Email sending
- `itsdangerous==2.1.2` - Secure token generation

#### Frontend Components & Libraries
- `react-router-dom` - Enhanced routing for new pages
- `react-icons` - Additional icons for UI elements
- `react-toastify` - User notifications
- `framer-motion` - Smooth animations
- `axios` - HTTP client for API calls

### 🎯 Implementation Logic

#### Password Recovery Flow
1. User clicks "Forgot Password?" on login page
2. Enters email address
3. Receives "Email Sent" confirmation
4. Clicks reset link from email
5. Enters new password (with validation)
6. Sees success message
7. Auto-redirects to login (3 seconds)

#### Service Booking Flow
1. User browses services
2. Clicks "Book Now" on provider card
3. Fills booking form (date, time, amount, description)
4. Reviews booking summary
5. Clicks "Proceed to Payment"
6. Sees QR code and UPI ID
7. Makes payment (demo mode)
8. Clicks "I Have Paid"
9. Booking confirmed, status updated
10. Redirected to "My Bookings"

#### Security Features
- Secure token generation with 15-minute expiration
- One-time use tokens
- Database token validation
- Werkzeug password hashing
- User authentication required for bookings
- Admin privileges for all bookings
- Session-based authentication
- Input validation on backend
- SQL injection protection (SQLAlchemy ORM)

## 🚀 Installation & Setup

### Prerequisites
- Python 3.8+ installed
- Node.js 16+ and npm
- Git (optional)

### Step 1: Clone or Download Project
```bash
# If using Git
git clone <repository-url>
cd Pro-1

# Or download and extract the ZIP file
```

### Step 2: Backend Setup
```bash
cd backend

# Create virtual environment (optional but recommended)
python -m venv venv
venv\Scripts\activate  # On Windows
# source venv/bin/activate  # On Linux/Mac

# Install Python dependencies
pip install -r requirements.txt

# Initialize database and train ML models
python initialize.py
```

**This will:**
- Create SQLite database
- Generate 100 service providers with Indian names
- Create 50 demo users
- Generate 300+ reviews
- Train ML models (Random Forest, Logistic Regression)
- Create admin account
- Save trained models

### Step 3: Frontend Setup
```bash
cd ../frontend

# Install npm dependencies
npm install

# Start development server
npm start
```

### Step 4: Launch Application
```bash
# From project root directory
START_PROJECT.bat  # Windows

# Or run manually:
# Terminal 1: cd backend && python app.py
# Terminal 2: cd frontend && npm start
```

---

## 🔑 Admin & User Credentials

### Admin Login
**Access admin panel to manage providers**

```
Username: admin
Password: Admin@123
Email: admin@smartcommunity.com
```

**Admin Capabilities:**
- View all service providers
- Add new providers
- Edit provider details
- Delete providers
- View all users
- Access platform statistics

### Demo User Accounts
**50 pre-registered users available**

```
Email Pattern: user1@email.com to user50@email.com
Password (All): User@123
```

**Example Login:**
```
Email: user1@email.com
Password: User@123
```

### New User Registration
Users can register with:
- Full Name
- Email (unique)
- Password (minimum 6 characters)
- Phone Number (optional)
- Location in Chennai (optional)

---

## 📁 Project Structure

```
Pro-1/
├── backend/                      # Flask Backend
│   ├── app.py                   # Main Flask application
│   ├── models.py                # Database models (User, Admin, Provider, Review)
│   ├── config.py                # Configuration settings
│   ├── ml_classifier.py         # ML classification models
│   ├── recommender.py           # Recommendation engine
│   ├── sentiment_analyzer.py    # Sentiment analysis
│   ├── data_generator.py        # Generate sample data
│   ├── initialize.py            # Database & ML initialization
│   ├── requirements.txt         # Python dependencies
│   └── models/                  # Saved ML models
│       ├── rf_classifier.pkl
│       ├── lr_classifier.pkl
│       ├── scaler.pkl
│       └── recommender.pkl
│
├── frontend/                     # React Frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── Button.js       # Standardized button component
│   │   │   ├── Card.js         # Consistent card designs
│   │   │   ├── Input.js        # Styled form inputs
│   │   │   ├── Select.js       # Styled dropdown components
│   │   │   ├── LoadingSpinner.js # Customizable loading indicators
│   │   │   ├── Skeleton.js     # Content placeholders
│   │   │   ├── Modal.js        # Animated dialog components
│   │   │   ├── LazyImage.js    # Image component with lazy loading
│   │   │   ├── Navbar.js       # Navigation bar
│   │   │   └── Footer.js       # Page footer
│   │   │   └── README.md       # Component documentation
│   │   ├── hooks/
│   │   │   └── useDebounce.js  # Performance optimization hook
│   │   ├── pages/
│   │   │   ├── HomePage.js            # Landing page
│   │   │   ├── LoginPage.js           # Login page
│   │   │   ├── RegisterPage.js        # User registration
│   │   │   ├── AdminDashboard.js      # Admin panel
│   │   │   ├── ServicesPage.js        # Browse providers
│   │   │   ├── RecommendationsPage.js # AI recommendations
│   │   │   ├── FeedbackPage.js        # Submit reviews
│   │   │   ├── DashboardPage.js       # Analytics
│   │   │   └── ProviderDetailPage.js  # Provider profile
│   │   ├── App.js              # Main app component
│   │   ├── api.js              # API client
│   │   └── index.css           # Global styles
│   ├── package.json            # npm dependencies
│   └── tailwind.config.js      # TailwindCSS config
│
├── START_PROJECT.bat            # Launch script
└── README.md                    # This file
```

---

## 🌐 API Endpoints

### Authentication
```
POST   /api/admin/login         # Admin login
POST   /api/user/register       # User registration
POST   /api/user/login          # User login
POST   /api/logout              # Logout
GET    /api/check-auth          # Check authentication status
```

### Service Providers
```
GET    /api/providers           # List all providers (with filters)
GET    /api/providers/:id       # Get provider details
POST   /api/providers           # Create provider (Admin only)
PUT    /api/providers/:id       # Update provider (Admin only)
DELETE /api/providers/:id       # Delete provider (Admin only)
GET    /api/service-types       # Get service categories
```

### Reviews
```
GET    /api/reviews             # Get all reviews
POST   /api/reviews             # Submit review (auto-sentiment)
GET    /api/provider/:id/sentiment_summary  # Sentiment summary
```

### Machine Learning
```
POST   /api/classify_provider   # ML reliability prediction
POST   /api/recommend_providers # Personalized recommendations
POST   /api/analyze_review      # Sentiment analysis
```

### Statistics
```
GET    /api/stats               # Platform statistics
```

---

## 📖 Usage Guide

### For End Users

1. **Registration**
   - Click "Register" on homepage
   - Fill in details (name, email, password)
   - Choose Chennai location
   - Submit to create account

2. **Login**
   - Enter email and password
   - Click "Login"
   - Access personalized features

3. **Browse Providers**
   - Go to "Services" page
   - Filter by service type, location, rating
   - View provider profiles

4. **Get Recommendations**
   - Navigate to "AI Recommendations"
   - System shows top 5 personalized matches
   - Based on your interactions and location

5. **Submit Reviews**
   - Go to "Feedback" page
   - Select provider
   - Give rating (1-5 stars)
   - Write review
   - Get instant sentiment analysis

### For Administrators

1. **Login as Admin**
   - Use admin credentials
   - Access admin dashboard

2. **Manage Providers**
   - **Add**: Click "Add Provider", fill form
   - **Edit**: Click edit icon, modify details
   - **Delete**: Click delete icon, confirm

3. **View Analytics**
   - Platform statistics
   - User distribution
   - Review sentiments
   - Provider reliability charts

---

## 💰 Currency & Pricing

All pricing and financial data displayed in **Indian Rupees (₹)**

**Sample Service Rates** (Auto-generated):
- Electrician: ₹300 - ₹1500 per visit
- Plumber: ₹400 - ₹2000 per job
- Tutor: ₹500 - ₹2500 per month
- Driver: ₹8000 - ₹25000 per month
- Carpenter: ₹600 - ₹3000 per day
- Cleaner: ₹300 - ₹1000 per day
- Gardener: ₹400 - ₹1500 per day
- Painter: ₹500 - ₹2500 per day

---

## 📊 Sample Data

- **Service Providers**: 100 (with Indian names)
- **Users**: 50 registered demo users
- **Reviews**: 300+ with sentiment analysis
- **Interactions**: 500+ user-provider interactions
- **Locations**: 15 areas across Chennai
- **Service Categories**: 8 types

---

## 🎨 UI Features

- **Modern Component Library** - Reusable, consistent components (Button, Card, Input, Select, etc.)
- **Enhanced Design System** - Unified color palette, typography, and spacing
- **Improved Responsive Design** - Optimized for all screen sizes with mobile-first approach
- **Accessibility Features** - WCAG compliant with proper ARIA attributes and keyboard navigation
- **Performance Optimizations** - Lazy loading, skeleton loading, and debounced inputs
- **Gradient Color Themes** (Purple, Blue, Orange)
- **Framer Motion Animations**
- **Interactive Charts** (Chart.js)
- **Toast Notifications**
- **Loading States**
- **Error Handling**

---

## 🔧 Troubleshooting

**Backend won't start:**
```bash
# Ensure Python packages installed
pip install -r backend/requirements.txt

# Run initialization
cd backend
python initialize.py
```

**Frontend errors:**
```bash
# Clear cache and reinstall
cd frontend
rm -rf node_modules package-lock.json
npm install
```

**Database issues:**
```bash
# Delete and recreate
cd backend
rm community_service.db
python initialize.py
```

---

## 📝 Development Notes

- Backend runs on: **http://localhost:5000**
- Frontend runs on: **http://localhost:3000** or **http://localhost:3001**
- Database: **SQLite** (community_service.db)
- ML Models saved in: **backend/models/**
- First setup takes 5-10 minutes for ML training

---

## 🎉 Features Summary

✅ User Registration & Login  
✅ Admin Panel with CRUD operations  
✅ 100 Indian service providers  
✅ Chennai locations (15 areas)  
✅ Indian Rupee (₹) pricing  
✅ ML-powered recommendations  
✅ Sentiment analysis on reviews  
✅ Interactive charts & visualizations  
✅ Responsive design  
✅ Real-time search & filters  
✅ Session-based authentication  

---

## 📧 Support

For issues or questions:
- Check API at: http://localhost:5000/
- Review logs in backend terminal
- Verify ML models in `backend/models/`

---

## 🏆 Credits

**Built with:**
- Flask (Python Web Framework)
- React (JavaScript Library)
- scikit-learn (Machine Learning)
- TextBlob (NLP)
- TailwindCSS (Styling)
- Chart.js (Visualizations)

**Developed in 2025** for Smart Community Service Provider Platform

---

**Made with ❤️ in Chennai, India 🇮🇳**
