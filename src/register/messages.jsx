import { defineMessages } from '@edx/frontend-platform/i18n';

const messages = defineMessages({
  'register.page.title': {
    id: 'register.page.title',
    defaultMessage: 'Đăng ký | {siteName}',
    description: 'tiêu đề trang đăng ký',
  },
  // Field labels
  'registration.fullname.label': {
    id: 'registration.fullname.label',
    defaultMessage: 'Họ và tên',
    description: 'Nhãn xuất hiện phía trên trường họ và tên',
  },
  'registration.email.label': {
    id: 'registration.email.label',
    defaultMessage: 'Email',
    description: 'Nhãn xuất hiện phía trên trường email trên trang đăng ký',
  },
  'registration.username.label': {
    id: 'registration.username.label',
    defaultMessage: 'Tên đăng nhập công khai',
    description: 'Nhãn xuất hiện phía trên trường tên đăng nhập',
  },
  'registration.password.label': {
    id: 'registration.password.label',
    defaultMessage: 'Mật khẩu',
    description: 'Nhãn xuất hiện phía trên trường mật khẩu',
  },
  'registration.country.label': {
    id: 'registration.country.label',
    defaultMessage: 'Quốc gia/Khu vực',
    description: 'Placeholder cho menu dropdown các tùy chọn quốc gia.',
  },
  'registration.opt.in.label': {
    id: 'registration.opt.in.label',
    defaultMessage: 'Tôi đồng ý rằng {siteName} có thể gửi cho tôi các tin nhắn tiếp thị.',
    description: 'Văn bản cho tùy chọn đồng ý trên trang đăng ký.',
  },
  // Help text
  'help.text.name': {
    id: 'help.text.name',
    defaultMessage: 'Tên này sẽ được sử dụng bởi bất kỳ chứng chỉ nào mà bạn kiếm được.',
    description: 'Văn bản trợ giúp cho trường họ và tên trên trang đăng ký',
  },
  'help.text.username.1': {
    id: 'help.text.username.1',
    defaultMessage: 'Tên sẽ xác định bạn trong các khóa học của bạn.',
    description: 'Một phần của văn bản trợ giúp cho trường tên đăng nhập trên trang đăng ký',
  },
  'help.text.username.2': {
    id: 'help.text.username.2',
    defaultMessage: 'Điều này không thể thay đổi sau này.',
    description: 'Một phần của văn bản trợ giúp cho trường tên đăng nhập trên trang đăng ký',
  },
  'help.text.email': {
    id: 'help.text.email',
    defaultMessage: 'Để kích hoạt tài khoản và cập nhật quan trọng',
    description: 'Văn bản trợ giúp cho trường email trên trang đăng ký',
  },
  // Form buttons
  'create.account.for.free.button': {
    id: 'create.account.for.free.button',
    defaultMessage: 'Tạo tài khoản miễn phí',
    description: 'Văn bản nhãn cho nút gửi form đăng ký',
  },
  'create.account.cta.button': {
    id: 'create.account.cta.button',
    defaultMessage: '{label}',
    description: 'Văn bản nhãn cho nút gửi form đăng ký cho những người dùng đến qua chuyển hướng',
  },
  // Institution login
  'register.institution.login.page.title': {
    id: 'register.institution.login.page.title',
    defaultMessage: 'Đăng ký với thông tin đăng nhập tổ chức/trường học',
    description: 'Tiêu đề của trang tổ chức',
  },
  // Validation messages
  'empty.name.field.error': {
    id: 'empty.name.field.error',
    defaultMessage: 'Nhập họ và tên của bạn',
    description: 'Thông báo lỗi cho trường họ và tên trống',
  },
  'empty.email.field.error': {
    id: 'empty.email.field.error',
    defaultMessage: 'Nhập email của bạn',
    description: 'Thông báo lỗi cho trường email trống',
  },
  'empty.username.field.error': {
    id: 'empty.username.field.error',
    defaultMessage: 'Tên đăng nhập phải từ 2 đến 30 ký tự',
    description: 'Thông báo lỗi cho trường tên đăng nhập trống',
  },
  'empty.password.field.error': {
    id: 'empty.password.field.error',
    defaultMessage: 'Tiêu chí mật khẩu chưa được đáp ứng',
    description: 'Thông báo lỗi cho trường mật khẩu trống',
  },
  'empty.country.field.error': {
    id: 'empty.country.field.error',
    defaultMessage: 'Chọn quốc gia hoặc khu vực cư trú của bạn',
    description: 'Thông báo lỗi khi không có quốc gia/khu vực nào được chọn',
  },
  'invalid.country.field.error': {
    id: 'invalid.country.field.error',
    defaultMessage: 'Quốc gia phải khớp với một tùy chọn có sẵn trong menu dropdown.',
    description: 'Thông báo lỗi khi quốc gia không hợp lệ',
  },
  'email.do.not.match': {
    id: 'email.do.not.match',
    defaultMessage: 'Các địa chỉ email không khớp.',
    description: 'Email không khớp để xác nhận email',
  },
  'email.invalid.format.error': {
    id: 'email.invalid.format.error',
    defaultMessage: 'Nhập một địa chỉ email hợp lệ',
    description: 'Lỗi xác thực cho địa chỉ email không hợp lệ',
  },
  'username.validation.message': {
    id: 'username.validation.message',
    defaultMessage: 'Tên đăng nhập phải từ 2 đến 30 ký tự',
    description: 'Thông báo lỗi cho trường tên đăng nhập trống',
  },
  'name.validation.message': {
    id: 'name.validation.message',
    defaultMessage: 'Nhập tên hợp lệ',
    description: 'Thông báo xác thực xuất hiện khi họ và tên chứa URL',
  },
  'password.validation.message': {
    id: 'password.validation.message',
    defaultMessage: 'Tiêu chí mật khẩu chưa được đáp ứng',
    description: 'Thông báo lỗi cho mật khẩu trống hoặc không hợp lệ',
  },
  'username.format.validation.message': {
    id: 'username.format.validation.message',
    defaultMessage: 'Tên đăng nhập chỉ có thể chứa chữ cái (A-Z, a-z), số (0-9), dấu gạch dưới (_) và dấu gạch ngang (-). Tên đăng nhập không thể chứa khoảng trắng',
    description: 'Thông báo xác thực xuất hiện khi định dạng tên đăng nhập không hợp lệ',
  },
  // Error messages
  'registration.request.failure.header': {
    id: 'registration.request.failure.header',
    defaultMessage: 'Chúng tôi không thể tạo tài khoản của bạn.',
    description: 'thông báo lỗi khi đăng ký thất bại.',
  },
  'registration.empty.form.submission.error': {
    id: 'registration.empty.form.submission.error',
    defaultMessage: 'Vui lòng kiểm tra phản hồi của bạn và thử lại.',
    description: 'Thông báo lỗi xuất hiện ở đầu form khi gửi form trống',
  },
  'registration.request.server.error': {
    id: 'registration.request.server.error',
    defaultMessage: 'Đã xảy ra lỗi. Hãy thử làm mới trang hoặc kiểm tra kết nối internet của bạn.',
    description: 'Thông báo lỗi cho lỗi máy chủ nội bộ.',
  },
  'registration.rate.limit.error': {
    id: 'registration.rate.limit.error',
    defaultMessage: 'Quá nhiều lần đăng ký thất bại. Hãy thử lại sau.',
    description: 'Thông báo lỗi xuất hiện khi người dùng ẩn danh đã thực hiện quá nhiều lần đăng ký thất bại',
  },
  'registration.tpa.session.expired': {
    id: 'registration.tpa.session.expired',
    defaultMessage: 'Đăng ký bằng {provider} đã hết thời gian.',
    description: '',
  },
  'registration.tpa.authentication.failure': {
    id: 'registration.tpa.authentication.failure',
    defaultMessage: 'Chúng tôi xin lỗi, bạn không được phép truy cập {platform_name} qua kênh này. '
        + 'Vui lòng liên hệ với quản trị viên học tập hoặc người quản lý để truy cập {platform_name}.'
        + '{lineBreak}{lineBreak}Chi tiết lỗi:{lineBreak}{errorMessage}',
    description: 'Thông báo lỗi khi pipeline xác thực bên thứ ba thất bại',
  },
  // Terms of Service and Honor Code
  'terms.of.service.and.honor.code': {
    id: 'terms.of.service.and.honor.code',
    defaultMessage: 'Điều khoản Dịch vụ và Quy tắc Danh dự',
    description: 'Văn bản cho liên kết chuyển hướng người dùng đến điều khoản dịch vụ và quy tắc danh dự',
  },
  'privacy.policy': {
    id: 'privacy.policy',
    defaultMessage: 'Chính sách Bảo mật',
    description: 'Văn bản cho liên kết chuyển hướng người dùng đến chính sách bảo mật',
  },
  'honor.code': {
    id: 'honor.code',
    defaultMessage: 'Quy tắc Danh dự',
    description: 'Văn bản cho liên kết chuyển hướng người dùng đến quy tắc danh dự',
  },
  'terms.of.service': {
    id: 'terms.of.service',
    defaultMessage: 'Điều khoản Dịch vụ',
    description: 'Văn bản cho liên kết chuyển hướng người dùng đến điều khoản dịch vụ',
  },
  // miscellaneous strings
  'registration.username.suggestion.label': {
    id: 'registration.username.suggestion.label',
    defaultMessage: 'Gợi ý:',
    description: 'Văn bản nhãn tên đăng nhập gợi ý.',
  },
  'did.you.mean.alert.text': {
    id: 'did.you.mean.alert.text',
    defaultMessage: 'Ý bạn là',
    description: 'Gợi ý thông báo "Ý bạn là"',
  },
  // Terms and conditions hardcoded text
  'register.page.terms.of.service.and.honor.code': {
    id: 'register.page.terms.of.service.and.honor.code',
    defaultMessage: 'Bằng việc tạo tài khoản, bạn đồng ý với {tosAndHonorCode} và bạn xác nhận rằng {platformName} và mỗi Thành viên xử lý dữ liệu cá nhân của bạn theo {privacyPolicy}.',
    description: 'Văn bản xuất hiện trên form đăng ký nêu quy tắc danh dự và chính sách bảo mật',
  },
  'register.page.terms.of.service': {
    id: 'register.page.terms.of.service',
    defaultMessage: 'Tôi đồng ý với {platformName}&nbsp;{termsOfService}',
    description: 'Văn bản xuất hiện trên form đăng ký nêu điều khoản dịch vụ. Đây là tài liệu pháp lý mà người dùng phải đồng ý.',
  },
  'register.page.honor.code': {
    id: 'register.page.honor.code',
    defaultMessage: 'Tôi đồng ý với {platformName}&nbsp;{tosAndHonorCode}',
    description: 'Văn bản xuất hiện trên form đăng ký nêu quy tắc danh dự',
  },
});

export default messages;
