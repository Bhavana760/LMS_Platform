import express, { Application } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import { corsOptions } from './config/security';
import { requestLogger } from './middleware/requestLogger';
import { errorHandler } from './middleware/errorHandler';
import healthRoutes from './modules/health/health.routes';
import authRoutes from './modules/auth/auth.routes';
import subjectRoutes from './modules/subject/subject.routes';
import enrollmentRoutes from './modules/enrollment/enrollment.routes';
import statsRoutes from './modules/stats/stats.routes';
import reviewRoutes from './modules/review/review.routes';

const app: Application = express();

// Middleware
app.use(helmet());
app.use(cors(corsOptions));
app.use(express.json());
app.use(cookieParser());
app.use(requestLogger);

// Routes
app.get('/', (req, res) => {
    res.json({
        message: 'LMS Platform API Foundation',
        version: '1.0.0',
        documentation: '/api/health'
    });
});

app.use('/api/health', healthRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/subjects', subjectRoutes);
app.use('/api/enrollments', enrollmentRoutes);
app.use('/api/stats', statsRoutes);
app.use('/api/reviews', reviewRoutes);

// Error Handling
app.use(errorHandler);

export default app;
