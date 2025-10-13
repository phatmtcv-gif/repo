import { Breadcrumb, theme } from 'antd';
import { useIntl } from 'react-intl';
import { Link, useLocation } from 'react-router-dom';

import { ROUTES } from '@/utils';

function capitalizeFirstLetter(str: string) {
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase().replace(/_/g, ' ');
}

const routeNameMap = Object.entries(ROUTES).reduce(
  (acc, [key, path]) => ({ ...acc, [path]: capitalizeFirstLetter(key.replace(/-/g, ' ')) }),
  {} as Record<string, string>
);

const DynamicBreadcrumb: React.FC = () => {
  const location = useLocation();
  const { formatMessage } = useIntl();
  const pathSnippets = location.pathname.split('/').filter((i) => i);

  const {
    token: { colorBgContainer }
  } = theme.useToken();

  const breadcrumbItems = pathSnippets.map((_, index) => {
    const url = `/${pathSnippets.slice(0, index + 1).join('/')}`;
    return (
      <Breadcrumb.Item key={url}>
        {ROUTES.HOME !== url ? (
          <Link to={url}>{routeNameMap[url] || url}</Link>
        ) : (
          formatMessage({ id: 'breadcrumb.home', defaultMessage: 'Home' })
        )}
      </Breadcrumb.Item>
    );
  });

  return (
    <Breadcrumb style={{ padding: '16px 24px 0', backgroundColor: colorBgContainer }}>
      <Breadcrumb.Item>
        <Link to={ROUTES.HOME}>{formatMessage({ id: 'breadcrumb.home', defaultMessage: 'Home' })}</Link>
      </Breadcrumb.Item>
      {breadcrumbItems}
    </Breadcrumb>
  );
};

export default DynamicBreadcrumb;
