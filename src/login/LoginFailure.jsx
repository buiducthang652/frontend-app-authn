import React, { useEffect } from 'react';

import { getConfig } from '@edx/frontend-platform';
import { getAuthService } from '@edx/frontend-platform/auth';
import { FormattedMessage, useIntl } from '@edx/frontend-platform/i18n';
import { Alert, Hyperlink } from '@openedx/paragon';
import { Error } from '@openedx/paragon/icons';
import PropTypes from 'prop-types';

import ChangePasswordPrompt from './ChangePasswordPrompt';
import {
  ACCOUNT_LOCKED_OUT,
  ALLOWED_DOMAIN_LOGIN_ERROR,
  FAILED_LOGIN_ATTEMPT,
  FORBIDDEN_REQUEST,
  INACTIVE_USER,
  INCORRECT_EMAIL_PASSWORD,
  INTERNAL_SERVER_ERROR,
  INVALID_FORM,
  NON_COMPLIANT_PASSWORD_EXCEPTION,
  NUDGE_PASSWORD_CHANGE,
  REQUIRE_PASSWORD_CHANGE,
  TPA_AUTHENTICATION_FAILURE,
} from './data/constants';
import messages from './messages';
import { windowScrollTo } from '../data/utils';

const LoginFailureMessage = (props) => {
  const { formatMessage } = useIntl();
  const authService = getAuthService();
  const {
    context,
    errorCode,
    errorCount, // This is used to trigger the useEffect, facilitating the scrolling to the top.
  } = props;

  useEffect(() => {
    windowScrollTo({ left: 0, top: 0, behavior: 'smooth' });
  }, [errorCode, errorCount]);

  if (!errorCode) {
    return null;
  }

  let resetLink = (
    <Hyperlink destination="reset" isInline>
      đặt lại mật khẩu
    </Hyperlink>
  );

  let errorMessage;
  switch (errorCode) {
    case NON_COMPLIANT_PASSWORD_EXCEPTION: {
      errorMessage = (
        <>
          <strong>Mật khẩu không tuân thủ</strong>
          <p>Chúng tôi đã gặp sự cố với mật khẩu của bạn. Vui lòng đặt lại mật khẩu của bạn.</p>
        </>
      );
      break;
    }
    case FORBIDDEN_REQUEST:
      errorMessage = <p>Quá nhiều yêu cầu đăng nhập thất bại từ địa chỉ IP này. Vui lòng thử lại sau.</p>;
      break;
    case INACTIVE_USER: {
      const supportLink = (
        <a href={context.supportLink}>
          liên hệ hỗ trợ {context.platformName}
        </a>
      );
      errorMessage = (
        <p>
          Để đăng nhập, bạn cần kích hoạt tài khoản của mình.<br />
          <br />Chúng tôi vừa gửi một liên kết kích hoạt tới <strong className="data-hj-suppress">{context.email}</strong>. Nếu bạn không nhận được email,
          hãy kiểm tra thư mục spam hoặc {supportLink}.
        </p>
      );
      break;
    }
    case ALLOWED_DOMAIN_LOGIN_ERROR: {
      const url = `${getConfig().LMS_BASE_URL}/dashboard/?tpa_hint=${context.tpaHint}`;
      const tpaLink = (
        <a href={url}>
          Đăng nhập với {context.provider}
        </a>
      );
      errorMessage = (
        <p>
          Là người dùng {context.allowedDomain}, bạn phải đăng nhập bằng {context.allowedDomain} {tpaLink} của mình.
        </p>
      );
      break;
    }
    case INVALID_FORM:
      errorMessage = <p>Vui lòng điền đầy đủ thông tin trong form để đăng nhập.</p>;
      break;
    case FAILED_LOGIN_ATTEMPT: {
      resetLink = (
        <Hyperlink destination="reset" isInline>
          đặt lại mật khẩu
        </Hyperlink>
      );
      errorMessage = (
        <>
          <p>
            Tên đăng nhập, email hoặc mật khẩu bạn nhập không chính xác. Bạn còn {context.remainingAttempts} lần đăng nhập
            nữa trước khi tài khoản của bạn bị khóa tạm thời.
          </p>
          <p>
            Nếu bạn đã quên mật khẩu, {resetLink}
          </p>
        </>
      );
      break;
    }
    case ACCOUNT_LOCKED_OUT: {
      errorMessage = (
        <>
          <p>Tài khoản của bạn đã bị khóa tạm thời do quá nhiều lần đăng nhập thất bại.</p>
          <p>
            Để an toàn, bạn có thể {resetLink} trước khi thử lại.
          </p>
        </>
      );
      break;
    }
    case INCORRECT_EMAIL_PASSWORD:
      if (context.failureCount <= 1) {
        errorMessage = <p>Tên đăng nhập, email hoặc mật khẩu bạn nhập không chính xác. Vui lòng thử lại.</p>;
      } else if (context.failureCount === 2) {
        errorMessage = (
          <p>
            Tên đăng nhập, email hoặc mật khẩu bạn nhập không chính xác. Vui lòng thử lại hoặc {resetLink}.
          </p>
        );
      }
      break;
    case NUDGE_PASSWORD_CHANGE:
      // Need to clear the CSRF token here to fetch a new one because token is already rotated after successful login.
      if (authService) {
        authService.getCsrfTokenService().clearCsrfTokenCache();
      }
      return (
        <ChangePasswordPrompt
          redirectUrl={context.redirectUrl}
          variant="nudge"
        />
      );
    case REQUIRE_PASSWORD_CHANGE:
      return <ChangePasswordPrompt />;
    case TPA_AUTHENTICATION_FAILURE:
      errorMessage = (
        <p>
          Chúng tôi gặp sự cố khi xử lý yêu cầu đăng nhập của bạn. Vui lòng thử lại.<br />
          Thông tin lỗi: {context.errorMessage}
        </p>
      );
      break;
    case INTERNAL_SERVER_ERROR:
    default:
      errorMessage = <p>Đã xảy ra lỗi bên trong máy chủ. Vui lòng thử lại sau.</p>;
      break;
  }

  return (
    <Alert id="login-failure-alert" className="mb-5" variant="danger" icon={Error}>
      <Alert.Heading>Chúng tôi không thể đăng nhập bạn vào</Alert.Heading>
      { errorMessage }
    </Alert>
  );
};

LoginFailureMessage.defaultProps = {
  context: {},
};

LoginFailureMessage.propTypes = {
  context: PropTypes.shape({
    supportLink: PropTypes.string,
    platformName: PropTypes.string,
    tpaHint: PropTypes.string,
    provider: PropTypes.string,
    allowedDomain: PropTypes.string,
    remainingAttempts: PropTypes.number,
    failureCount: PropTypes.number,
    errorMessage: PropTypes.string,
    email: PropTypes.string,
    redirectUrl: PropTypes.string,
  }),
  errorCode: PropTypes.string.isRequired,
  errorCount: PropTypes.number.isRequired,
};

export default LoginFailureMessage;
