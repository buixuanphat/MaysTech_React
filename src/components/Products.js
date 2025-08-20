import { useEffect, useState } from "react";
import Apis, { endpoint } from "../configs/Apis";
import { Table, Image, Container, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const Products = () => {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  const loadProducts = async () => {
    try {
      let response = await Apis.get(endpoint.getProductList);
      setProducts(response.data.data);
    } catch (err) {
      console.error("Lỗi khi load sản phẩm: ", err);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  return (
    <Container>
      <div className="d-flex justify-content-between align-items-center mb-4 w-100">
        <h2 className="mb-0">Danh sách sản phẩm</h2>
        <Button onClick={() => navigate("/add-product")}>Thêm sản phẩm</Button>
      </div>



      <Table striped bordered hover responsive>
        <thead>
          <tr>
            <th>ID</th>
            <th>Hình ảnh</th>
            <th>Tên</th>
            <th>Giá</th>
            <th>Tồn kho</th>
            <th>Trạng thái</th>
            <th>Hành động</th>
          </tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <tr key={p.id}>
              <td>{p.id}</td>
              <td>
                <Image
                  src={p.imageUrl}
                  alt={p.name}
                  style={{ width: "100px", height: "auto" }}
                />
              </td>
              <td>{p.name}</td>
              <td style={{ color: p.salePrice !== -1 ? 'red' : 'inherit' }}>
                {p.salePrice !== -1 ? p.salePrice.toLocaleString() : p.price.toLocaleString()} đ
              </td>

              <td>{p.stock}</td>
              <td>{p.active ? "Đang bán" : "Ngừng kinh doanh"}</td>
              <td>
                <Button
                  variant="warning"
                  size="sm"
                  className="me-2"
                  onClick={() => navigate(`/update-product/${p.id}`)}
                >
                  Cập nhật
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </Container>
  );
};

export default Products;
