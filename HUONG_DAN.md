# MindfulChat - Ứng dụng Chatbot Hỗ trợ Giao tiếp Tích cực 🌸

Ứng dụng chatbot thông minh giúp học sinh giao tiếp một cách văn minh, tôn trọng và tích cực, sử dụng AI để phát hiện ngôn ngữ tiêu cực.

## ✨ Tính năng chính

### Cho Học sinh
- **Giao diện chat đẹp mắt**: Thiết kế hiện đại với màu sắc nhẹ nhàng, dễ chịu
- **Phát hiện ngôn ngữ tiêu cực**: Tích hợp AI từ Hugging Face để phát hiện từ ngữ độc hại, hung hăng
- **Phản hồi thông minh**: Bot phản hồi nhẹ nhàng, động viên khi phát hiện ngôn ngữ tiêu cực
- **Lưu lịch sử chat**: Tất cả tin nhắn được lưu tự động
- **Hỗ trợ tiếng Việt**: Giao diện và phản hồi hoàn toàn bằng tiếng Việt

### Cho Giáo viên
- **Bảng điều khiển thống kê**:
  - Tổng số tin nhắn
  - Số tin nhắn bị gắn cờ (tiêu cực)
  - Tỷ lệ giao tiếp tích cực
  - Số phản hồi của bot
- **Xem tin nhắn tiêu cực**: Danh sách các tin nhắn bị phát hiện có nội dung tiêu cực
- **Điểm số độc hại**: Mỗi tin nhắn tiêu cực có điểm số từ 0-100%

## 🚀 Cách sử dụng

### Bước 1: Mở ứng dụng
```
Double-click vào file: mindfulchat.html
```

### Bước 2: Cấu hình API Key (Tùy chọn nhưng khuyến nghị)

1. Truy cập: https://huggingface.co/settings/tokens
2. Đăng ký tài khoản miễn phí (nếu chưa có)
3. Tạo Access Token mới:
   - Click "New token"
   - Đặt tên cho token (ví dụ: "MindfulChat")
   - Chọn quyền: **Read**
   - Click "Generate token"
4. Copy token vừa tạo
5. Paste vào ô "Nhập API key..." trong ứng dụng
6. Click "Lưu API Key"

**Lưu ý**: Không có API key, ứng dụng vẫn hoạt động nhưng không phát hiện được ngôn ngữ tiêu cực.

### Bước 3: Bắt đầu trò chuyện
1. Gõ tin nhắn vào ô chat
2. Nhấn **Enter** hoặc click nút gửi (➤)
3. Bot sẽ phản hồi dựa trên nội dung tin nhắn:
   - **Nếu tích cực**: Khen ngợi và động viên
   - **Nếu tiêu cực**: Nhắc nhở nhẹ nhàng và gợi ý cách diễn đạt tốt hơn

## 🎨 Thiết kế

### Màu sắc
- **Chủ đạo**: Tím gradient (#667eea → #764ba2)
- **Phụ**: Hồng gradient (#f093fb → #f5576c)
- **Nền**: Dark mode với hiệu ứng glassmorphism
- **Accent**: Xanh dương (#4facfe), Xanh ngọc (#a8edea)

### Hiệu ứng
- ✨ Glassmorphism (kính mờ)
- 🌊 Gradient động
- 💫 Micro-animations
- 🎭 Smooth transitions

## 🔧 Công nghệ sử dụng

- **Frontend**: React 18 (Functional Components + Hooks)
- **Styling**: Vanilla CSS với CSS Variables
- **AI Model**: Hugging Face - unitary/toxic-bert
- **Storage**: localStorage (lưu trữ local)
- **Fonts**: Google Fonts (Inter, Outfit)

## 📊 Cách hoạt động của AI

### Model: toxic-bert
- **Nguồn**: Hugging Face (unitary/toxic-bert)
- **Chức năng**: Phân tích văn bản và phát hiện:
  - Ngôn ngữ độc hại (toxic)
  - Lời lẽ xúc phạm (insult)
  - Đe dọa (threat)
  - Nội dung tục tĩu (obscene)

### Ngưỡng phát hiện
- **>50%**: Tin nhắn được đánh dấu là tiêu cực
- **≤50%**: Tin nhắn được coi là tích cực

### Ví dụ phản hồi

**Khi phát hiện ngôn ngữ tiêu cực:**
```
"Mình nhận thấy lời nói của bạn có vẻ hơi nặng nề đấy. 😊 
Hãy thử thở sâu và diễn đạt lại nhẹ nhàng hơn nhé! 
Bạn đang cảm thấy thế nào và muốn chia sẻ điều gì?"
```

**Khi tin nhắn tích cực:**
```
"Tuyệt vời! Cách diễn đạt của bạn rất tốt đấy! 😊 
Mình có thể giúp gì thêm cho bạn không?"
```

## 💡 Mẹo sử dụng

### Cho Học sinh
1. **Thử nghiệm**: Hãy thử gửi các tin nhắn khác nhau để xem bot phản hồi như thế nào
2. **Học hỏi**: Chú ý cách bot gợi ý diễn đạt tích cực hơn
3. **Thực hành**: Luyện tập giao tiếp tôn trọng qua các cuộc trò chuyện

### Cho Giáo viên
1. **Theo dõi**: Kiểm tra bảng điều khiển thường xuyên
2. **Can thiệp**: Nếu thấy nhiều tin nhắn tiêu cực, hãy nói chuyện với học sinh
3. **Động viên**: Khen ngợi khi tỷ lệ tích cực cao

## 🔒 Bảo mật & Quyền riêng tư

- ✅ Tất cả dữ liệu lưu trên **máy tính cá nhân** (localStorage)
- ✅ Không gửi dữ liệu lên server (trừ API Hugging Face để phân tích)
- ✅ API key được lưu an toàn trên trình duyệt
- ✅ Có thể xóa dữ liệu bất kỳ lúc nào (xóa cache trình duyệt)

## 🐛 Khắc phục sự cố

### Bot không phản hồi
- ✓ Kiểm tra API key đã được lưu chưa
- ✓ Kiểm tra kết nối internet
- ✓ Thử refresh lại trang (F5)

### API key không hoạt động
- ✓ Đảm bảo đã copy đầy đủ token
- ✓ Kiểm tra token có quyền "read"
- ✓ Thử tạo token mới

### Không phát hiện ngôn ngữ tiêu cực
- ✓ Model AI có thể cần vài giây để khởi động lần đầu
- ✓ Một số từ tiếng Việt có thể không được phát hiện chính xác
- ✓ Ngưỡng phát hiện là 50% - có thể điều chỉnh trong code

### Tin nhắn không lưu
- ✓ Kiểm tra localStorage có bật không
- ✓ Không sử dụng chế độ ẩn danh/incognito
- ✓ Xóa cache và thử lại

## 📝 Tùy chỉnh

### Thay đổi phản hồi của bot
Mở file `mindfulchat.html`, tìm function `generateEmpatheticResponse()` và chỉnh sửa mảng `responses`.

### Điều chỉnh ngưỡng phát hiện
Tìm dòng:
```javascript
isToxic: maxScore > 0.5
```
Thay `0.5` thành giá trị khác (0.0 - 1.0)

### Thay đổi màu sắc
Chỉnh sửa CSS variables trong phần `:root`:
```css
--primary-purple: #667eea;
--accent-blue: #4facfe;
```

## 📚 Học thêm

### Về Hugging Face
- Website: https://huggingface.co
- Docs: https://huggingface.co/docs
- Models: https://huggingface.co/models

### Về React
- Website: https://react.dev
- Tutorial: https://react.dev/learn

### Về Giao tiếp tích cực
- Tìm hiểu về "Nonviolent Communication"
- Đọc sách về kỹ năng giao tiếp
- Thực hành lắng nghe tích cực

## 🎯 Mục tiêu giáo dục

Ứng dụng này giúp:
1. **Nâng cao nhận thức** về tác động của lời nói
2. **Rèn luyện kỹ năng** giao tiếp tích cực
3. **Tạo môi trường** học tập an toàn, tôn trọng
4. **Phát triển trí tuệ cảm xúc** (EQ)
5. **Giảm bạo lực học đường** qua ngôn từ

## 🤝 Đóng góp

Nếu bạn muốn cải thiện ứng dụng:
1. Thêm nhiều phản hồi đa dạng hơn
2. Hỗ trợ nhiều ngôn ngữ
3. Thêm tính năng xuất báo cáo
4. Tích hợp với hệ thống quản lý học tập

## 📞 Hỗ trợ

Nếu gặp vấn đề, hãy:
1. Đọc lại phần "Khắc phục sự cố"
2. Kiểm tra console của trình duyệt (F12)
3. Thử với trình duyệt khác

## 📄 Giấy phép

Dự án này được tạo ra cho mục đích giáo dục. Bạn có thể tự do sử dụng và chỉnh sửa.

---

**Được phát triển với ❤️ để tạo ra một môi trường giao tiếp tích cực cho học sinh**

🌸 MindfulChat - Nơi mỗi lời nói đều quan trọng!
