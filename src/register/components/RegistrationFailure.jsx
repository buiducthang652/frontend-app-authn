import React, { useEffect } from 'react';

import { getConfig } from '@edx/frontend-platform';
import { useIntl } from '@edx/frontend-platform/i18n';
import { Alert } from '@openedx/paragon';
import { Error } from '@openedx/paragon/icons';
import PropTypes from 'prop-types';

import { windowScrollTo } from '../../data/utils';
import {
  FORBIDDEN_REQUEST,
  INTERNAL_SERVER_ERROR,
  TPA_AUTHENTICATION_FAILURE,
  TPA_SESSION_EXPIRED,
} from '../data/constants';
import messages from '../messages';

const RegistrationFailureMessage = (props) => {
  const { formatMessage } = useIntl();
  const {
    context, errorCode, failureCount,
  } = props;

  useEffect(() => {
    windowScrollTo({ left: 0, top: 0, behavior: 'smooth' });
  }, [errorCode, failureCount]);

  if (!errorCode) {
    return null;
  }

  let errorMessage;
  switch (errorCode) {
    case INTERNAL_SERVER_ERROR:
      errorMessage = 'Đã xảy ra lỗi server. Vui lòng thử lại sau.';
     break;
    case FORBIDDEN_REQUEST:
      errorMessage = 'Quá nhiều yêu cầu đăng ký. Vui lòng thử lại sau.';
      break;
    case TPA_AUTHENTICATION_FAILURE:
      errorMessage = (
        <>
          Chúng tôi không thể tạo tài khoản {getConfig().SITE_NAME} cho bạn. 
          <br />
          {context.errorMessage}
        </>
      );
      break;
    case TPA_SESSION_EXPIRED:
      errorMessage = `Phiên đăng nhập ${context.provider} của bạn đã hết hạn. Vui lòng thử lại.`;
      break;
    default:
      errorMessage = 'Vui lòng kiểm tra lại thông tin đã nhập và thử lại.';
      break;
  }

  return (
    <Alert id="validation-errors" className="mb-5" variant="danger" icon={Error}>
      <Alert.Heading>Đăng ký thất bại</Alert.Heading>
      <p>{errorMessage}</p>
    </Alert>
  );
};

RegistrationFailureMessage.defaultProps = {
  context: {
    errorMessage: null,
  },
};

RegistrationFailureMessage.propTypes = {
  context: PropTypes.shape({
    provider: PropTypes.string,
    errorMessage: PropTypes.string,
  }),
  errorCode: PropTypes.string.isRequired,
  failureCount: PropTypes.number.isRequired,
};

export default RegistrationFailureMessage;
