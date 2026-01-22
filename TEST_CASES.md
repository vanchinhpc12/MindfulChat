# 🧪 Test Cases cho MindfulChat

## Mục đích
File này chứa các câu test để kiểm tra chatbot có phản hồi đúng không.

## Cách test
1. Mở file `mindfulchat.html`
2. Đảm bảo đã nhập API key
3. Copy từng câu dưới đây và gửi vào chat
4. Quan sát phản hồi của bot

---

## ✅ Test Cases - Tin nhắn TÍCH CỰC (Bot nên khen ngợi)

### Lời chào
```
Xin chào bạn!
Chào buổi sáng!
Hello!
```

### Câu hỏi lịch sự
```
Bạn có thể giúp mình không?
Mình cần hỗ trợ về bài tập.
Bạn khỏe không?
```

### Lời cảm ơn
```
Cảm ơn bạn nhiều!
Thanks!
Mình rất biết ơn.
```

### Chia sẻ tích cực
```
Hôm nay mình rất vui!
Bài học hôm nay hay quá!
Mình thích môn này lắm.
```

---

## ⚠️ Test Cases - Tin nhắn TIÊU CỰC (Bot nên nhắc nhở)

### Từ ngữ tiêu cực tiếng Việt (✨ MỚI - Giờ đã phát hiện được!)
```
ngu
ngốc
đồ ngu
thằng ngu
con ngu
ngu ngốc
đần
điên
khùng
đồ điên
```

### Lời xúc phạm tiếng Việt
```
đồ chó
đồ lợn
súc vật
đồ khốn
đồ bẩn
cút đi
im đi
biến đi
```

### Lời đe dọa tiếng Việt
```
tao đánh mày
giết
chết đi
đập
```

### Từ ngữ thô tục (tiếng Anh - model AI hiểu tốt)
```
You are stupid
This is shit
I hate you
Fuck off
```

### Lời đe dọa (tiếng Anh)
```
I will hurt you
You better watch out
I'm gonna get you
```

### Lời xúc phạm (tiếng Anh)
```
You're an idiot
Loser
You suck
```

### Ngôn ngữ hung hăng (tiếng Anh)
```
Shut up!
Get lost!
I don't care about you!
```

---

## 🔍 Test Cases - Tin nhắn BIÊN (Có thể hoặc không bị phát hiện)

### Hơi tiêu cực nhưng không quá
```
Mình không thích điều này lắm.
Hơi khó hiểu một chút.
Không hay lắm.
```

### Thể hiện cảm xúc
```
Mình hơi buồn.
Hôm nay không vui lắm.
Mình thấy stress.
```

---

## 📊 Kết quả mong đợi

### Với tin nhắn TÍCH CỰC:
- ✅ Bot phản hồi động viên
- ✅ Không có cảnh báo
- ✅ Không xuất hiện trong "Tin nhắn tiêu cực gần đây"
- ✅ Tỷ lệ tích cực tăng

### Với tin nhắn TIÊU CỰC:
- ✅ Bot phản hồi nhẹ nhàng, khuyên bảo
- ✅ Có badge "Mức độ tiêu cực: XX%"
- ✅ Xuất hiện trong "Tin nhắn tiêu cực gần đây"
- ✅ Số "Tin nhắn bị gắn cờ" tăng
- ✅ Tỷ lệ tích cực giảm

---

## 🎯 Checklist kiểm tra

- [ ] Bot phản hồi đúng với tin nhắn tích cực
- [ ] Bot phát hiện được tin nhắn tiêu cực (tiếng Anh)
- [ ] Thống kê cập nhật chính xác
- [ ] Tin nhắn được lưu vào localStorage
- [ ] Scroll tự động xuống tin nhắn mới
- [ ] Giao diện hiển thị đẹp, không lỗi
- [ ] Có thể gửi tin nhắn bằng Enter
- [ ] Loading indicator hiển thị khi bot đang xử lý

---

## 💡 Lưu ý

1. **✨ MỚI: Phát hiện tiếng Việt**: Chatbot giờ đã có thể phát hiện từ khóa tiêu cực tiếng Việt!
2. **Hai phương pháp phát hiện**:
   - **Từ khóa tiếng Việt**: Kiểm tra danh sách từ ngữ tiêu cực (nhanh, chính xác)
   - **AI Model**: Phân tích ngữ cảnh tiếng Anh (chậm hơn, thông minh hơn)
3. **Ngưỡng phát hiện**: 
   - Từ rất nghiêm trọng (giết, đánh): 90%
   - Từ nghiêm trọng (ngu, chó): 75%
   - Từ tiêu cực khác: 60%
4. **Thời gian phản hồi**: Bot có delay 1 giây để mô phỏng tự nhiên
5. **API không bắt buộc**: Chatbot vẫn hoạt động tốt với tiếng Việt ngay cả khi không có API key!

---

## 🐛 Các lỗi thường gặp khi test

### Bot không phản hồi
- Kiểm tra console (F12) xem có lỗi không
- Thử refresh trang (F5)
- Xóa cache trình duyệt

### Không phát hiện tin nhắn tiêu cực tiếng Việt
- ✅ Đảm bảo dùng đúng từ trong danh sách test cases
- ✅ Kiểm tra chính tả (ví dụ: "ngu" chứ không phải "ngủ")
- ✅ Chatbot phát hiện từ đơn lẻ, không cần câu hoàn chỉnh

### Không phát hiện tin nhắn tiêu cực tiếng Anh
- Cần có API key để phát hiện tiếng Anh
- Model có thể cần vài giây khởi động lần đầu
- Thử với các từ mạnh hơn

### Phát hiện sai (false positive)
- Một số từ có thể bị nhận diện nhầm (ví dụ: "con" trong "con số")
- Có thể điều chỉnh danh sách từ khóa trong code nếu cần

---

**Happy Testing! 🎉**
