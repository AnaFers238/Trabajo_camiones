# Community Truck Detection App Architecture

## Context

The Community Truck Detection App leverages a Teachable Machine model to identify community trucks (specifically blue and white variants) from user-captured images. The end-to-end system flow begins with users opening the app and accessing their device's camera. They capture an image of a vehicle, which is processed locally by the AI model for classification. If a community truck is detected, the app retrieves and displays the truck's current route information. Users can then enter a destination, prompting the system to process the request and send a confirmation message (e.g., via SMS or in-app notification), confirming pickup or route adjustment.

This architecture ensures privacy by performing AI inference on-device, minimizes latency for real-time interactions, and integrates backend services for route management and notifications. The system supports community transport scenarios, such as requesting rides from identified trucks.

## System Components

### 1. Frontend (Mobile App)
- **Purpose**: Handles user interface, camera access, image capture, and display of results.
- **Key Features**:
  - Camera integration for real-time image capture.
  - UI for route visualization and destination input.
  - Local AI model integration for classification.
- **Technology**: React Native for cross-platform mobile development.

### 2. AI Model Layer
- **Purpose**: Performs image classification to detect community trucks.
- **Details**:
  - Based on Teachable Machine (TensorFlow.js model).
  - Input: 224x224 RGB images.
  - Output: Binary classification (community truck vs. other) with confidence scores (~90% accuracy).
  - Runs client-side for privacy and low latency.
- **Technology**: TensorFlow.js.

### 3. Backend API
- **Purpose**: Manages data requests, route calculations, and notification dispatching.
- **Key Features**:
  - RESTful API endpoints for fetching truck routes and processing destination requests.
  - Integration with mapping services for route visualization and pickup calculations.
  - Handles user authentication and request validation.
- **Technology**: Node.js with Express.js.

### 4. Database
- **Purpose**: Stores truck routes, schedules, user data, and request history.
- **Structure**: Flexible schema for route data (e.g., stops, times, GPS coordinates).
- **Technology**: MongoDB with Mongoose ODM.

### 5. Notification Service
- **Purpose**: Sends confirmation messages to users after processing requests.
- **Methods**: Push notifications or SMS.
- **Technology**: Firebase Cloud Messaging or Twilio.

### 6. External Services
- **Mapping API**: For route display, destination calculations, and geolocation (e.g., Google Maps API).
- **Optional**: GPS tracking for real-time truck locations.

## Data Flow

The following Mermaid diagram illustrates the end-to-end data flow:

```mermaid
graph TD
    A[User Opens App] --> B[Grant Camera Permission]
    B --> C[Capture Image via Camera]
    C --> D[Send Image to Local AI Model]
    D --> E[Model Classifies: Community Truck?]
    E -->|Yes| F[Query Backend for Truck Route]
    F --> G[Backend Fetches Route from Database]
    G --> H[Display Route on App]
    H --> I[User Enters Destination]
    I --> J[Send Request to Backend]
    J --> K[Backend Processes Request: Validate & Calculate]
    K --> L[Store Request in Database]
    L --> M[Trigger Notification Service]
    M --> N[Send Confirmation Message to User]
    E -->|No| O[Display 'Not a Community Truck' Message]
```

### Key Interactions
- **Frontend ↔ AI Model**: Local inference, no network required.
- **Frontend ↔ Backend**: HTTPS API calls for route data and requests.
- **Backend ↔ Database**: CRUD operations for data retrieval/storage.
- **Backend ↔ External Services**: API calls for mapping and notifications.

## Recommended Technologies and Tools

- **Frontend Development**:
  - React Native: For building the mobile app.
  - react-native-camera: For camera access.
  - @tensorflow/tfjs-react-native: For integrating the Teachable Machine model.

- **Backend Development**:
  - Node.js/Express.js: For API server.
  - JWT: For user authentication.

- **Database**:
  - MongoDB: For flexible, document-based storage.

- **AI/ML**:
  - TensorFlow.js: Already used; consider model optimization tools like TensorFlow Model Optimization Toolkit for mobile performance.

- **Mapping and Notifications**:
  - Google Maps API: For routing and geolocation.
  - Firebase Cloud Messaging: For push notifications.
  - Twilio: For SMS confirmations.

- **Deployment and DevOps**:
  - AWS (EC2, Lambda) or Firebase: For hosting backend and database.
  - Docker: For containerization.
  - GitHub Actions: For CI/CD pipelines.

- **Development Tools**:
  - VS Code: For coding.
  - Postman: For API testing.
  - Figma: For UI/UX design.

## Performance, Security, and Scalability Considerations

### Performance
- **AI Inference**: Target <500ms on mid-range devices; use model quantization to reduce size and improve speed. Cache model in app storage.
- **Network Efficiency**: Minimize API calls by caching route data locally; use efficient JSON payloads.
- **Battery Optimization**: Limit camera processing to on-demand; avoid continuous inference.
- **Monitoring**: Implement app performance monitoring (e.g., Firebase Performance Monitoring) to track inference times and API response times.

### Security
- **Data Privacy**: Images are processed locally; never transmit raw images to servers unless explicitly consented.
- **Permissions**: Request camera access only when needed; handle permission denials gracefully.
- **API Security**: Use HTTPS for all communications; implement OAuth/JWT for user authentication.
- **Data Encryption**: Encrypt sensitive user data (e.g., locations) at rest and in transit.
- **Compliance**: Adhere to GDPR/CCPA for user data handling.

### Scalability
- **Backend Scaling**: Use load balancers and auto-scaling groups (e.g., AWS ELB) to handle increased user load.
- **Database Scaling**: Implement sharding and indexing in MongoDB for large datasets.
- **Microservices**: If the app grows, refactor backend into microservices (e.g., separate route service, notification service).
- **CDN**: Use Content Delivery Networks for static assets and cached data.
- **Monitoring and Logging**: Integrate tools like Prometheus and ELK stack for real-time monitoring and issue resolution.

## Implementation Roadmap

1. **Phase 1: Core Setup**
   - Set up React Native project and integrate camera.
   - Load and test Teachable Machine model locally.

2. **Phase 2: Backend and Database**
   - Build Express.js API and MongoDB setup.
   - Implement route fetching and request processing.

3. **Phase 3: Integrations**
   - Add mapping API for route display.
   - Integrate notification service.

4. **Phase 4: Testing and Optimization**
   - Conduct unit/integration tests.
   - Optimize model performance and security audits.

5. **Phase 5: Deployment**
   - Deploy to app stores and cloud infrastructure.
   - Monitor and iterate based on user feedback.

This architecture provides a solid foundation for the Community Truck Detection App, balancing on-device AI for privacy with cloud services for dynamic features. Developers can use this blueprint to build a scalable, secure, and user-friendly application.