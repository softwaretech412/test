# Event Discovery Hub

A modern event discovery platform built with React, TypeScript, and Tailwind CSS. The application allows users to browse, search, and discover events in their area, with special focus on an interactive map visualization and detailed event information.

## Features

- **Event Discovery**: Browse and search events with various filters
- **Interactive Map**: Visualize events on an interactive map with markers and glow effects
- **Event Details**: Detailed information for each event including lineup, location, reviews, and pricing
- **Responsive Design**: Works on mobile, tablet, and desktop devices
- **API Ready**: Components structured for API integration
- **Modern UI**: Clean and intuitive user interface with animations

## Tech Stack

- **Frontend**: React 18, TypeScript
- **Styling**: Tailwind CSS
- **State Management**: React Query for API caching and state management
- **Icons**: Lucide React
- **Animations**: Framer Motion
- **Build Tool**: Vite

## Project Structure

```
event-discovery-hub/
├── public/                 # Static assets
├── src/
│   ├── components/         # Reusable UI components
│   │   ├── ui/            # UI library components
│   │   └── Header.tsx     # Navigation header component
│   ├── pages/             # Page components
│   │   ├── Index.tsx      # Home page
│   │   ├── EventDetail.tsx # Event detail page (API ready)
│   │   └── MapPage.tsx    # Interactive map page (API ready)
│   ├── data/              # Static data and mock data
│   │   └── events.ts      # Event data
│   ├── hooks/             # Custom React hooks
│   ├── types/             # TypeScript type definitions
│   ├── styles/            # Global styles
│   └── App.tsx            # Main application component
├── package.json           # Dependencies and scripts
└── vite.config.ts         # Vite configuration
```

## API Integration

Both the event detail and map components are structured to work with API endpoints:

### Event Detail Page
- **Endpoint**: `/api/events/:id`
- **Query Key**: `['event', id]`
- **Response Format**:
  ```json
  {
    "id": "event_id",
    "title": "Event Title",
    "date": "Event Date",
    "time": "Event Time",
    "location": "Event Location",
    "venue": "Venue Name",
    "image": "Event Image URL",
    "attendees": 15000,
    "price": 688,
    "isFree": false,
    "isPromoted": true,
    "hasInfluencer": true,
    "artists": [
      {
        "name": "Artist Name"
      }
    ],
    "reviews": [
      {
        "id": "review_id",
        "user": "User Name",
        "avatar": "Avatar URL",
        "rating": 5,
        "date": "Date",
        "content": "Review Content"
      }
    ]
  }
  ```

### Map Page
- **Endpoint**: `/api/map-events`
- **Query Key**: `['map-events']`
- **Response Format**:
  ```json
  {
    "categories": ["Todos", "Bajo Mundo", "Club", "Electrónica", "Descubra"],
    "markers": [
      {
        "id": 1,
        "x": 52,
        "y": 35,
        "image": "/path/to/image.jpg",
        "borderColor": "border-white/40",
        "hasGlow": false
      }
    ]
  }
  ```

## Components Overview

### Header Component
- Navigation and branding
- Map toggle functionality
- Responsive design with mobile menu

### Event Detail Page
- Event information display
- Artist lineup
- Location and navigation
- Reviews section
- Pricing information
- Loading and error states

### Map Page
- Interactive map visualization
- Event markers with glow effects
- Category filtering
- Zoom functionality
- Loading and error states

### Index Page (Home)
- Event cards display
- Search functionality
- Carousel for featured events
- Category filtering
- Map toggle functionality

## API Ready Features

Both the Event Detail and Map components are built with API integration in mind:

1. **React Query Integration**: Uses `useQuery` for data fetching with built-in caching
2. **Loading States**: Displays loading indicators while fetching data
3. **Error Handling**: Shows user-friendly error messages when API calls fail
4. **Fallback Data**: Uses mock data when API is not available
5. **Conditional Rendering**: Only fetches data when required parameters exist

## Environment Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. The application will be available at `http://localhost:8080`

## Development Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally

## UI Components

The application uses a component-based architecture with reusable elements:

- **Buttons**: Various button styles for different actions
- **Cards**: Event cards with images and information
- **Forms**: Authentication forms with validation
- **Navigation**: Header, mobile menu, and tab navigation
- **Interactive Elements**: Expandable sections, dropdowns, and modals

## Styling

- **Tailwind CSS**: Utility-first CSS framework
- **Responsive Design**: Mobile-first approach with responsive breakpoints
- **Dark Theme**: Dark mode optimized design
- **Animations**: Smooth transitions and hover effects
- **Accessibility**: Proper ARIA attributes and focus states

## Future Enhancements

- **User Authentication**: Complete login/registration flow
- **Event Booking**: Integration with payment systems
- **Real-time Updates**: WebSocket integration for live event updates
- **Advanced Search**: More sophisticated filtering options
- **Social Features**: User profiles and social interactions