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
const Login = lazy(() => import('pages/Login'));
const NotFoundPage = lazy(() => import('pages/NotFoundPage'));
const SignUp = lazy(() => import('pages/SignUp'));
const AccessDenied = lazy(() => import('@/pages/AccessDenied'));
const TestPresignedUpload = lazy(() => import('@/pages/TestPresignedUpload'));
const FindPharmacies = lazy(() => import('@/pages/Pharmacies/FindPharmacies'));
const MedicalInfo = lazy(() => import('@/pages/MedicalInfo'));
const PrescriptionDetail = lazy(() => import('@/pages/PrescriptionDetail/PrescriptionDetailPage'));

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
        path: ROUTES.TEST_PRESIGNED_UPLOAD,
        element: <TestPresignedUpload />
      },
      {
        path: ROUTES.MEDICAL_INFO,
        element: <MedicalInfo />
      },
      {
        path: ROUTES.PHARMACY_SELECT,
        element: <PharmacySelect />
      }
    ]
  },
  { path: ROUTES.SIGN_IN, element: <Login /> },
  { path: ROUTES.SIGN_UP, element: <SignUp /> },
  {
    path: ROUTES.ACCESS_DENIED,
    element: <AccessDenied />
  },
  { path: '*', element: <NotFoundPage /> }
];

export default routes;
