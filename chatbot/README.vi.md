# Phần hỏi đáp kho tài liệu

Trang web vẫn đặt ở GitHub Pages. Phần này chạy trên Cloudflare, giữ khóa API và gọi Claude Haiku 5.5.

Cách hoạt động:

1. Trình duyệt dùng ô tìm kiếm sẵn có để chọn tối đa sáu bài, tìm thêm tối đa 24 quan hệ trong đồ thị kiến thức, rồi gửi câu hỏi cùng mã bài và mã quan hệ.
2. Cloudflare kiểm tra mã truy cập và số lượt hỏi, tự tải nội dung các bài và quan hệ đó từ trang web, rồi gửi cho Claude.
3. Trang hiện câu trả lời kèm đoạn gốc và liên kết về bài. Với quan hệ trong đồ thị, trang hiện câu trích nguyên văn và liên kết tới bài báo gốc.

### Đánh dấu phần không có nguồn

Claude dẫn đoạn gốc cho từng ý trong câu trả lời. Phần nào Claude không dẫn được
đoạn nào thì phần đó do mô hình tự viết. `src/logic.js` bọc phần đó trong hai dấu
`⟪ ⟫` và trả về số lần xuất hiện ở trường `unsourced`; `site/assets/ask.js` hiện
phần đó với gạch chân mờ, kèm một dòng nhắc người đọc kiểm tra kỹ. Câu trả lời
không dẫn được đoạn nào từ đầu đến cuối vẫn bị thay bằng thông báo không tìm thấy
như trước.

### Phần đồ thị kiến thức

- `site/assets/ask-graph.js` nhận ra khái niệm trong câu hỏi và chọn quan hệ. Câu hỏi không nhắc đến khái niệm nào trong đồ thị thì được trả lời từ bài đọc như trước.
- `scripts/ask_graph.py` ghi quan hệ ra `site/assets/ask/graph-*.json` mỗi lần dựng trang, lấy từ `site/assets/graph-data.js`. Sửa đồ thị thì chạy `python scripts/build_graph.py` rồi đẩy lên GitHub, không cần sửa gì ở đây.
- Chỉ dùng quan hệ có câu trích nguyên văn và đã đối chiếu với bài báo.
- Câu hỏi về liều thuốc không dùng đồ thị, vì đồ thị có cả liều trong thử nghiệm và trên động vật.

## Cài đặt lần đầu

Làm trong trình duyệt, không cần cài phần mềm. Tên nút trên trang Cloudflare và Claude có thể thay đổi đôi chút theo thời gian.

### Bước 1. Đưa mã nguồn lên GitHub

Đẩy các tệp lên nhánh `main` như mọi lần. Nút hỏi đáp chưa hiện vì chưa có địa chỉ, nên trang web không thay đổi.

Sau vài phút, mở https://oucru-tb.github.io/assets/ask/01-01.vi.json. Nếu thấy chữ thì bước này đã xong.

### Bước 2. Tạo khóa API Claude và đặt hạn mức chi tiêu

1. Vào https://platform.claude.com và tạo tài khoản. Mua một khoản tín dụng nhỏ ở mục Billing. Không bật tự động nạp thêm (auto-reload): khi hết tiền, phần hỏi đáp sẽ dừng.
2. Vào https://platform.claude.com/settings/workspaces, bấm **Create workspace**, đặt tên `tb-hoi-dap`.
3. Mở workspace vừa tạo, chọn **Spend limits**, bấm **Set limit** cạnh **Monthly spend limit** và nhập hạn mức, ví dụ 5 USD.
4. Vào https://platform.claude.com/settings/keys, chọn workspace `tb-hoi-dap`, bấm **Create key**. Sao chép khóa để dùng ở bước 4.

Khóa API giống mật khẩu. Chỉ dán khóa vào Cloudflare. Không gửi khóa qua thư, tin nhắn hay đưa lên GitHub.

### Bước 3. Tạo phần hỏi đáp trên Cloudflare

1. Tạo tài khoản miễn phí tại https://dash.cloudflare.com.
2. Vào **Workers & Pages**, bấm **Create application**, chọn **GitHub** và cho phép truy cập repo `oucru-tb.github.io`. Người thực hiện cần có quyền quản trị tổ chức `oucru-tb` trên GitHub.
3. Chọn repo đó và điền:
   - Tên dự án: `tb-hoi-dap` (phải đúng tên này)
   - Lệnh build (Build command): để trống
   - Lệnh deploy (Deploy command): `npx wrangler deploy`
   - Thư mục gốc (Root directory, có thể nằm trong phần cài đặt nâng cao): `chatbot`
4. Bấm **Save and Deploy** và chờ báo thành công. Trang sẽ cho một địa chỉ dạng `https://tb-hoi-dap.ten-cua-ban.workers.dev`.

### Bước 4. Nhập hai giá trị bí mật

Trong Cloudflare, mở `tb-hoi-dap`, vào **Settings**, mục **Variables and Secrets**, bấm **Add**. Chọn loại **Secret** cho cả hai:

| Tên biến | Giá trị |
| --- | --- |
| `ANTHROPIC_API_KEY` | Khóa vừa tạo ở bước 2 |
| `ACCESS_CODE` | Mã truy cập tự đặt, nên dài từ 12 ký tự, để đưa cho người dùng |

Bấm **Deploy** để lưu.

### Bước 5. Kiểm tra

Mở địa chỉ ở bước 3, thêm `/health` ở cuối. Kết quả đúng:

```json
{"access_code":"ok","api_key":"ok","site":"ok","graph":"ok","claude":"ok","runs_in":"US (...)","model":"claude-haiku-5-5"}
```

| Thấy | Nguyên nhân và cách xử lý |
| --- | --- |
| `"missing"` | Chưa nhập giá trị bí mật tương ứng ở bước 4, hoặc sai tên biến |
| `"site":"no_reading_files"` | Trang web chưa có thư mục `assets/ask`. Xem lại bước 1 |
| `"graph":"no_graph_files"` | Trang web chưa có tệp quan hệ. Đợi GitHub dựng xong trang; phần hỏi đáp vẫn chạy bằng bài đọc |
| `"claude":"api_key"` | Khóa API sai hoặc đã bị xóa |
| `"claude":"credit"` | Hết tín dụng hoặc đã chạm hạn mức chi tiêu |
| `"claude":"forbidden"` | Claude từ chối do vị trí máy chủ hoặc do quyền của khóa. Xem `runs_in`: nếu là `HK` thì lỗi do vị trí |

### Bước 6. Bật nút hỏi đáp

Mở `site/assets/ask-config.js` trên GitHub, bấm biểu tượng bút chì, điền địa chỉ ở bước 3 vào giữa hai dấu nháy rồi lưu:

```js
window.TB_ASK_URL = 'https://tb-hoi-dap.ten-cua-ban.workers.dev';
```

Sau vài phút, nút **Hỏi kho tài liệu** hiện ở góc phải bên dưới. Để tắt, xóa địa chỉ này đi.

## Giới hạn và an toàn

- Mỗi ngày tối đa 200 câu cho tất cả người dùng, mỗi địa chỉ mạng tối đa 40 câu một giờ. Những người trong cùng một cơ quan thường dùng chung một địa chỉ mạng. Hai con số này ở `wrangler.jsonc`.
- Nhập sai mã 10 lần trong một giờ thì địa chỉ mạng đó bị chặn đến giờ kế tiếp.
- Claude không có công cụ nào và chỉ nhận câu hỏi cùng nội dung bài và quan hệ đã đăng.
- Câu trả lời không dẫn được đoạn nào trong kho sẽ bị thay bằng thông báo không tìm thấy.
- Câu hỏi hoặc câu trả lời có liều thuốc thì chỉ hiện đoạn nguyên văn, không hiện phần diễn giải.
- Nhật ký chỉ ghi loại kết quả, số token, thời gian và mã lỗi, không ghi câu hỏi. Địa chỉ mạng chỉ được lưu dưới dạng mã băm để đếm lượt, và bị xóa khi có lượt hỏi mới sau vài giờ.
- Câu hỏi được gửi tới Anthropic. Trước khi mở cho nhiều người, cần xem chính sách lưu dữ liệu: https://platform.claude.com/docs/en/manage-claude/api-and-data-retention

Phần gọi Claude được cố định ở Hoa Kỳ bằng tính năng jurisdiction của Cloudflare Durable Objects. Lý do: Cloudflare có thể xử lý yêu cầu từ Việt Nam tại Hong Kong, nơi API của Claude không được cung cấp.

## Đổi mã truy cập hoặc khóa

Sửa giá trị ở **Variables and Secrets** rồi bấm **Deploy**. Nếu nghi khóa bị lộ, xóa khóa đó ngay tại https://platform.claude.com/settings/keys rồi tạo khóa mới.

## Kiểm thử

Cần Node.js 22 trở lên. Chạy trong thư mục `chatbot`:

```powershell
npm install
python ..\scripts\build_site.py
npm test          # dùng API giả lập, không cần khóa, không tốn tiền
```

Chấm bằng Claude thật với 34 câu trong `eval/questions.json`, tốn khoảng 0,1 USD:

```powershell
$env:WORKER_URL='https://tb-hoi-dap.ten-cua-ban.workers.dev'
$env:ACCESS_CODE='ma-truy-cap'
npm run eval
```
