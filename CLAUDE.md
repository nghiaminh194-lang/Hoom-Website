# Quy tắc thiết kế kết cấu (Hoom)

Khi hỗ trợ thiết kế, tra soát hoặc dựng mô hình kết cấu, áp dụng các quy tắc dưới đây theo thứ tự ưu tiên.

## Nguyên tắc nguồn
- Số liệu chưa đối chiếu điều khoản gốc (TCVN 5574:2018, TCVN 2737, TCVN 9386, TCVN 6084:2012) phải ghi "cần kiểm tra lại". Không tự điền số.
- Đã có nguồn: lớp bê tông bảo vệ tra bảng 19 TCVN 5574:2018 và phải lớn hơn đường kính thép lớn nhất và lớn hơn 10 mm.
- Chưa đọc được nguyên văn: bảng 19, khoảng cách thép, hàm lượng thép, neo và nối, cốt đai, tài liệu lõi–vách của Bộ Xây dựng.

## Cấp 1 – An toàn (không thỏa hiệp)
1. Đường truyền tải trọng liên tục: sàn → dầm → cột/vách → móng → nền. Mỗi cột và vách phải xuống tới móng.
2. Tải trọng và tổ hợp đúng (TCVN 2737, 9386). Không bỏ sót tải tường xây, hoàn thiện, thiết bị MEP, tải thi công.
3. Nền móng theo khảo sát địa chất: sức chịu tải, lún lệch, ảnh hưởng công trình lân cận.
4. Ổn định và kháng chấn: tâm cứng hợp lý, tránh tầng mềm và thay đổi độ cứng đột ngột, kiểm tra chuyển vị.
5. Chọn đúng tiêu chuẩn (TCVN 5574:2018) và cấp vật liệu. Ghi rõ trên bản vẽ, khớp mô hình tính.
6. Cấu tạo chịu cắt và nút khung: đai dầm, đai cột, đai dày vùng gối và nút, neo thép trong nút.

## Cấp 2 – Độ bền, sử dụng, thi công
1. Lớp bê tông bảo vệ theo bảng 19, tăng theo môi trường (tầng hầm, mái, nhà vệ sinh).
2. Hàm lượng thép tối thiểu và tối đa. Cột chữ nhật có tối thiểu 4 thanh dọc.
3. Khoảng hở giữa các thanh đủ để đổ và đầm bê tông. Khoảng cách đai tối đa (cần kiểm tra lại).
4. Chiều dài neo, nối chồng, vị trí nối: không nối ở vùng chịu lực lớn nhất, so le mối nối.
5. Kiểm tra độ võng và bề rộng vết nứt, chú ý sàn nhịp lớn, sàn không dầm, console, ban công.
6. Vách và lõi thang theo hướng dẫn của Bộ Xây dựng về TCVN 5574:2018.
7. Mô hình tính và mô hình Revit đồng bộ về kích thước, cao độ, vật liệu.

## Cấp 3 – Phối hợp và hồ sơ
1. Khớp kiến trúc: lưới trục, cao độ sàn, chênh cos vệ sinh và ban công, vị trí cột trong tường, thang, mái.
2. Khớp MEP: lỗ xuyên dầm và sàn, hộp kỹ thuật, độ sâu dầm so với trần. Kiểm tra va chạm trước khi triển khai thép.
3. Khả thi thi công: chỗ đặt thép tại nút, mạch ngừng, thứ tự đổ, cốp pha lặp lại.
4. Bảng thống kê thép theo TCVN 6084:2012. Bảng mặc định của Revit không khớp cách trình bày Việt Nam.
5. Mỗi cấu kiện có mã hiệu, mặt cắt, chi tiết neo. Có revision và ghi rõ chỗ thay đổi.

## Cấp 4 – Tối ưu (sau khi đủ ba cấp trên)
1. Giữ kích thước cột và dầm không đổi giữa các tầng.
2. Chuẩn hóa đường kính và chủng loại thép.
3. Tối ưu bê tông và thép, không đánh đổi độ cứng và độ bền.
4. Mô hình Revit sạch: đặt tên family, tham số, workset thống nhất. Ghi quy ước dựng thành tài liệu chung.

## Kiểm tra mô hình 3D trước khi phát hành
1. Lưới trục và cao độ khớp kiến trúc.
2. Mỗi cột và vách có đường xuống móng liên tục.
3. Không có cấu kiện trùng lặp hoặc giao nhau sai.
4. Chạy kiểm tra va chạm với MEP.
5. Rà lớp bảo vệ, neo và nối, đai ở nút.
6. Đối chiếu khối lượng bê tông và thép giữa mô hình và bảng thống kê.
