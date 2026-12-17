/**
 * Danh sách các khóa học tại trung tâm đào tạo tin học.
 * Mỗi khóa học gồm: id, courseName, duration, tuition, description, status.
 */
const courses = [
  {
    id: 1,
    courseName: "Lập trình ReactJS từ cơ bản đến nâng cao",
    duration: 48,
    tuition: 4500000,
    description:
      "Xây dựng giao diện web hiện đại với ReactJS, Hooks, React Router và quản lý trạng thái ứng dụng.",
    status: true,
  },
  {
    id: 2,
    courseName: "Xây dựng Backend với Node.js & Express",
    duration: 40,
    tuition: 4200000,
    description:
      "Phát triển RESTful API bằng Node.js và Express, xử lý routing, middleware và triển khai lên Internet.",
    status: true,
  },
  {
    id: 3,
    courseName: "JavaScript nâng cao",
    duration: 36,
    tuition: 3500000,
    description:
      "Nắm vững ES6+, bất đồng bộ (Promise, async/await), closure và kỹ thuật lập trình hướng đối tượng.",
    status: true,
  },
  {
    id: 4,
    courseName: "Phát triển ứng dụng Mobile với React Native",
    duration: 50,
    tuition: 5200000,
    description:
      "Tạo ứng dụng di động đa nền tảng Android và iOS sử dụng React Native và hệ sinh thái Expo.",
    status: false,
  },
  {
    id: 5,
    courseName: "Python cho Phân tích dữ liệu",
    duration: 42,
    tuition: 4800000,
    description:
      "Làm việc với dữ liệu bằng Python, Pandas, NumPy và trực quan hóa dữ liệu thực tế.",
    status: true,
  },
  {
    id: 6,
    courseName: "Cơ sở dữ liệu SQL & MongoDB",
    duration: 32,
    tuition: 3200000,
    description:
      "Thiết kế cơ sở dữ liệu quan hệ với SQL và NoSQL với MongoDB, tối ưu hóa truy vấn dữ liệu.",
    status: false,
  },
];

module.exports = courses;
