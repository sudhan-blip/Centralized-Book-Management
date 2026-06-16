# CLMS - Centralized Library Management System
## System Architecture Document

### Architecture Overview

CLMS follows a **3-tier architecture**:

1. **Presentation Tier** - React.js SPA (Single Page Application)
2. **Application Tier** - Node.js Express REST API
3. **Data Tier** - MySQL Relational Database

### Architecture Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                    CLIENT (Browser)                          │
│  ┌───────────────────────────────────────────────────────┐  │
│  │              React.js Single Page App                  │  │
│  │  ┌──────────┐ ┌──────────┐ ┌──────────────────────┐  │  │
│  │  │ Public   │ │ Admin    │ │ Shared Components    │  │  │
│  │  │ Modules  │ │ Module   │ │ (Nav, Footer, UI)    │  │  │
│  │  └──────────┘ └──────────┘ └──────────────────────┘  │  │
│  └───────────────────────────────────────────────────────┘  │
│                           │ REST API (Axios HTTP)            │
└───────────────────────────┼─────────────────────────────────┘
                            │
┌───────────────────────────┼─────────────────────────────────┐
│              Express.js Backend Server                       │
│  ┌───────────────────────────────────────────────────────┐  │
│  │  Routes → Controllers → Services → Models (Sequelize) │  │
│  └───────────────────────────────────────────────────────┘  │
│                           │                                   │
│           ┌───────────────┴───────────────┐                   │
│           │           MySQL Database       │                   │
│           │  (Normalized Schema - 8 Tables)│                   │
│           └───────────────────────────────┘                   │
└─────────────────────────────────────────────────────────────┘
```

### Data Flow

1. User interacts with React UI
2. Axios sends HTTP requests to Express API
3. Express routes handle request routing
4. Controllers process business logic
5. Services handle complex operations
6. Models (Sequelize ORM) interact with MySQL
7. Response flows back through the chain

### Component Architecture

```
├── Public Section (No Auth Required)
│   ├── Homepage
│   ├── Search Books
│   ├── Book Details
│   ├── Browse by Department
│   ├── Browse by Category
│   └── FAQ
│
└── Admin Section (Auth Required)
    ├── Dashboard
    ├── Book Management
    ├── Copy Management
    ├── Location Management
    ├── Department Management
    ├── Category Management
    └── FAQ Management
```

### Security Architecture

- JWT-based authentication for admin
- Password hashing with bcrypt
- Input validation & sanitization
- CORS configuration
- Rate limiting
- SQL injection protection via ORM
- XSS protection
- Environment variable management

### Performance Considerations

- Database indexing on search fields
- API pagination
- Lazy loading in React
- Optimized database queries
- Connection pooling
- Response caching headers

### Scalability

- Stateless API design
- Horizontal scaling ready
- Microservices-ready architecture
- CI/CD pipeline ready
- Docker containerization ready