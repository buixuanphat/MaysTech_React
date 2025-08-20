import { useEffect, useState } from "react";
import Apis, { endpoint } from "../configs/Apis";
import { Table, Image, Container, Button, Form } from "react-bootstrap";

const ProductHighLight = () => {
  const [products, setProducts] = useState([]);
  const [highlight, setHighLight] = useState([]);
  const [image, setImage] = useState(null);


  const loadProducts = async () => {
    try {
      let response = await Apis.get(endpoint.getProductList);
      setProducts(response.data.data);
    } catch (err) {
      console.error("Lỗi khi load sản phẩm: ", err);
    }
  };

  const loadHighLight = async () => {
    try {
      let res = await Apis.get(endpoint.getProductHighLight);
      setHighLight(res.data.data);
    } catch (err) {
      console.error("Lỗi khi load highlight: ", err);
    }
  };

  const addHighLight = async (productId) => {
    try {
      if (!image) {
        alert("Vui lòng upload ảnh highlight trước khi thêm!");
        return;
      }

      await Apis.post(endpoint.addProductHighLight, {
        productId,
        image
      });

      alert("Thêm highlight thành công!");
      loadHighLight();
    } catch (err) {
      console.error("Lỗi khi thêm highlight: ", err);
    }
  };


  const deleteHighLight = async (id) => {
    try {
      await Apis.delete(endpoint.deleteProductHighLight(id));
      alert("Xóa highlight thành công!");
      loadHighLight();
    } catch (err) {
      console.error("Lỗi khi xóa highlight: ", err);
    }
  };

  const uploadImage = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", "avatar");

    try {
      const res = await fetch(
        "https://api.cloudinary.com/v1_1/dnbno2tkc/image/upload",
        {
          method: "POST",
          body: formData,
        }
      );

      const data = await res.json();
      console.log("Ảnh upload thành công:", data.secure_url);
      setImage(data.secure_url);
    } catch (err) {
      console.error("Upload Cloudinary lỗi:", err);
    }
  };

  useEffect(() => {
    loadProducts();
    loadHighLight();
  }, []);

  return (
    <Container>
      <div className="mb-4">
        <h5>Upload ảnh highlight</h5>
        <Form.Control type="file" onChange={uploadImage} />
        {image && (
          <div className="mt-3">
            <Image src={image} style={{ width: "150px", height: "auto" }} />
          </div>
        )}
      </div>

      <div className="d-flex justify-content-between align-items-center mt-5 mb-4 w-100">
        <h2 className="mb-0">Danh sách Highlight</h2>
      </div>
      <Table striped bordered hover responsive>
        <thead>
          <tr>
            <th>ID</th>
            <th>Hình ảnh</th>
            <th>Sản phẩm</th>
            <th>Thao tác</th>
          </tr>
        </thead>
        <tbody>
          {highlight.map((h) => {
            const product = products.find((p) => p.id === h.productId);
            return (
              <tr key={h.id}>
                <td>{h.id}</td>
                <td>
                  <Image
                    src={h.image}
                    alt={product?.name}
                    style={{ width: "100px", height: "auto" }}
                  />
                </td>
                <td>{product ? product.name : `ID ${h.productId}`}</td>
                <td>
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() => deleteHighLight(h.id)}
                  >
                    Xóa
                  </Button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </Table>

      <div className="d-flex justify-content-between align-items-center mb-4 w-100">
        <h2 className="mb-0">Danh sách sản phẩm</h2>
      </div>
      <Table striped bordered hover responsive>
        <thead>
          <tr>
            <th>ID</th>
            <th>Hình ảnh</th>
            <th>Tên</th>
            <th>Giá</th>
            <th>Thao tác</th>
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
              <td style={{ color: p.salePrice !== -1 ? "red" : "inherit" }}>
                {p.salePrice !== -1
                  ? p.salePrice.toLocaleString()
                  : p.price.toLocaleString()}{" "}
                đ
              </td>
              <td>
                <Button size="sm" onClick={() => addHighLight(p.id)}>
                  Thêm vào Highlight
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </Container>
  );
};

export default ProductHighLight;
