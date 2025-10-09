import { defineMessages } from '@edx/frontend-platform/i18n';

const messages = defineMessages({
  'progressive.profiling.page.title': {
    id: 'progressive.profiling.page.title',
    defaultMessage: 'Chào mừng | {siteName}',
    description: 'tiêu đề trang hồ sơ tiến bộ',
  },
  'progressive.profiling.page.heading': {
    id: 'progressive.profiling.page.heading',
    defaultMessage: 'Một vài câu hỏi cho bạn sẽ giúp chúng tôi trở nên thông minh hơn.',
    description: 'Tiêu đề trang cho trang hồ sơ tiến bộ.',
  },
  'optional.fields.information.link': {
    id: 'optional.fields.information.link',
    defaultMessage: 'Tìm hiểu thêm về cách chúng tôi sử dụng thông tin này.',
    description: 'Liên kết thông tin trang trường tùy chọn',
  },
  'optional.fields.submit.button': {
    id: 'optional.fields.submit.button',
    defaultMessage: 'Gửi',
    description: 'Văn bản nút gửi',
  },
  'optional.fields.skip.button': {
    id: 'optional.fields.skip.button',
    defaultMessage: 'Bỏ qua bây giờ',
    description: 'Văn bản nút bỏ qua',
  },
  'optional.fields.next.button': {
    id: 'optional.fields.next.button',
    defaultMessage: 'Tiếp theo',
    description: 'Văn bản nút tiếp theo',
  },
  // modal dialog box
  'continue.to.platform': {
    id: 'continue.to.platform',
    defaultMessage: 'Tiếp tục đến {platformName}',
    description: 'Văn bản nút cho modal khi người dùng chọn tùy chọn "bỏ qua bây giờ"',
  },
  'modal.title': {
    id: 'modal.title',
    defaultMessage: 'Cảm ơn bạn đã cho chúng tôi biết.',
    description: 'Tiêu đề cho modal trang chào mừng',
  },
  'modal.description': {
    id: 'modal.description',
    defaultMessage: 'Bạn có thể hoàn thành hồ sơ của mình trong cài đặt bất kỳ lúc nào nếu bạn thay đổi ý định.',
    description: 'Văn bản nội dung modal',
  },
  // error message
  'welcome.page.error.heading': {
    id: 'welcome.page.error.heading',
    defaultMessage: 'Chúng tôi không thể cập nhật hồ sơ của bạn',
    description: 'Tiêu đề thông báo lỗi',
  },
  'welcome.page.error.message': {
    id: 'welcome.page.error.message',
    defaultMessage: 'Đã xảy ra lỗi. Bạn có thể hoàn thành hồ sơ của mình trong cài đặt bất kỳ lúc nào.',
    description: 'Nội dung thông báo lỗi',
  },
});
export default messages;
