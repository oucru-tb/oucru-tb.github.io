# Lời thoại (voiceover)

Giọng: ZeroTTS (zeroweight-ai/ZeroTTS, MIT), giọng có sẵn `kimoanh`. Giọng đọc tổng hợp bằng máy.
Mỗi cảnh có thể có nhiều đoạn lời; hình tạm dừng (hold) để chờ lời đọc xong (xem `timing.json`). Tổng thời lượng ~3 phút 9 giây.

| Cảnh | Bắt đầu | Lời thoại |
|---|---|---|
| 1 | 0.5s | Granuloma, hay u hạt, là dấu ấn bệnh học của bệnh lao. Nó hình thành ở nơi vi khuẩn lao cư trú. |
| 2 | 9.4s | Nhiễm lao là một phổ liên tục: từ loại trừ vi khuẩn, nhiễm lao tiềm ẩn, lao chưa có biểu hiện lâm sàng, đến lao hoạt động. |
| 3 | 18.5s | Đại thực bào phế nang nuốt vi khuẩn lao. Nhưng vi khuẩn vẫn sống sót bên trong tế bào. |
| 4 | 27.5s | Phần lớn granuloma bắt nguồn từ một vi khuẩn duy nhất. Mỗi u hạt là một vi môi trường riêng. |
| 5 | 36.5s | Vi khuẩn tăng nhanh trong khoảng bốn tuần đầu. Khi tế bào T đến, vi khuẩn bắt đầu bị tiêu diệt. |
| 6 | 45.5s | Cắt ngang granuloma, ta thấy ba vùng. |
| 6 | 51.1s | Lõi, |
| 6 | 52.9s | vòng trong, |
| 6 | 54.7s | và vòng ngoài. |
| 7 | 56.8s | Lõi là chất bã đậu, hoại tử và không có tế bào. Vi khuẩn ở đây sống rất chậm. |
| 8 | 65.6s | Vòng trong chủ yếu là đại thực bào dạng biểu mô, |
| 8 | 69.0s | đại thực bào bọt, |
| 8 | 71.2s | tế bào khổng lồ nhiều nhân, |
| 8 | 73.5s | kèm bạch cầu trung tính và tế bào tua. |
| 9 | 77.0s | Vòng ngoài gồm tế bào T CD4, CD8 và tế bào B. Ngoài cùng có thể có viền xơ. |
| 10 | 86.3s | Vùng trung tâm, gồm lõi và rìa hoại tử, mang tín hiệu tiền viêm. |
| 10 | 91.2s | Vùng ngoại vi, nơi có tế bào lympho, mang tín hiệu kháng viêm. |
| 10 | 95.2s | Dưới mười phần trăm tế bào T tiết cytokine. |
| 10 | 98.2s | Cân bằng tốt giúp u dễ trở nên vô khuẩn hơn. |
| 11 | 101.9s | Granuloma có nhiều dạng khác nhau: |
| 11 | 104.2s | bã đậu, |
| 11 | 105.2s | không hoại tử, |
| 11 | 106.3s | giàu bạch cầu trung tính, |
| 11 | 108.0s | vôi hóa, |
| 11 | 109.0s | xơ hóa, |
| 11 | 110.2s | và dạng hang. |
| 11 | 111.2s | Nhiều dạng có thể cùng có trong một người bệnh. |
| 12 | 115.6s | Mỗi granuloma có số phận riêng: vô khuẩn, ổn định, hoặc lan tràn. |
| 13 | 124.6s | Chỉ cần một vài granuloma mất kiểm soát là đủ dẫn tới lao hoạt động. |
| 14 | 133.6s | Granuloma kín chứa ít vi khuẩn. |
| 14 | 137.3s | Còn hang lao thông với phế quản, đầy vi khuẩn và gây lây. |
| 15 | 143.3s | Vi khuẩn có thể lan theo đường máu, gây lao kê và lao màng não. |
| 15 | 147.4s | Trên mô hình khỉ, u mới và viêm tăng ở tuần ba đến sáu báo trước lao hoạt động. |
| 15 | 152.5s | Suy giảm miễn dịch, như nhiễm HIV hay dùng thuốc ức chế TNF, làm tăng nguy cơ tái hoạt. |
| 15 | 158.4s | Nhưng không phải u nào cũng tái hoạt. |
| 16 | 162.9s | Lõi granuloma thiếu oxy. |
| 16 | 165.7s | Vi khuẩn chuyển sang trạng thái tồn lưu không nhân lên, |
| 16 | 169.1s | và dung nạp thuốc. |
| 16 | 170.3s | Vì vậy, phác đồ chuẩn kéo dài sáu tháng, gồm isoniazid, rifampicin, pyrazinamide và ethambutol. |
| 17 | 179.5s | Mỗi thuốc thấm vào granuloma khác nhau. Rifampicin thấm tốt, còn moxifloxacin thấm kém vào chất bã đậu. |

```python
# pip install zerotts "tokenizers<1"
from zerotts import ZeroTTS
tts = ZeroTTS.from_pretrained("zeroweight-ai/ZeroTTS")
audio = tts.synthesize(line, voice="kimoanh")
```

Render: copy `scene/` vào repo explainer-video (projects/granuloma), hoặc chạy `render.ps1` (seek2mp4) trong gói render.
