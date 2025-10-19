import { ReactNode, Suspense } from 'react';

import SpinLoading from '@/components/ui/SpinLoading';

interface LoadableProps {
  children: ReactNode;
  fallback?: ReactNode;
}

const Loadable = ({ children, fallback = <SpinLoading /> }: LoadableProps) => (
  <Suspense fallback={fallback}>{children}</Suspense>
);

export default Loadable;
