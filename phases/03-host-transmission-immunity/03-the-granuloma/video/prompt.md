# Prompt: video giải thích Granuloma (u hạt), bài 03-03

Prompt dùng với skill `explainer-video` (https://github.com/doorlessai/explainer-video) để dựng lại video. Kịch bản chi tiết từng cảnh nằm ở `script.vi.md`, mã nguồn cảnh ở `scene/index.html`.

## Mục tiêu
Video giải thích cấu trúc, sự đa dạng và diễn tiến của granuloma trong bệnh lao, cho học viên y khoa. Dài khoảng 2 phút 30 giây, 17 cảnh × 9 giây, khung 16:9, 1080p, 30 fps. Không giọng đọc, có phụ đề tiếng Việt, nhạc nền `editorial_pulse`.

## Nguồn nội dung
- Bài học 03-03 "The granuloma" của khóa học.
- Cadena AM, Fortune SM, Flynn JL. Heterogeneity in tuberculosis. Nat Rev Immunol 2017;17:691–702. doi:10.1038/nri.2017.69
- Vùng tiền viêm/kháng viêm: Marakalala 2016 (doi:10.1038/nm.4073), Mattila 2013 (doi:10.4049/jimmunol.1300113). Tiền viêm ở lõi và myeloid cuff (rìa hoại tử); kháng viêm ở lymphoid cuff.
- Số liệu thời gian (4 tuần, 11 tuần, ~10% u vô khuẩn, tuần 3–6) là từ mô hình khỉ, phải ghi rõ trên màn hình.

## Phong cách hình ảnh
- Nền đen, bố cục 2D, cột chữ bên trái (tiêu đề lớn, nhãn thuật ngữ có đường chỉ dẫn), hình minh họa bên phải.
- Hình tế bào, phổi, phế nang, mạch máu, thuốc lấy từ NIH BioArt (public domain, NIAID Visual & Medical Arts). Vi khuẩn lao: hình BioArt "Bacillus Bacteria" đổi màu đỏ. Tế bào khổng lồ: macrophage BioArt ẩn nhân gốc, vẽ thêm vòng nhân hình móng ngựa. Không sao chép hình của bài báo.
- Mặt cắt granuloma dựng bằng mô hình 3D chiếu xuống canvas 2D: lõi caseum, vòng trong (đại thực bào, foamy, giant cell, neutrophil, dendritic cell), vòng ngoài (T, B, NK, fibroblast).
- Khi mô tả vùng nào thì làm nổi vùng đó (viền nét đứt, các vùng còn lại tối đi). Khi chỉ vào một tế bào thì chọn tế bào cố định trong suốt nhãn, vẽ lại lên trên và khoanh vòng.
- Màu: caseum #EBC184, đại thực bào #C084FC, lympho #38BDF8, nguyên bào sợi #95C9C2, vi khuẩn #F43F5E, kiểm soát #81E6CA, tiến triển #FFA36D.

## Quy tắc ngôn ngữ (theo project)
Thuật ngữ khoa học giữ tiếng Anh, tiếng Việt trong ngoặc theo y văn Việt Nam, ví dụ "Caseum (chất bã đậu)". Tên thuốc giữ nguyên. Thuật ngữ chưa chắc thì đánh dấu ⚑ trong kịch bản để người duyệt kiểm tra. Đã duyệt: Subclinical TB (lao chưa có biểu hiện lâm sàng), tồn lưu không nhân lên, u hạt vô khuẩn.

## Cấu trúc 17 cảnh
1. Granuloma, dấu ấn bệnh học của lao
2. Phổ bệnh lao: Cleared → LTBI → Subclinical → Active → Severe
3. Thực bào trong phế nang
4. Một vi khuẩn, một u hạt
5. Hình thành, kèm biểu đồ mốc 4 và 11 tuần
6. Cắt ngang: 3 vùng
7. Lõi: caseous necrosis, caseum
8. Vòng trong: epithelioid, foamy, giant cell, neutrophil, dendritic cell
9. Vòng ngoài: T CD4+/CD8+, B cell, viền xơ
10. Cân bằng viêm: tiền viêm (lõi + myeloid cuff), kháng viêm (lymphoid cuff)
11. Sáu dạng granuloma
12. Mỗi u một số phận: vô khuẩn, ổn định, lan tràn
13. U hạt quyết định kết cục: clearance, latent/subclinical, active
14. Kín và hở: closed granuloma và cavity
15. Lan tràn và tái hoạt (tuần 3–6, ức chế TNF, HIV)
16. Vi khuẩn tồn lưu khi thiếu oxy, dung nạp thuốc, phác đồ 6 tháng
17. Thuốc thấm khác nhau (rifampicin, moxifloxacin, pyrazinamide), thẻ kết có trích dẫn

## Dựng lại
Đặt thư mục `scene/` vào `projects/granuloma/` của repo explainer-video, rồi chạy:
```
node core/render/readcheck.mjs projects/granuloma/index.html --aspect 16:9
node core/build-film.mjs projects/granuloma/index.html --aspect 16:9 --fps 30 --no-voice --out out/granuloma.mp4
```
