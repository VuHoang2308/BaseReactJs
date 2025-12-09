import { Button, Card, Tag } from "antd";
import "../styles/HomePage.css";

interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  tag?: string;
}

const newProducts: Product[] = [
  { id: 1, name: "Áo Thun Basic Unisex", price: 199000, image: "https://via.placeholder.com/300x400?text=T-Shirt", tag: "New" },
  { id: 2, name: "Quần Jean Slim Fit", price: 349000, image: "https://via.placeholder.com/300x400?text=Jeans" },
  { id: 3, name: "Áo Khoác Hoodie", price: 299000, image: "https://via.placeholder.com/300x400?text=Hoodie" },
  { id: 4, name: "Váy Dài Nữ", price: 399000, image: "https://via.placeholder.com/300x400?text=Dress" },
];

export default function HomePageFashionFull() {
  return (
    <div className="homepage-fashion-full">

      {/* Banner */}
      <section
        className="banner"
        style={{ backgroundImage: "url('https://via.placeholder.com/1600x800?text=Fashion+Banner')" }}
      >
        <div className="banner-overlay">
          <h1 className="banner-title">Fashion Street</h1>
          <p className="banner-subtitle">Xu hướng thời trang mới nhất 2025</p>
          <Button type="default" size="large" className="banner-button">Mua ngay</Button>
        </div>
      </section>

      {/* Collections */}
      <section className="collections-section">
        <div className="collections-container">
          <h2 className="collections-title">Bộ sưu tập</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {["Nam", "Nữ", "Trẻ em"].map((c, idx) => (
              <div key={idx} className="collection-card">
                <img src={`https://via.placeholder.com/600x800?text=${c}+Collection`} alt={c} />
                <div className="collection-button">
                  <Button type="primary">{c}</Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="new-arrivals">
        <div className="new-arrivals-container">
          <h2 className="new-arrivals-title">Sản phẩm mới</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {newProducts.map((p) => (
              <Card key={p.id} hoverable cover={<img src={p.image} alt={p.name} />} className="product-card">
                <div className="flex justify-between items-center">
                  <h3 className="product-name">{p.name}</h3>
                  {p.tag && <Tag color="red">{p.tag}</Tag>}
                </div>
                <p className="product-price">{p.price.toLocaleString()} đ</p>
                <Button type="primary" className="product-button">Thêm vào giỏ</Button>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        © {new Date().getFullYear()} Fashion Street – All rights reserved.
      </footer>

    </div>
  );
}
