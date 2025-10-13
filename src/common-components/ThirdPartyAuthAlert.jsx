import React from 'react';

import { getConfig } from '@edx/frontend-platform';
import { useIntl } from '@edx/frontend-platform/i18n';
import { Alert } from '@openedx/paragon';
import PropTypes from 'prop-types';

import messages from './messages';
import { LOGIN_PAGE, REGISTER_PAGE } from '../data/constants';

const ThirdPartyAuthAlert = (props) => {
  const { formatMessage } = useIntl();
  const { currentProvider, referrer } = props;
  const platformName = getConfig().SITE_NAME;
  let message;

  if (referrer === LOGIN_PAGE) {
    message = `Bạn đã đăng nhập thành công với ${currentProvider}, nhưng tài khoản ${currentProvider} của bạn chưa được liên kết với tài khoản ${platformName}. Để liên kết tài khoản của bạn, hãy đăng nhập với tên người dùng và mật khẩu ${platformName} của bạn trước.`;
  } else {
    message = `Bạn đã đăng nhập thành công với ${currentProvider}. Để hoàn tất việc đăng ký, chúng tôi cần thêm thông tin. Đăng ký với ${platformName} của bạn để bạn có thể dễ dàng đăng nhập vào tương lai.`;
  }

  if (!currentProvider) {
    return null;
  }

  return (
    <>
      <Alert id="tpa-alert" className={referrer === REGISTER_PAGE ? 'alert-success mt-n2 mb-5' : 'alert-warning mt-n2 mb-5'}>
        {referrer === REGISTER_PAGE ? (
          <Alert.Heading>Chúng tôi cần thêm thông tin để hoàn tất đăng ký của bạn.</Alert.Heading>
        ) : null}
        <p>{ message }</p>
      </Alert>
      {referrer === REGISTER_PAGE ? (
        <h4 className="mt-4 mb-4">Tạo tài khoản của bạn</h4>
      ) : null}
    </>
  );
};

ThirdPartyAuthAlert.defaultProps = {
  currentProvider: '',
  referrer: LOGIN_PAGE,
};

ThirdPartyAuthAlert.propTypes = {
  currentProvider: PropTypes.string,
  referrer: PropTypes.string,
};

export default ThirdPartyAuthAlert;
