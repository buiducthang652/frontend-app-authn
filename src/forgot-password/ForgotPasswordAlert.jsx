import React from 'react';

import { getConfig } from '@edx/frontend-platform';
import { FormattedMessage, useIntl } from '@edx/frontend-platform/i18n';
import { Alert } from '@openedx/paragon';
import { CheckCircle, Error } from '@openedx/paragon/icons';
import PropTypes from 'prop-types';

import messages from './messages';
import {
  COMPLETE_STATE, FORBIDDEN_STATE, FORM_SUBMISSION_ERROR, INTERNAL_SERVER_ERROR,
} from '../data/constants';
import { PASSWORD_RESET } from '../reset-password/data/constants';

const ForgotPasswordAlert = (props) => {
  const { formatMessage } = useIntl();
  const { email, emailError } = props;
  let message = '';
  let heading = 'Đã xảy ra lỗi';
  let { status } = props;

  if (emailError) {
    status = FORM_SUBMISSION_ERROR;
  }

  switch (status) {
    case COMPLETE_STATE:
      heading = 'Kiểm tra email của bạn';
      message = (
        <span>
          Chúng tôi đã gửi email đến <span className="data-hj-suppress">{email}</span> với hướng dẫn đặt lại mật khẩu của bạn.
          Nếu bạn không nhận được thông báo đặt lại mật khẩu sau 1 phút, hãy xác minh rằng bạn đã nhập đúng địa chỉ email hoặc kiểm tra thư mục spam.
          Nếu bạn cần hỗ trợ thêm, {' '}
          <Alert.Link href={getConfig().PASSWORD_RESET_SUPPORT_LINK} target="_blank">
            liên hệ hỗ trợ
          </Alert.Link>.
        </span>
      );
     break;
    case INTERNAL_SERVER_ERROR:
      message = 'Đã xảy ra lỗi bên trong máy chủ. Vui lòng thử lại sau.';
      break;
    case FORBIDDEN_STATE:
      heading = 'Yêu cầu đã được gửi';
      message = 'Chúng tôi đã gửi cho bạn một email đặt lại mật khẩu. Để bảo vệ tài khoản của bạn, chúng tôi giới hạn số lượng email đặt lại mật khẩu mà chúng tôi gửi. Vui lòng kiểm tra email của bạn và thử lại sau vài phút.';
      break;
    case FORM_SUBMISSION_ERROR:
      message = emailError;
      break;
    case PASSWORD_RESET.INVALID_TOKEN:
      heading = 'Token không hợp lệ';
      message = 'Token đặt lại mật khẩu trong URL không hợp lệ. Vui lòng yêu cầu đặt lại mật khẩu mới.';
      break;
    case PASSWORD_RESET.FORBIDDEN_REQUEST:
      heading = 'Quá nhiều yêu cầu';
      message = 'Quá nhiều yêu cầu đặt lại mật khẩu. Vui lòng thử lại sau.';
      break;
    case PASSWORD_RESET.INTERNAL_SERVER_ERROR:
      heading = 'Lỗi máy chủ';
      message = 'Đã xảy ra lỗi máy chủ trong quá trình xác thực token. Vui lòng thử lại sau.';
      break;
    default:
      break;
  }

  if (message) {
    return (
      <Alert
        id="validation-errors"
        className="mb-4"
        variant={`${status === 'complete' ? 'success' : 'danger'}`}
        icon={status === 'complete' ? CheckCircle : Error}
      >
        <Alert.Heading>{heading}</Alert.Heading>
        <p>{message}</p>
      </Alert>
    );
  }
  return null;
};

ForgotPasswordAlert.defaultProps = {
  email: '',
  emailError: '',
};

ForgotPasswordAlert.propTypes = {
  status: PropTypes.string.isRequired,
  email: PropTypes.string,
  emailError: PropTypes.string,
};

export default ForgotPasswordAlert;
