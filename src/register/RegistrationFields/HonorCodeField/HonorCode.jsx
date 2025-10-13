import React, { useEffect } from 'react';

import { getConfig } from '@edx/frontend-platform';
import { FormattedMessage, useIntl } from '@edx/frontend-platform/i18n';
import { Form, Hyperlink } from '@openedx/paragon';
import PropTypes from 'prop-types';

import messages from '../../messages';

const HonorCode = (props) => {
  const { formatMessage } = useIntl();
  const {
    errorMessage, onChangeHandler, fieldType, value,
  } = props;

  useEffect(() => {
    if (fieldType === 'tos_and_honor_code' && !value) {
      onChangeHandler({ target: { name: 'honor_code', value: true } });
    }
  }, [fieldType, onChangeHandler, value]);

  if (fieldType === 'tos_and_honor_code') {
    return (
      <div id="honor-code" className="micro text-muted mt-4">
        <>
          Bằng việc tạo tài khoản, bạn đồng ý với{' '}
          <Hyperlink
            className="inline-link"
            destination={getConfig().TOS_AND_HONOR_CODE || '#'}
            target="_blank"
            showLaunchIcon={false}
          >
            Điều khoản Dịch vụ và Quy tắc Danh dự
          </Hyperlink>
          {' '}và bạn xác nhận rằng {getConfig().SITE_NAME} và mỗi Thành viên xử lý dữ liệu cá nhân của bạn theo{' '}
          <Hyperlink
            className="inline-link"
            destination={getConfig().PRIVACY_POLICY || '#'}
            target="_blank"
            showLaunchIcon={false}
          >
            Chính sách Bảo mật
          </Hyperlink>.
        </>
      </div>
    );
  }

  return (
    <div id="honor-code" className="micro text-muted">
      <Form.Checkbox
        className="form-field--checkbox mt-1"
        id="honor-code"
        checked={value}
        name="honor_code"
        value={value}
        onChange={onChangeHandler}
      >
        <>
          Tôi đồng ý với {getConfig().SITE_NAME}&nbsp;
          <Hyperlink variant="muted" destination={getConfig().TOS_AND_HONOR_CODE || '#'} target="_blank">
            Quy tắc Danh dự
          </Hyperlink>
        </>
      </Form.Checkbox>
      {errorMessage && (
        <Form.Control.Feedback type="invalid" className="form-text-size" hasIcon={false}>
          {errorMessage}
        </Form.Control.Feedback>
      )}
    </div>
  );
};

HonorCode.defaultProps = {
  errorMessage: '',
  onChangeHandler: null,
  fieldType: 'honor_code',
  value: false,
};

HonorCode.propTypes = {
  errorMessage: PropTypes.string,
  onChangeHandler: PropTypes.func,
  fieldType: PropTypes.string,
  value: PropTypes.bool,
};

export default HonorCode;
