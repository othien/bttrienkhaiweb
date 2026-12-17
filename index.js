const express = require("express");
const cors = require("cors");
const centerInfo = require("./data/center");
const courses = require("./data/courses");

const app = express();

app.use(cors());
app.use(express.json());

/**
 * Trang chủ cung cấp thông tin tổng quan các endpoint hiện có.
 */
app.get("/", (req, res) => {
  res.status(200).json({
    message: "Chào mừng đến với API Trung tâm Đào tạo Tin học TechEdu",
    endpoints: [
      { method: "GET", path: "/health", description: "Kiểm tra trạng thái Server" },
      { method: "GET", path: "/api/center", description: "Lấy thông tin trung tâm" },
      {
        method: "GET",
        path: "/api/courses",
        description: "Danh sách khóa học (hỗ trợ lọc ?status=true hoặc ?status=false)",
      },
      {
        method: "GET",
        path: "/api/courses/search?name=React",
        description: "Tìm kiếm khóa học theo tên (không phân biệt hoa thường)",
      },
      { method: "GET", path: "/api/courses/:id", description: "Xem chi tiết khóa học theo mã id" },
    ],
  });
});

/**
 * Chức năng 1: Kiểm tra trạng thái hoạt động của Server.
 */
app.get("/health", (req, res) => {
  res.status(200).json({
    status: "OK",
    message: "Server đang hoạt động bình thường",
    timestamp: new Date().toISOString(),
  });
});

/**
 * Chức năng 2: Lấy thông tin trung tâm.
 */
app.get("/api/center", (req, res) => {
  res.status(200).json(centerInfo);
});

/**
 * Chức năng 3: Hiển thị danh sách khóa học (hỗ trợ lọc theo trạng thái mở lớp).
 */
app.get("/api/courses", (req, res) => {
  const rawStatus = req.query.status;
  const rawOpen = req.query.open;

  let result = courses;

  if (rawStatus !== undefined || rawOpen !== undefined) {
    const filterValue = (rawStatus !== undefined ? rawStatus : rawOpen)
      .toString()
      .trim()
      .toLowerCase();

    if (filterValue === "true" || filterValue === "open") {
      result = courses.filter((course) => course.status === true);
    } else if (filterValue === "false" || filterValue === "closed") {
      result = courses.filter((course) => course.status === false);
    } else {
      return res.status(400).json({
        message: "Tham số lọc status không hợp lệ. Sử dụng true hoặc false.",
      });
    }
  }

  return res.status(200).json({
    total: result.length,
    courses: result,
  });
});

/**
 * Chức năng 5: Tìm kiếm khóa học theo tên (không phân biệt chữ hoa/thường).
 * Lưu ý: phải khai báo trước route /api/courses/:id để không bị hiểu nhầm "search" là :id.
 */
app.get("/api/courses/search", (req, res) => {
  const keyword = typeof req.query.name === "string" ? req.query.name.trim() : "";

  if (!keyword) {
    return res.status(400).json({
      message:
        "Vui lòng cung cấp tham số name để tìm kiếm khóa học (ví dụ: /api/courses/search?name=React)",
    });
  }

  const normalizedKeyword = keyword.toLowerCase();
  const matched = courses.filter((course) =>
    course.courseName.toLowerCase().includes(normalizedKeyword)
  );

  if (matched.length === 0) {
    return res.status(404).json({
      message: `Không tìm thấy khóa học nào phù hợp với từ khóa "${keyword}"`,
      keyword,
      total: 0,
      courses: [],
    });
  }

  return res.status(200).json({
    keyword,
    total: matched.length,
    courses: matched,
  });
});

/**
 * Chức năng 4: Xem chi tiết khóa học theo mã id.
 */
app.get("/api/courses/:id", (req, res) => {
  const rawId = req.params.id.trim();

  if (!/^\d+$/.test(rawId)) {
    return res.status(400).json({
      message: "Mã khóa học (id) phải là một số hợp lệ",
    });
  }

  const courseId = Number(rawId);
  const course = courses.find((item) => item.id === courseId);

  if (!course) {
    return res.status(404).json({
      message: `Không tìm thấy khóa học với id = ${courseId}`,
    });
  }

  return res.status(200).json(course);
});

/**
 * Xử lý đường dẫn API không tồn tại.
 */
app.use((req, res) => {
  res.status(404).json({
    message: "Không tìm thấy đường dẫn API yêu cầu",
  });
});

const PORT = process.env.PORT || 3000;

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server đang chạy tại http://localhost:${PORT}`);
  });
}

module.exports = app;
