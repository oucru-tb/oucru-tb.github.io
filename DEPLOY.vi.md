# Đưa tài liệu tổng hợp lên GitHub Pages

[English](DEPLOY.md)

Trang web này là trang tĩnh. Nó không cần máy chủ, không cần cơ sở dữ liệu. GitHub Pages lưu trữ miễn phí.

## Trước khi bắt đầu

**Repo phải ở chế độ công khai (public).** Với gói GitHub miễn phí, Pages chỉ chạy trên repo công khai. Repo riêng tư cần gói Pro, Team hoặc Enterprise. Bạn có thể giữ riêng tư trong lúc viết và chuyển sang công khai khi muốn mở trang.

Nội dung hiện vẫn ghi **Bản nháp** cho tới khi các trưởng nhóm duyệt. Hãy cân nhắc điều đó trước khi công khai.

## Các bước

### 1. Tạo repo trên GitHub

Vào https://github.com/new

- **Repository name:** `oucru-tb-course`
- Chọn **Public** (hoặc Private nếu tài khoản có gói trả phí)
- **Không** tích "Add a README file", vì repo này đã có sẵn

Bấm **Create repository**.

### 2. Đẩy mã nguồn lên

Giải nén `oucru-tb-course.zip`, mở Terminal (macOS, Linux) hoặc Git Bash (Windows) trong thư mục vừa giải nén, rồi chạy:

```bash
cd oucru-tb-course
git remote add origin https://github.com/<TÊN-TÀI-KHOẢN>/oucru-tb-course.git
git branch -M main
git push -u origin main
```

Thay `<TÊN-TÀI-KHOẢN>` bằng tên tài khoản GitHub của bạn. Thư mục này đã là một repo git có sẵn lịch sử commit, nên không cần `git init`.

Nếu GitHub hỏi mật khẩu, hãy dùng **personal access token** chứ không phải mật khẩu tài khoản. Tạo token tại Settings > Developer settings > Personal access tokens > Tokens (classic), chọn quyền `repo`.

### 3. Bật GitHub Pages

Trên trang repo, vào **Settings > Pages**.

Ở mục **Build and deployment**, phần **Source**, chọn **GitHub Actions**.

Chỉ cần chọn vậy. Repo đã có sẵn file `.github/workflows/pages.yml`, nó sẽ tự chạy `scripts/build_site.py` rồi đăng thư mục `site/`.

### 4. Chờ lần chạy đầu tiên

Vào tab **Actions**. Bạn sẽ thấy một lần chạy tên "Deploy site to GitHub Pages". Lần đầu mất khoảng 1 đến 2 phút.

Khi xong, địa chỉ trang sẽ là:

```
https://<TÊN-TÀI-KHOẢN>.github.io/oucru-tb-course/
```

Địa chỉ này cũng hiện trong Settings > Pages sau khi chạy xong.

### 5. Từ đó về sau

Mỗi lần bạn `git push` lên nhánh `main`, trang web tự động dựng lại và cập nhật. Bạn không cần làm gì thêm.

Nếu sửa nội dung bài học trên máy, hãy chạy `python scripts/build_site.py` trước khi commit để kiểm tra tại chỗ, nhưng không bắt buộc: workflow sẽ tự chạy lại trên GitHub.

## Tạo repo trong organization

Ở bước 1, trên https://github.com/new có ô **Owner** ngay cạnh tên repo. Bấm vào đó và chọn organization thay vì tài khoản cá nhân. Các bước còn lại giống hệt, chỉ khác địa chỉ:

```bash
git remote add origin https://github.com/<TÊN-ORG>/oucru-tb-course.git
```

Trang sẽ ở `https://<TÊN-ORG>.github.io/oucru-tb-course/`

Ba điều cần biết:

- Bạn phải có quyền tạo repo trong organization đó. Nếu danh sách Owner không hiện tên org, nghĩa là org giới hạn quyền này cho owner, hoặc bạn chưa phải thành viên.
- GitHub Pages trên repo riêng tư trong organization cần gói Team hoặc Enterprise. Repo công khai thì miễn phí, kể cả với organization dùng gói miễn phí.
- Nếu organization bật SAML single sign-on hoặc giới hạn quyền của GitHub App, bạn cần cho phép token hoặc app truy cập, nếu không lệnh push sẽ bị từ chối.

Bạn cũng có thể bắt đầu ở tài khoản cá nhân rồi chuyển sang organization sau, bằng Settings > General > Transfer ownership. Chuyển xong, địa chỉ cũ tự chuyển hướng sang địa chỉ mới.

## Nếu muốn dùng tên miền riêng

Trong Settings > Pages, mục **Custom domain**, nhập tên miền. Sau đó ở nhà cung cấp tên miền, trỏ bản ghi CNAME về `<TÊN-TÀI-KHOẢN>.github.io`. GitHub sẽ tự cấp chứng chỉ HTTPS sau vài phút.

## Xử lý sự cố

| Triệu chứng | Nguyên nhân thường gặp |
| --- | --- |
| Trang trả về 404 | Pages chưa bật, hoặc lần chạy Actions đầu tiên chưa xong |
| Trang hiện nhưng trắng trơn | Mở Console của trình duyệt; thường do `assets/data.js` chưa được dựng |
| Ảnh không hiện | Thư mục `site/media/` chưa được commit; kiểm tra bằng `git status` |
| Actions báo lỗi đỏ | Mở lần chạy đó, xem log của bước `python scripts/build_site.py` |
| Settings > Pages không có mục Source | Repo đang riêng tư trên gói miễn phí |

## Lưu ý về góp ý

Phần góp ý và duyệt bài gửi thẳng vào Google Form của bạn. Form đó hoạt động với mọi người mở trang, kể cả khi họ không có tài khoản GitHub. Không có dữ liệu nào được lưu trên GitHub.
