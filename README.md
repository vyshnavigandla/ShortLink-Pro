<<<<<<< HEAD
# URL Shortener Service

> API to create short urls using Node, Express and MongoDB

## Quick Start

```bash
# Install dependencies
npm install

# Edit the default.json file with your mongoURI and baseUrl
# Use production.json in production env

# Run
npm start
```

## Endpoint to create short url

### POST api/url/shorten

{ "longUrl": "xxxx" }
=======
# ShortLink Pro – URL Shortener Service

## Overview

ShortLink Pro is a full-stack URL Shortener web application developed using Node.js, Express.js, MongoDB, HTML, CSS, and JavaScript. The application converts long URLs into short, shareable links while providing secure redirection and basic click analytics.

Inspired by popular URL shortening platforms, this project demonstrates backend API development, database integration, URL routing, analytics tracking, and responsive frontend design.



## Features

* Generate short URLs from long URLs
* Secure URL redirection
* Click tracking analytics
* MongoDB database integration
* RESTful API architecture
* Copy short URL functionality
* Open short URL directly from the interface
* Responsive and modern UI design
* Error handling and URL validation


## Technology Stack

### Frontend

* HTML5
* CSS3
* JavaScript

### Backend

* Node.js
* Express.js

### Database

* MongoDB
* Mongoose

### Additional Packages

* dotenv
* shortid
* valid-url
* nodemon


## How It Works

1. User enters a long URL.
2. Frontend sends a request to the backend API.
3. Backend validates the URL.
4. A unique short code is generated.
5. URL information is stored in MongoDB.
6. A shortened URL is returned to the user.
7. When the short URL is accessed, the system redirects to the original URL.
8. Click count is updated for analytics purposes.


## API Endpoints

### Create Short URL

```http
POST /shorten
```

Used to:

* Accept a long URL from the user
* Generate a unique short URL
* Store URL information in MongoDB

### Redirect URL

```http
GET /:code
```

Used to:

* Retrieve the original URL
* Redirect users automatically
* Update click analytics


## UI/UX Highlights

* Modern Bitly-inspired interface
* Mobile responsive design
* Interactive buttons and animations
* Professional color palette
* Font Awesome icons integration
* User-friendly workflow

## Learning Outcomes

This project helped strengthen skills in:

* Node.js Development
* Express.js Framework
* MongoDB Integration
* REST API Development
* Frontend and Backend Integration
* URL Routing and Redirection
* Responsive Web Design
* Error Handling and Debugging


## Future Enhancements

* User Authentication
* Custom Short URLs
* QR Code Generation
* Advanced Analytics Dashboard
* Link Expiration Feature
* Cloud Deployment
* User Management System


## Author

**Gandla Vyshnavi**

M.Tech Student


>>>>>>> c478af9eb6b0ead528f8cf5e34c7ee47b544831f
"# ShortLink-Pro" 
