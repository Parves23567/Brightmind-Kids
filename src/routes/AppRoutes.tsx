import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { ChildLayout } from '../layouts/ChildLayout';
import { ParentLayout } from '../layouts/ParentLayout';

// Child Mode Pages
import { HomePage } from '../pages/child/HomePage';
import { LearnPage } from '../pages/child/LearnPage';
import { SubjectDetailPage } from '../pages/child/SubjectDetailPage';
import { GamesPage } from '../pages/child/GamesPage';
import { AwardsPage } from '../pages/child/AwardsPage';
import { ProfilePage } from '../pages/child/ProfilePage';

// Parent Mode Pages
import { ParentDashboardPage } from '../pages/parent/ParentDashboardPage';
import { ParentRoutinePage } from '../pages/parent/ParentRoutinePage';
import { ParentProgressPage } from '../pages/parent/ParentProgressPage';
import { ParentCmsPage } from '../pages/parent/ParentCmsPage';
import { ParentSettingsPage } from '../pages/parent/ParentSettingsPage';

export const AppRoutes: React.FC = () => {
  return (
    <Routes>
      {/* Child Mode Routes */}
      <Route path="/" element={<ChildLayout />}>
        <Route index element={<HomePage />} />
        <Route path="learn" element={<LearnPage />} />
        <Route path="learn/subject/:subjectId" element={<SubjectDetailPage />} />
        <Route path="learn/subject/:subjectId/lesson/:lessonId" element={<SubjectDetailPage />} />
        <Route path="games" element={<GamesPage />} />
        <Route path="awards" element={<AwardsPage />} />
        <Route path="profile" element={<ProfilePage />} />
      </Route>

      {/* Parent Mode Routes */}
      <Route path="/parent" element={<ParentLayout />}>
        <Route index element={<ParentDashboardPage />} />
        <Route path="routine" element={<ParentRoutinePage />} />
        <Route path="progress" element={<ParentProgressPage />} />
        <Route path="cms" element={<ParentCmsPage />} />
        <Route path="settings" element={<ParentSettingsPage />} />
      </Route>

      {/* Fallback to Home */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};
