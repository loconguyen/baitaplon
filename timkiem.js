function searchProducts() {
  const keyword = document.getElementById("searchInput").value.trim();
  if (keyword) {
    window.location.href = `ketqua.html?keyword=${encodeURIComponent(keyword)}`;
  } else {
    alert("Vui lòng nhập từ khóa!");
  }
}
// Dữ liệu sản phẩm mẫu
const products = [
  { name: "Rau dền 500g", image: "./assets/images/raudien.png", price: "18.500đ", unit: "kg" },
  { name: "Cà chua 1kg", image: "./assets/images/cachua.png", price: "20.000đ", unit: "kg" },
  { name: "Bánh quy bơ", image: "./assets/images/banhquy.png", price: "35.000đ", unit: "gói" },
  { name: "Nước cam ép", image: "./assets/images/nuoccam.png", price: "25.000đ", unit: "chai" },
  { name: "Rau muống 1kg", image: "./assets/images/mong.png", price: "17.000đ", unit: "kg" }
];

// Lấy từ khóa từ URL (?keyword=...)
function getKeywordFromURL() {
  const params = new URLSearchParams(window.location.search);
  return params.get("keyword")?.toLowerCase() || "";
}

// Hiển thị kết quả
function showSearchResults() {
  const keyword = getKeywordFromURL();
  const container = document.getElementById("searchResults");

  if (!keyword) {
    container.innerHTML = `<p style="padding-top:150px; font-size:18px;">Vui lòng nhập từ khóa tìm kiếm.</p>`;
    return;
  }

  const matched = products.filter(p => p.name.toLowerCase().includes(keyword));

  if (matched.length === 0) {
    container.innerHTML = `<p style="padding-top:150px; font-size:18px;">Không tìm thấy sản phẩm nào cho từ khóa "<b>${keyword}</b>".</p>`;
  } else {
    container.innerHTML = matched.map(p => `
      <div class="col-2">
        <div class="item">
          <img src="${p.image}" alt="${p.name}">
          <p>${p.name}</p>
          <h4>${p.price} <span>đơn vị tính ${p.unit}</span></h4>
          <button class="btn-2"><p>Thêm</p></button>
        </div>
      </div>
    `).join("");
  }
}

// Tự động chạy khi load trang
window.onload = showSearchResults;

// Xử lý thanh tìm kiếm trên đầu
function searchProducts() {
  const keyword = document.getElementById("searchInput").value.trim();
  if (keyword) {
    window.location.href = `ketqua.html?keyword=${encodeURIComponent(keyword)}`;
  } else {
    alert("Vui lòng nhập từ khóa!");
  }
}
