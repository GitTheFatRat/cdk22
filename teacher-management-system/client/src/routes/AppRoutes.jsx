import { Routes, Route, Navigate } from 'react-router-dom';
import TeacherPage from '../pages/TeacherPage';
import TeacherPositionPage from '../pages/TeacherPositionPage';

export default function AppRoutes() {
    return (
        <Routes>
            <Route path="/" element={<Navigate to="/teachers" replace />} />
            <Route path="/teachers" element={<TeacherPage />} />
            <Route path="/teacher-positions" element={<TeacherPositionPage />} />
        </Routes>
    );
}