import { useState, useEffect } from "react";
import Apis, { endpoint } from "../configs/Apis";
import { Container, Form, Button, Row, Col, Image } from "react-bootstrap";

const CreateProduct = () => {
    const [product, setProduct] = useState({
        name: "",
        price: 0,
        description: "",
        stock: 0,
        categoryId: "",
        brandId: "",
        active: true
    });

    const [categories, setCategories] = useState([]);
    const [brands, setBrands] = useState([]);
    const [images, setImages] = useState([]);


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

    const addImage = async (productId, image) => {
        try {
            let res = await Apis.post(endpoint.postImage, {
                productId: productId,
                image: image
            });

        } catch (err) {
            console.error("Lỗi khi upload image:", err);
        }
    };


    const deleteImage = async (index) => {
        images.splice(index, 1);
        setImages(prev => prev.filter((_, i) => i !== index));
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
            setImages(prev => [...prev, data.secure_url]);

        } catch (err) {
            console.error("Lỗi upload ảnh:", err);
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

    const createProduct = async () => {
        if (!product.name || !product.price || !product.description || !product.stock || !product.categoryId || !product.brandId) {
            alert("Vui lòng nhập đầy đủ thông tin sản phẩm!");
            return;
        }
        if (images.length === 0) {
            alert("Vui lòng thêm ít nhất 1 ảnh sản phẩm!");
            return;
        }

        try {
            let response = await Apis.post(endpoint.createProduct, product);
            for (const value of images) {
                await addImage(response.data.data.id, value);
                await console.log(response.data.data.id);
                await console.log(value)
                
            }

            alert("Tạo sản phẩm thành công!");
            setProduct({
                name: "",
                price: 0,
                description: "",
                stock: 0,
                categoryId: "",
                brandId: "",
                active: true
            });
            setImages([]);
        } catch (err) {
            console.error("Lỗi khi tạo sản phẩm:", err);
            alert("Tạo sản phẩm thất bại!");
        }
    };

    useEffect(() => {
        loadCategories();
        loadBrands();
    }, []);

    return (
        <Container>
            <h2 className="mb-4">Thêm sản phẩm mới</h2>
            <Form>
                <Form.Group className="mb-3">
                    <Form.Label>Tên sản phẩm</Form.Label>
                    <Form.Control
                        name="name"
                        value={product.name}
                        onChange={handleChange}
                        required
                    />
                </Form.Group>

                <Row>
                    <Col md={6}>
                        <Form.Group className="mb-3">
                            <Form.Label>Giá</Form.Label>
                            <Form.Control
                                type="number"
                                name="price"
                                value={product.price}
                                onChange={handleChange}
                                required
                                min="0"
                            />
                        </Form.Group>
                    </Col>
                    <Col md={6}>
                        <Form.Group className="mb-3">
                            <Form.Label>Tồn kho</Form.Label>
                            <Form.Control
                                type="number"
                                name="stock"
                                value={product.stock}
                                onChange={handleChange}
                                required
                                min="0"
                            />
                        </Form.Group>
                    </Col>
                </Row>

                <Form.Group className="mb-3">
                    <Form.Label>Mô tả</Form.Label>
                    <Form.Control
                        as="textarea"
                        rows={3}
                        name="description"
                        value={product.description}
                        onChange={handleChange}
                        required
                    />
                </Form.Group>

                <Row>
                    <Col md={6}>
                        <Form.Group className="mb-3">
                            <Form.Label>Danh mục</Form.Label>
                            <Form.Select
                                name="categoryId"
                                value={product.categoryId}
                                onChange={handleSelectChange}
                                required
                            >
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
                            <Form.Select
                                name="brandId"
                                value={product.brandId}
                                onChange={handleSelectChange}
                                required
                            >
                                <option value="">-- Chọn thương hiệu --</option>
                                {brands.map(b => (
                                    <option key={b.id} value={b.id}>{b.name}</option>
                                ))}
                            </Form.Select>
                        </Form.Group>
                    </Col>
                </Row>

                <hr />
                <h5>Hình ảnh</h5>
                <Row className="mb-3">
                    {images.map((img, index) => (
                        <Col key={index} xs={6} md={3} className="mb-2">
                            <Image src={img} fluid rounded style={{ height: "200px", objectFit: "cover" }} />
                            <Button
                                className="mt-2 w-100"
                                variant="danger"
                                onClick={() => deleteImage(index)}
                            >
                                Xóa
                            </Button>
                        </Col>
                    ))}
                </Row>

                <Form.Group className="mb-3">
                    <Form.Label>Thêm ảnh</Form.Label>
                    <Form.Control
                        type="file"
                        accept="image/*"
                        onChange={uploadImage}
                    />
                </Form.Group>

                <Button variant="primary" onClick={createProduct}>
                    Lưu sản phẩm
                </Button>
            </Form>
        </Container>
    );
};

export default CreateProduct;
