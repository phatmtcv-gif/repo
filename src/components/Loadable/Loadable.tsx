import SpinLoading from 'components/SpinLoading';
import { Suspense, ReactNode } from 'react';

interface LoadableProps {
  children: ReactNode;
  fallback?: ReactNode;
}

const Loadable = ({ children, fallback = <SpinLoading /> }: LoadableProps) => (
  <Suspense fallback={fallback}>{children}</Suspense>
);

export default Loadable;
