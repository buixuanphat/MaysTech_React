import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Apis, { endpoint } from "../configs/Apis";
import { Container, Form, Button, Row, Col, Spinner, Image } from "react-bootstrap";

const UpdateProduct = () => {
    const { prodId } = useParams();
    const [product, setProduct] = useState(null);
    const [categories, setCategories] = useState([]);
    const [brands, setBrands] = useState([]);
    const [images, setImages] = useState([]);
    const [imageUrl, setImageUrl] = useState(null);

    const loadProduct = async () => {
        try {
            const res = await Apis.get(endpoint.product(prodId));
            setProduct(res.data.data);
        } catch (err) {
            console.error("Lỗi khi load sản phẩm:", err);
        }
    };

    const loadCategories = async () => {
        try {
            const res = await Apis.get(endpoint.getCategoryList);
            setCategories(res.data.data);
        } catch (err) {
            console.error("Lỗi khi load danh mục:", err);
        }
    };

    const loadBrands = async () => {
        try {
            const res = await Apis.get(endpoint.getBrandList);
            setBrands(res.data.data);
        } catch (err) {
            console.error("Lỗi khi load thương hiệu:", err);
        }
    };

    const loadImages = async () => {
        try {
            const res = await Apis.get(endpoint.getProductImageList(prodId));
            setImages(res.data.data);
        } catch (err) {
            console.error("Lỗi khi load hình ảnh phụ:", err);
        }
    };

    const deleteProductImage = async (id) => {
        try {
            await Apis.delete(endpoint.deleteProductImage(id));
            await loadImages();
        } catch (err) {
            console.error("Lỗi khi xóa hình ảnh sản phẩm", err);
        }
    };

    const uploadImage = async (event) => {
        const file = event.target.files[0];
        if (!file) return;

        const formData = new FormData();
        formData.append("file", file);
        formData.append("upload_preset", "avatar");

        try {
            const res = await fetch("https://api.cloudinary.com/v1_1/dnbno2tkc/image/upload", {
                method: "POST",
                body: formData,
            });

            const data = await res.json();
            console.log("Ảnh upload thành công:", data.secure_url);
            setImageUrl(data.secure_url);
        } catch (err) {
            console.error("Upload Cloudinary lỗi:", err);
        }
    };

    const addImage = async (productId, image) => {
        try {
            await Apis.post(endpoint.postImage, {
                productId: productId,
                image: image
            });

            await loadImages();
        } catch (err) {
            console.error("Lỗi khi upload image:", err);
        }
    };

    const updateProductInfo = async () => {
        if (!product || images.length === 0) {
            alert("Thiếu dữ liệu để cập nhật sản phẩm!");
            return;
        }

        try {
            await Apis.patch(endpoint.product(prodId), {
                name: product.name,
                price: product.price,
                description: product.description,
                stock: product.stock,
                categoryId: product.categoryId,
                brandId: product.brandId,
                active: product.active
            });

            alert("Cập nhật sản phẩm thành công!");
        } catch (err) {
            console.error("Lỗi khi cập nhật product", err);
            alert("Cập nhật thất bại!");
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setProduct(prev => ({
            ...prev,
            [name]: name === "price" || name === "stock" ? Number(value) : value
        }));
    };

    const handleSelectChange = (e) => {
        const { name, value } = e.target;
        setProduct(prev => ({
            ...prev,
            [name]: Number(value)
        }));
    };

    const handleCheckChange = (e) => {
        setProduct(prev => ({
            ...prev,
            active: e.target.checked
        }));
    };

    useEffect(() => {
        if (imageUrl) {
            addImage(prodId, imageUrl);
        }
    }, [imageUrl]);

    useEffect(() => {
        loadProduct();
        loadCategories();
        loadBrands();
        loadImages();
    }, []);

    return product ? (
        <Container>
            <h2 className="mb-4">Cập nhật sản phẩm</h2>
            <Form>
                <Form.Group className="mb-3">
                    <Form.Label>Tên sản phẩm</Form.Label>
                    <Form.Control name="name" value={product.name} onChange={handleChange} />
                </Form.Group>

                <Row>
                    <Col md={6}>
                        <Form.Group className="mb-3">
                            <Form.Label>Giá</Form.Label>
                            <Form.Control type="number" name="price" value={product.price} onChange={handleChange} />
                        </Form.Group>
                    </Col>
                    <Col md={6}>
                        <Form.Group className="mb-3">
                            <Form.Label>Tồn kho</Form.Label>
                            <Form.Control type="number" name="stock" value={product.stock} onChange={handleChange} />
                        </Form.Group>
                    </Col>
                </Row>

                <Form.Group className="mb-3">
                    <Form.Label>Mô tả</Form.Label>
                    <Form.Control as="textarea" rows={3} name="description" value={product.description} onChange={handleChange} />
                </Form.Group>

                <Row>
                    <Col md={6}>
                        <Form.Group className="mb-3">
                            <Form.Label>Danh mục</Form.Label>
                            <Form.Select name="categoryId" value={product.categoryId} onChange={handleSelectChange}>
                                <option value="">-- Chọn danh mục --</option>
                                {categories.map(c => (
                                    <option key={c.id} value={c.id}>{c.name}</option>
                                ))}
                            </Form.Select>
                        </Form.Group>
                    </Col>
                    <Col md={6}>
                        <Form.Group className="mb-3">
                            <Form.Label>Thương hiệu</Form.Label>
                            <Form.Select name="brandId" value={product.brandId} onChange={handleSelectChange}>
                                <option value="">-- Chọn thương hiệu --</option>
                                {brands.map(b => (
                                    <option key={b.id} value={b.id}>{b.name}</option>
                                ))}
                            </Form.Select>
                        </Form.Group>
                    </Col>
                </Row>

                <Form.Group className="mb-3">
                    <Form.Check
                        type="checkbox"
                        label="Đang kinh doanh"
                        checked={product.active}
                        onChange={handleCheckChange}
                    />
                </Form.Group>

                <hr />

                <h5>Hình ảnh</h5>
                <Row className="mb-3">
                    {images.map((img, index) => (
                        <Col key={index} xs={6} md={3} className="mb-2">
                            <Image src={img.image} fluid rounded style={{ height: "200px", objectFit: "cover" }} />
                            {images.length > 1 && (
                                <Button className="mt-2 w-100" variant="danger" onClick={() => deleteProductImage(img.id)}>
                                    Xóa
                                </Button>
                            )}
                        </Col>
                    ))}
                </Row>

                <Form.Group className="mb-3">
                    <Form.Label>Thêm ảnh</Form.Label>
                    <Form.Control type="file" accept="image/*" onChange={uploadImage} />
                </Form.Group>

                <Button variant="primary" onClick={updateProductInfo}>
                    Lưu cập nhật
                </Button>
            </Form>
        </Container>
    ) : (
        <Spinner animation="border" />
    );
};

export default UpdateProduct;
