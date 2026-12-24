# Đồ thị kiến thức

Thư mục này chứa dữ liệu đồ thị kiến thức của khóa học, mỗi giai đoạn một tệp
JSON (hiện có `phase-03.json` và `phase-05.json`). Tệp `scripts/build_graph.py`
đọc toàn bộ tệp trong thư mục, kiểm tra tính hợp lệ rồi sinh ra
`site/assets/graph-data.js` để trang web đọc trực tiếp, không cần máy chủ.

## Đặt vấn đề

Bài đọc của khóa học viết theo lối văn xuôi, phù hợp để học nhưng khó dùng lại
cho những việc cần cấu trúc: tra cứu chéo, kiểm tra tính nhất quán, hoặc phát
triển công cụ sau này. Đồ thị kiến thức tách những ý cốt lõi trong bài đọc thành
các **nút** (khái niệm) và các **quan hệ** giữa chúng, mỗi quan hệ đều ghi rõ
xuất xứ.

## Nguồn gốc dữ liệu: điều quan trọng nhất

Hai đồ thị được dựng theo hai cách khác nhau:

- **Phase 03** (`taken_from: "bai-bao"`): quan hệ được trích thẳng từ bài báo,
  bài đọc chỉ làm khung khái niệm. Mỗi quan hệ có thêm trường `evidence` cho biết
  bằng chứng đến từ người, động vật, ống nghiệm hay là nhận định trong bài tổng
  quan. Chi tiết ở `bien-ban-phase-03.md`. Bài 03-06 và 03-10 chưa được đưa vào.
- **Phase 05** (`taken_from: "bai-doc"`): cách làm được mô tả ngay dưới đây.

Quan hệ trong `phase-05.json` được trích từ **bài đọc của khóa học**, sau đó
được đối chiếu với toàn văn bài báo gốc. Mỗi quan hệ mang bốn trường về xuất xứ:

| Trường | Ý nghĩa |
| --- | --- |
| `taken_from` | Nguồn trực tiếp của ý: `"bai-doc"` hoặc `"bai-bao"`. |
| `cites` | Danh sách khóa tài liệu mà **bài đọc** dẫn cho ý đó, tra trong khối `refs`. |
| `checked_against_source` | `true` khi câu ghi chú đã được đối chiếu với toàn văn bài báo. |
| `checked_by` | Người (hoặc công cụ) đã đối chiếu và ngày đối chiếu. |

Ngày 24/12/2026 toàn bộ đồ thị phase 05 đã được đối chiếu với bài báo gốc: lấy toàn văn 60
trong 70 bài (PubMed Central, Europe PMC và các bản PDF đã tải trong dự án), đọc
từng lượt trích dẫn rồi phân loại thành xác nhận, đúng ý chính nhưng lệch chi
tiết, không tìm thấy, hoặc mâu thuẫn. Kết quả: **186 trong 198 quan hệ mang cờ
`checked_against_source = true`** kèm một câu trích nguyên văn từ bài báo; 12
quan hệ còn lại giữ cờ `false` và có ghi chú cho người duyệt.

Quan hệ đã đối chiếu mang thêm khối `check`:

```jsonc
"check": { "ref": "liu2024", "quote": "...", "kind": "fulltext" }
```

Quan hệ chưa đối chiếu được mang khối `check` dạng khác:

```jsonc
"check": { "review_note": "Không bài nào trong kho nhắc tới gyrB N538D..." }
```

Người duyệt khi tự mở toàn văn và xác nhận một quan hệ thì sửa
`checked_against_source`, `checked_by` và khối `check` trong tệp JSON, rồi chạy
lại `scripts/build_graph.py`.

## Mã định danh

Mục tiêu là mỗi nút gắn với một mã định danh chuẩn, để sau này ghép được với dữ
liệu bên ngoài:

- Gen và protein của *Mycobacterium tuberculosis*: mã vùng gen (locus tag, ví dụ
  `Rv0667`) và mã UniProt, lấy từ UniProt cho chủng H37Rv (mã loài 83332).
- Thuốc: mã ChEMBL và mã ATC.
- Gen của người bệnh: mã HGNC và mã NCBI Gene.

Ngoại lệ đã biết: gen `rrl` mã hóa RNA nên không có bản ghi UniProt; mã vùng gen
`MTB000020` của gen này vẫn cần người duyệt kiểm tra lại.

## Cấu trúc tệp JSON

```jsonc
{
  "id": "phase-05",
  "phase": "05",
  "title":       { "en": "...", "vi": "..." },
  "intro":       { "en": "...", "vi": "..." },
  "identifiers": { "en": "...", "vi": "..." },
  "node_types":  { "drug": { "en": "Drug", "vi": "Thuốc" }, ... },
  "rel_types":   { "targets": { "en": "targets", "vi": "tác động lên đích" }, ... },
  "nodes": [ ... ],
  "edges": [ ... ],
  "refs":  { "dartois2022": { "authors": "...", "title": "...", "journal": "...",
                              "year": 2022, "pmid": "...", "doi": "..." } }
}
```

Một nút:

```jsonc
{
  "id": "gene:rpoB",                 // dạng "loại:tên", duy nhất trong tệp
  "type": "gene",                    // phải có trong node_types
  "label":   { "en": "...", "vi": "..." },
  "short":   "rpoB",                 // nhãn ngắn vẽ trên sơ đồ
  "ids":     { "locus": "Rv0667", "uniprot": "P9WGY9" },
  "aliases": ["RNA polymerase beta"],
  "lessons": ["05-03"],              // mã bài đọc, trang web tạo liên kết tới
  "note":    { "en": "...", "vi": "..." }
}
```

Một quan hệ:

```jsonc
{
  "id": "e001",
  "source": "drug:inh",              // phải là id của một nút
  "rel": "targets",                  // phải có trong rel_types
  "target": "gene:inhA",
  "lessons": ["05-01", "05-02"],
  "taken_from": "bai-doc",
  "cites": ["roshdi2025"],           // phải là khóa có trong refs
  "checked_against_source": false,
  "checked_by": "",
  "note": { "en": "...", "vi": "..." }
}
```

Đồ thị phase 05 dùng chín loại nút: `drug`, `gene`, `mutation`, `mechanism`, `concept`,
`method`, `lineage`, `phenotype`, `hostgene`. Phase 03 thêm bảy loại: `cell`,
`mediator`, `bacterial`, `structure`, `risk`, `vaccine`, `model`. Loại nút mới cần
được thêm màu trong biến `COLOR` của `site/assets/graph.js`. Các loại quan hệ được liệt
kê đầy đủ trong khối `rel_types` của tệp JSON.

## Thêm một giai đoạn mới

1. Tạo `knowledge-graph/phase-06.json` theo đúng cấu trúc trên. Giữ nguyên quy
   ước đặt mã nút (`loại:tên`) để sau này nối các giai đoạn với nhau được.
2. Chạy `python3 scripts/build_graph.py` từ thư mục gốc của kho mã.
3. Lệnh này kiểm tra: mã nút trùng nhau, loại nút hoặc loại quan hệ chưa khai
   báo, quan hệ trỏ tới nút không tồn tại, khóa tài liệu không có trong `refs`.
   Nếu có lỗi, lệnh dừng và báo rõ dòng sai.
4. Lệnh tính sẵn vị trí của từng nút (thuật toán Fruchterman-Reingold, chỉ dùng
   thư viện chuẩn của Python) và ghi vào hai trường `x`, `y` theo thang 0 đến 1.
   Nhờ vậy trình duyệt không phải chạy mô phỏng lực khi mở trang.
5. Lệnh ghi lại `site/assets/graph-data.js`. Trang web tự thêm mục chọn giai
   đoạn khi có từ hai đồ thị trở lên.

## Những điểm cần ghi nhớ

- Đồ thị không thay thế bài đọc.
- Ở phase 05, 186 trong 198 quan hệ đã được đối chiếu với toàn văn; 12 quan hệ còn lại cần người duyệt kiểm tra.
- Việc đối chiếu do mô hình thực hiện, câu trích đã được kiểm tra là khớp nguyên văn với tệp nguồn, nhưng vẫn nên được người duyệt xem lại.
- Không đưa bản toàn văn của bài báo có bản quyền vào kho mã này.
