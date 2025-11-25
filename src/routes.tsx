import { lazy } from 'react';

import { AntdLayout, ProtectedRoute } from '@/components/Layout';
import { ROUTES } from '@/utils';

import PharmacySelect from './pages/Pharmacies/PharmacySelect';

const Home = lazy(() => import('pages/Home'));
const SearchResults = lazy(() => import('pages/SearchResults'));
const ListDoctors = lazy(() => import('@/pages/Doctor/ListDoctors'));
const DoctorProfile = lazy(() => import('pages/Doctor/DoctorProfile'));
const SuccessBooking = lazy(() => import('pages/SuccessBooking'));
const Management = lazy(() => import('pages/Management'));
const NotFoundPage = lazy(() => import('pages/NotFoundPage'));
const FindPharmacies = lazy(() => import('@/pages/Pharmacies/FindPharmacies'));
const MedicalInfo = lazy(() => import('@/pages/MedicalInfo'));
const NewsDetail = lazy(() => import('@/pages/MedicalInfo/NewsDetailPage'));
const PrescriptionDetail = lazy(() => import('@/pages/PrescriptionDetail/PrescriptionDetailPage'));
const NotificationsPage = lazy(() => import('@/pages/Notifications/NotificationsPage'));

const routes = [
  {
    path: ROUTES.HOME,
    element: <AntdLayout />,
    children: [
      {
        index: true,
        element: <Home />
      },
      {
        path: ROUTES.SEARCH_RESULTS,
        element: <SearchResults />
      },
      {
        path: ROUTES.LIST_DOCTORS,
        element: <ListDoctors />
      },
      {
        path: ROUTES.DOCTOR_PROFILE,
        element: (
          <ProtectedRoute>
            <DoctorProfile />
          </ProtectedRoute>
        )
      },
      {
        path: ROUTES.MANAGEMENT,
        element: (
          <ProtectedRoute>
            <Management />
          </ProtectedRoute>
        )
      },
      {
        path: ROUTES.NOTIFICATIONS,
        element: (
          <ProtectedRoute>
            <NotificationsPage />
          </ProtectedRoute>
        )
      },
      {
        path: ROUTES.PRESCRIPTION_DETAIL,
        element: (
          <ProtectedRoute>
            <PrescriptionDetail />
          </ProtectedRoute>
        )
      },
      {
        path: ROUTES.FIND_PHARMACIES,
        element: <FindPharmacies />
      },
      {
        path: ROUTES.SUCCESS_BOOKING,
        element: <SuccessBooking />
      },
      {
        path: ROUTES.MEDICAL_INFO,
        element: <MedicalInfo />
      },
      {
        path: ROUTES.NEWS_DETAIL,
        element: <NewsDetail />
      },
      {
        path: ROUTES.PHARMACY_SELECT,
        element: <PharmacySelect />
      }
    ]
  },
  { path: '*', element: <NotFoundPage /> }
];

export default routes;
