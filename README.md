# AI-Powered Queue Management System - Frontend README

## Overview
Angular 17 frontend for the Queue Management System with responsive UI and real-time updates.

## Building

### Prerequisites
- Node.js 18+ and npm
- Angular CLI 17

### Installation

```bash
cd frontend

# Install dependencies
npm install

# Install Angular CLI globally (if needed)
npm install -g @angular/cli@17
```

## Project Structure

```
frontend/
├── src/
│   ├── app/
│   │   ├── components/          # UI components
│   │   ├── services/            # API services
│   │   ├── models/              # TypeScript interfaces
│   │   ├── app.module.ts        # Root module
│   │   ├── app.component.ts     # Root component
│   │   └── app.component.html/css
│   ├── assets/                  # Static files
│   ├── environments/            # Environment configs
│   ├── index.html               # HTML entry point
│   ├── main.ts                  # Angular bootstrap
│   └── styles.css               # Global styles
├── angular.json                 # Angular CLI config
├── tsconfig.json                # TypeScript config
├── package.json                 # Dependencies
└── README.md
```

## Running

### Development Server

```bash
# Start development server
npm start

# Or using Angular CLI
ng serve

# Specify custom port
ng serve --port 4201
```

Navigate to `http://localhost:4200/`

### Production Build

```bash
# Build for production
npm run build

# Or using Angular CLI
ng build --configuration production
```

Output is in the `dist/` directory.

## Services

### Token Service (`TokenService`)
- Book tokens
- Retrieve token information
- Get user's token history
- Update token status

### Queue Service (`QueueService`)
- Join queue
- Get queue status for service
- Check queue position
- Mark as served
- Get pending count

### AI Agent Service (`AiAgentService`)
- Send queries to AI agent
- Get document requirements
- Predict wait times
- Get step-by-step guidance
- Health check

## Models

### Token
```typescript
interface Token {
  id: number;
  tokenNumber: string;
  userId: number;
  serviceId: number;
  status: string;
  bookingTime: Date;
  estimatedWaitTime: number;
}
```

### Queue
```typescript
interface Queue {
  id: number;
  serviceId: number;
  tokenId: number;
  queuePosition: number;
  joinedAt: Date;
  servedAt: Date;
}
```

### User
```typescript
interface User {
  id: number;
  name: string;
  email: string;
  phone: string;
  aadharNumber: string;
  address: string;
}
```

## API Configuration

Backend URL is configured in service classes:

```typescript
private apiUrl = 'http://localhost:8080/api';
```

For production, update to your backend URL.

## Components Structure

### Root Component
- App component with navigation
- Main layout and routing

### Potential Components (to be added)
- Token Booking Component
- Queue Tracker Component
- AI Chat Component
- Dashboard Component

### Component Example
```typescript
@Component({
  selector: 'app-token-booking',
  templateUrl: './token-booking.component.html',
  styleUrls: ['./token-booking.component.css']
})
export class TokenBookingComponent {
  constructor(private tokenService: TokenService) {}
  
  bookToken(tokenData) {
    this.tokenService.bookToken(tokenData).subscribe(
      response => console.log(response),
      error => console.error(error)
    );
  }
}
```

## Styling

### Global Styles
- `src/styles.css` - Global CSS

### Component Styles
- `src/app/app.component.css` - Root component styles
- Each component has its own `*.component.css`

### Bootstrap/UI Framework
- Pure CSS used for simplicity
- Can add Angular Material or Bootstrap if needed

## HTTP Client

Services use Angular's `HttpClientModule`:

```typescript
import { HttpClient } from '@angular/common/http';

constructor(private http: HttpClient) {}

getToken(tokenNumber: string): Observable<Token> {
  return this.http.get<Token>(`${this.apiUrl}/${tokenNumber}`);
}
```

## Environment Configuration

### Environment Files
- `src/environments/environment.ts` - Development
- `src/environments/environment.prod.ts` - Production

### Example
```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:8080/api'
};
```

## Modules

### App Module
Declares main component and imports:
- `BrowserModule` - Browser support
- `HttpClientModule` - HTTP requests
- `FormsModule` - Form handling

### Feature Modules (Recommended)
- Create modules for major features
- Lazy load for better performance

## Routing

Configure routes in `app-routing.module.ts` (to be created):

```typescript
const routes: Routes = [
  { path: '', component: DashboardComponent },
  { path: 'book-token', component: TokenBookingComponent },
  { path: 'queue', component: QueueTrackerComponent },
  { path: 'ai', component: AIChatComponent }
];
```

## Forms

### Template-driven Forms
```html
<form #tokenForm="ngForm" (ngSubmit)="bookToken()">
  <input name="serviceId" [(ngModel)]="serviceId" required>
  <button type="submit">Book Token</button>
</form>
```

### Reactive Forms (Recommended)
```typescript
this.form = this.fb.group({
  serviceId: ['', Validators.required],
  userId: ['', Validators.required]
});
```

## Error Handling

Add HTTP error interceptor (recommended):

```typescript
@Injectable()
export class ErrorInterceptor implements HttpInterceptor {
  intercept(req: HttpRequest<any>, next: HttpHandler) {
    return next.handle(req).pipe(
      catchError(error => {
        console.error('HTTP Error:', error);
        return throwError(() => error);
      })
    );
  }
}
```

## Testing

### Unit Tests
```bash
ng test
```

### E2E Tests
```bash
ng e2e
```

## Linting

```bash
npm run lint
```

## Build & Deployment

### Development
```bash
npm start
```

### Production
```bash
npm run build
# Deploy dist/ folder to web server
```

### Docker
```bash
docker build -f ../docker/Dockerfile-frontend -t queue-mgmt-frontend:1.0.0 .
docker run -p 4200:80 queue-mgmt-frontend:1.0.0
```

## Performance Optimization

1. **Lazy Loading**: Load modules on demand
2. **OnPush Change Detection**: Optimize rendering
3. **TrackBy in *ngFor**: Improve list rendering
4. **HTTP Caching**: Implement request caching
5. **Compression**: Enable gzip in production

## Security Tips

1. Sanitize user input with DomSanitizer
2. Use HttpClient (prevents CSRF attacks)
3. Implement Content Security Policy
4. Validate data on both client and server
5. Use HTTPS in production
6. Store tokens securely (HttpOnly cookies)

## Troubleshooting

### Port 4200 Already in Use
```bash
ng serve --port 4201
```

### Dependencies Issue
```bash
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

### Compilation Errors
```bash
# Clear Angular cache
ng cache clean

# Rebuild
npm run build
```

### API Connection Issues
- Verify backend is running on port 8080
- Check CORS configuration in backend
- Check browser console for errors

## Adding Components

```bash
ng generate component components/token-booking
ng generate service services/token

ng generate module modules/queue
ng generate component modules/queue/components/queue-tracker
```

## Dependencies

```json
{
  "@angular/animations": "^17.0.0",
  "@angular/common": "^17.0.0",
  "@angular/compiler": "^17.0.0",
  "@angular/core": "^17.0.0",
  "@angular/forms": "^17.0.0",
  "@angular/platform-browser": "^17.0.0",
  "@angular/router": "^17.0.0",
  "rxjs": "~7.8.0"
}
```

## Production Checklist

- [ ] Environment configuration set for production
- [ ] API URLs point to production backend
- [ ] Remove debug logs
- [ ] Enable production build optimizations
- [ ] Test all features in production build
- [ ] Set up error tracking (Sentry)
- [ ] Configure CDN for static assets
- [ ] Implement caching strategy
- [ ] Security audit completed
- [ ] Performance testing done
- [ ] SEO optimization (if needed)
- [ ] Accessibility compliance (WCAG)

## Resources

- [Angular Documentation](https://angular.io/docs)
- [Angular CLI](https://angular.io/cli)
- [RxJS](https://rxjs.dev/)
- [TypeScript](https://www.typescriptlang.org/)
