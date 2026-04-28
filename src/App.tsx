/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import AppLayout from './AppLayout';
import CategoryPage from './pages/CategoryPage';
import CrowdfundingPage from './pages/CrowdfundingPage';
import RewardsPage from './pages/RewardsPage';
import CreatorPage from './pages/CreatorPage';
import FAQPage from './pages/FAQPage';
import UpdatesPage from './pages/UpdatesPage';
import CommentsPage from './pages/CommentsPage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AppLayout />} />
        <Route path="/category/:name" element={<CategoryPage />} />
        <Route path="/project/:id" element={<CrowdfundingPage />} />
        <Route path="/project/:id/rewards" element={<RewardsPage />} />
        <Route path="/project/:id/creator" element={<CreatorPage />} />
        <Route path="/project/:id/faq" element={<FAQPage />} />
        <Route path="/project/:id/updates" element={<UpdatesPage />} />
        <Route path="/project/:id/comments" element={<CommentsPage />} />
      </Routes>
    </BrowserRouter>
  );
}
