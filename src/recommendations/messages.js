import { defineMessages } from '@edx/frontend-platform/i18n';

const messages = defineMessages({
  'recommendation.page.title': {
    id: 'recommendation.page.title',
    defaultMessage: 'Đề xuất | {siteName}',
    description: 'tiêu đề trang đề xuất',
  },
  'recommendation.page.heading': {
    id: 'recommendation.page.heading',
    defaultMessage: 'Chúng tôi có một vài đề xuất để giúp bạn bắt đầu.',
    description: 'tiêu đề trang đề xuất',
  },
  'recommendation.skip.button': {
    id: 'recommendation.skip.button',
    defaultMessage: 'Bỏ qua bây giờ',
    description: 'Văn bản nút bỏ qua',
  },
  'recommendation.option.trending': {
    id: 'recommendation.option.trending',
    defaultMessage: 'Đang thịnh hành',
    description: 'Tiêu đề cho sản phẩm đang thịnh hành',
  },
  'recommendation.option.popular': {
    id: 'recommendation.option.popular',
    defaultMessage: 'Phổ biến nhất',
    description: 'Tiêu đề cho sản phẩm phổ biến',
  },
  'recommendation.option.recommended.for.you': {
    id: 'recommendation.option.recommended.for.you',
    defaultMessage: 'Được đề xuất cho bạn',
    description: 'Tiêu đề cho sản phẩm cá nhân hóa',
  },
});

export const cardBadgesMessages = defineMessages({
  'recommendation.product-card.pill-text.course': {
    id: 'recommendation.product-card.pill-text.course',
    description: 'Văn bản trên thẻ sản phẩm mô tả dòng sản phẩm mà mục này thuộc về',
    defaultMessage: 'Khóa học',
  },
  'recommendation.product-card.pill-text.professional-certificate': {
    id: 'recommendation.product-card.pill-text.professional-certificate',
    description: 'Văn bản trên thẻ sản phẩm mô tả dòng sản phẩm mà mục này thuộc về',
    defaultMessage: 'Chứng chỉ Chuyên nghiệp',
  },
});

export const cardFooterMessages = defineMessages({
  'recommendation.product-card.footer-text.emeritus': {
    id: 'recommendation.product-card.pill-text.emeritus',
    description: 'Văn bản trên thẻ sản phẩm mô tả dòng sản phẩm mà mục này thuộc về',
    defaultMessage: 'Được cung cấp trên Emeritus',
  },
  'recommendation.product-card.footer-text.shorelight': {
    id: 'recommendation.product-card.pill-text.shorelight',
    description: 'Văn bản trên thẻ sản phẩm mô tả dòng sản phẩm mà mục này thuộc về',
    defaultMessage: 'Được cung cấp qua Shorelight',
  },
  'recommendation.product-card.footer-text.number-of-courses': {
    id: 'recommendation.product-card.footer-text.number-of-courses',
    description: 'Nhãn trong footer thẻ hiển thị có bao nhiêu khóa học trong một chương trình',
    defaultMessage: '{length} {label}',
  },
  'recommendation.product-card.footer-text.subscription': {
    id: 'recommendation.product-card.footer-text.subscription',
    description: 'Nhãn trong footer thẻ mô tả rằng đó là một chương trình đăng ký',
    defaultMessage: 'Đăng ký',
  },
});

export const externalLinkIconMessages = defineMessages({
  'recommendation.product-card.launch-icon.sr-text': {
    id: 'recommendation.product-card.launch-icon.sr-text',
    description: 'Văn bản đọc màn hình cho biểu tượng khởi chạy trên thẻ',
    defaultMessage: 'Mở liên kết trong tab mới',
  },
});

export default messages;
