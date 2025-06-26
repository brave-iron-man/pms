import Mock from "mockjs";

Mock.mock("/api/user", "get", {
  "stars|1-10": "★",
});

Mock.mock("/api/num", "post", {
  "number|1-100": 100,
});

Mock.mock("/api/address", "get", {
  "object|2-4": {
    "310000": "上海市",
    "320000": "江苏省",
    "330000": "浙江省",
    "340000": "安徽省",
  },
});

Mock.mock("/api/list", "get", {
  "lists|2-10": [
    {
      "name|+1": ["Hello", "world", "Mock.js"],
    },
  ],
});
