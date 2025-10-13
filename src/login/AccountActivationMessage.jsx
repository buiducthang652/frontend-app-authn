import React from 'react';

import { getConfig } from '@edx/frontend-platform';
import { FormattedMessage, useIntl } from '@edx/frontend-platform/i18n';
import { Alert } from '@openedx/paragon';
import { CheckCircle, Error } from '@openedx/paragon/icons';
import PropTypes from 'prop-types';

import { ACCOUNT_ACTIVATION_MESSAGE } from './data/constants';
import messages from './messages';

const AccountActivationMessage = ({ messageType }) => {
  const { formatMessage } = useIntl();

  if (!messageType) {
    return null;
  }

  const variant = messageType === ACCOUNT_ACTIVATION_MESSAGE.ERROR ? 'danger' : messageType;
  const activationOrConfirmation = getConfig().MARKETING_EMAILS_OPT_IN ? 'confirmation' : 'activation';
  const iconMapping = {
    [ACCOUNT_ACTIVATION_MESSAGE.SUCCESS]: CheckCircle,
    [ACCOUNT_ACTIVATION_MESSAGE.ERROR]: Error,
  };

  let activationMessage;
  let heading;
  switch (messageType) {
    case ACCOUNT_ACTIVATION_MESSAGE.SUCCESS: {
      heading = activationOrConfirmation === 'confirmation' 
        ? 'Đã xác nhận tài khoản thành công!' 
        : 'Đã kích hoạt tài khoản thành công!';
      activationMessage = activationOrConfirmation === 'confirmation'
        ? <span>Cảm ơn bạn đã xác nhận địa chỉ email của mình. Tài khoản của bạn hiện đã được xác nhận.</span>
        : <span>Cảm ơn bạn đã kích hoạt tài khoản của mình. Tài khoản của bạn hiện đã được kích hoạt và bạn có thể đăng nhập.</span>;
      break;
    }
    case ACCOUNT_ACTIVATION_MESSAGE.INFO: {
      activationMessage = activationOrConfirmation === 'confirmation'
        ? 'Chúng tôi đã gửi cho bạn một email xác nhận đến địa chỉ email bạn đã cung cấp. Vui lòng kiểm tra email của bạn và nhấp vào liên kết để xác nhận tài khoản của bạn.'
        : 'Chúng tôi đã gửi cho bạn một email kích hoạt đến địa chỉ email bạn đã cung cấp. Vui lòng kiểm tra email của bạn và nhấp vào liên kết để kích hoạt tài khoản của bạn.';
      break;
    }
    case ACCOUNT_ACTIVATION_MESSAGE.ERROR: {
      const supportLink = (
        <Alert.Link href={getConfig().ACTIVATION_EMAIL_SUPPORT_LINK}>
          liên hệ hỗ trợ
        </Alert.Link>
      );

      heading = activationOrConfirmation === 'confirmation' 
        ? 'Xác nhận tài khoản thất bại'
        : 'Kích hoạt tài khoản thất bại';
      activationMessage = (
        <span>
          Đã xảy ra sự cố, vui lòng {supportLink} để giải quyết vấn đề này.
        </span>
      );
      break;
    }
    default:
      break;
  }

  return activationMessage ? (
    <Alert
      id="account-activation-message"
      className="mb-5"
      variant={variant}
      icon={iconMapping[messageType]}
    >
      {heading && <Alert.Heading>{heading}</Alert.Heading>}
      {activationMessage}
    </Alert>
  ) : null;
};

AccountActivationMessage.propTypes = {
  messageType: PropTypes.string,
};

AccountActivationMessage.defaultProps = {
  messageType: null,
};

export default AccountActivationMessage;
