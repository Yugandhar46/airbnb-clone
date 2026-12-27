# 🏔️ Gipsey – Discover. Explore. Stay.

**Gipsey** is a full-stack travel accommodation platform inspired by Airbnb. It allows users to discover beautiful destinations, explore available properties, create listings, and share their experiences through reviews and ratings.

The platform provides a simple and user-friendly experience for discovering memorable places to stay.

## 🌍 Features

- **User Authentication:** Secure user registration and login using Passport.js.
- **Property Listings:** Create, view, edit, and delete property listings.
- **Image Uploads:** Upload and store property images using Cloudinary.
- **Search Functionality:** Search properties by title, location, and country.
- **Category Filtering:** Filter properties by categories such as Mountains, Beaches, Cities, Countryside, and Camping.
- **Price Sorting:** Sort properties from low to high or high to low.
- **Reviews & Ratings:** Users can submit reviews and ratings for properties.
- **Ownership Authorization:** Only listing owners can edit or delete their own properties.
- **Responsive Design:** User-friendly interface for desktop and mobile devices.

## 🛠️ Technologies Used

### Frontend
- HTML5
- CSS3
- Bootstrap 5
- EJS (Embedded JavaScript Templates)
- JavaScript

### Backend
- Node.js
- Express.js

### Database
- MongoDB
- Mongoose

### Authentication & Storage
- Passport.js
- Express Session
- Connect-Mongo
- Cloudinary

### Development Tools
- Visual Studio Code
- Git
- GitHub
- npm

## 📂 Project Structure

```text
airbnb-clone/
│
├── config/
│   ├── cloudinary.js
│   └── passport.js
│
├── controllers/
│   ├── listingController.js
│   ├── reviewController.js
│   └── userController.js
│
├── middleware/
│   ├── auth.js
│   └── upload.js
│
├── models/
│   ├── listing.js
│   ├── review.js
│   └── user.js
│
├── routes/
│   ├── listing.js
│   ├── review.js
│   └── user.js
│
├── views/
│   ├── home.ejs
│   ├── listings/
│   └── users/
│
├── .gitignore
├── app.js
├── package.json
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/Yugandhar46/airbnb-clone.git
```

### 2. Navigate to the project folder

```bash
cd airbnb-clone
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the root directory and configure the required MongoDB, session, and Cloudinary credentials according to the project configuration.

**Important:** Never upload your `.env` file or private credentials to GitHub.

### 5. Start the application

```bash
npm start
```

Open your browser and visit:

`http://localhost:3000`

## 🎯 Project Objective

The main objective of Gipsey is to develop a full-stack web application that demonstrates practical knowledge of frontend development, backend development, database management, authentication, image storage, and CRUD operations.

## 👨‍💻 Developer

**Yugandhar C.**

Computer Science and Engineering Student

Sri Venkateshwara College of Engineering

## ⭐ Acknowledgement

Developed as part of a Full Stack Development internship project.

**Gipsey – Discover. Explore. Stay.**



## 📸 Project Screenshots

### Homepage
![Gipsey Homepage](screenshots/homepage.png)

### Login Page
![Login Page](screenshots/login.png)

### Sign Up Page
![Sign Up Page](screenshots/signup.png)

### Explore Destinations
![Explore Destinations](screenshots/explore-destinations.png)

### Explore Beautiful Stays
![Explore Stays](screenshots/explore-stays.png)

### Property Listings
![Property Listings](screenshots/property-listings.png)

### About the Founder
![About Gipsey](screenshots/about-founder.png)