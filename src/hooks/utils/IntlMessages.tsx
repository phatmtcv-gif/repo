import React from 'react';
import { FormattedMessage, WrappedComponentProps, injectIntl } from 'react-intl';

type InjectMessageProps = WrappedComponentProps & React.ComponentProps<typeof FormattedMessage>;

const InjectMessage: React.FC<InjectMessageProps> = (props) => <FormattedMessage {...props} />;

export default injectIntl(InjectMessage);
