# QuickPick

QuickPick is a full-stack restaurant discovery application that allows users to find restaurants based on cuisine, location, price, rating, and distance. It also features a Random Pick option for users who are unsure of where to eat.

**Live Website:** [tryquickpick.com](https://www.tryquickpick.com/)

## Preview

<!-- Insert website screenshot here -->

![QuickPick Homepage](screenshots/homepage.png)

## Features

- Restaurant search by cuisine, location, landmark, or address.
- Browser geolocation and reverse geocoding.
- Filtering by price, rating, distance, and opening status.
- Random restaurant recommendations based on user preferences.
- Restaurant detail pages with opening hours, websites, and directions.
- City and cuisine guides with SEO-friendly dynamic pages.
- Responsive user interface.

## Tech Stack

| Category | Technologies |
| --- | --- |
| Frontend | Next.js, React, JavaScript, Tailwind CSS |
| Backend | Python, FastAPI, Pydantic |
| APIs | Google Places API, Google Geocoding API |

## Technical Implementation

- REST API connecting the Next.js frontend to the FastAPI backend.
- Haversine formula for calculating geographic distances and filtering restaurants within a selected radius.
- Server-side request validation using Pydantic.
- Dynamic routing, metadata, and sitemap generation for search engine optimization.

## Running Locally

### Prerequisites

- Node.js 20.9+
- Python 3.10+
- Google API key with Places API (New) and Geocoding API enabled.

### Backend

Copy `backend/.env.example` to `backend/.env` and configure your Google API key.

```env
GOOGLE_PLACES_API_KEY=your_api_key
```

From the project root:

```bash
cd backend
python -m pip install -r requirements.txt
python -m uvicorn main:app --reload
```

### Frontend

Copy `frontend/.env.local.example` to `frontend/.env.local`.

```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

In a separate terminal, from the project root:

```bash
cd frontend
npm ci
npm run dev
```

- Frontend: http://localhost:3000
- Backend API documentation: http://localhost:8000/docs
