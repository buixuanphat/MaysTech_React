import { useEffect, useState } from "react";
import Apis, { endpoint } from "../configs/Apis";
import { Button, Container, Table, Image, Form } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const CreateSale = () => {
    const [sale, setSale] = useState({
        percent: 0
    });

    const navigate = useNavigate();

    const [product, setProduct] = useState([]);
    const [selectedProducts, setSelectedProducts] = useState([]);

    const loadProduct = async () => {
        try {
            let res = await Apis.get(endpoint.getProductCanAddSale);
            setProduct(res.data.data ?? []);
        }
        catch (err) {
            console.error("Lỗi khi tải sản phẩm: ", err);
        }
    };

    const createSale = async () => {
        try {
            let res = await Apis.post(endpoint.createSale, {
                "percent" : sale.percent
            });
            for (const sp of selectedProducts) {
                await createSaleDetail(res.data.data.id, sp.id);
            }

            alert("Thêm giảm giá thành công");
            navigate("/sales");
        }
        catch (err) {
            console.error("Lỗi khi tạo sale: ", err);
        }
    }

    const createSaleDetail = async (saleId, productId) => {
        try {
            await Apis.post(endpoint.createSaleDetail, {
                "saleId": saleId,
                "productId": productId
            });
        }
        catch (err) {
            console.error("Lỗi khi tạo sale details: ", err);
        }
    }

    const handleChange = (e) => {
        const { name, value } = e.target;
        setSale(prev => ({
            ...prev, [name]: Number(value)
        }));
    };

    const handleAddProduct = (p) => {
        if (!selectedProducts.find(sp => sp.id === p.id)) {
            setSelectedProducts(prev => [...prev, p]);
        }
    };

    useEffect(() => {
        loadProduct();
    }, []);

    return (
        <Container>
            <h2 className="mb-4">Thêm giảm giá</h2>
            <Form>
                <Form.Group className="mb-3">
                    <Form.Label>Tỷ lệ giảm giá (%)</Form.Label>
                    <Form.Control
                        type="number"
                        name="percent"
                        value={sale.percent}
                        onChange={handleChange}
                        required
                    />
                </Form.Group>

                <Button className="mb-4" variant="primary" onClick={() => { createSale() }}>
                    Lưu
                </Button>
            </Form>

            {selectedProducts.length > 0 && (
                <>
                    <h2 className="mt-4">Sản phẩm được chọn</h2>
                    <Table striped bordered hover responsive>
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Hình ảnh</th>
                                <th>Tên</th>
                                <th>Giá</th>
                            </tr>
                        </thead>
                        <tbody>
                            {selectedProducts.map((sp) => (
                                <tr key={sp.id}>
                                    <td>{sp.id}</td>
                                    <td>
                                        <Image
                                            src={sp.imageUrl}
                                            alt={sp.name}
                                            style={{ width: "100px", height: "auto" }}
                                        />
                                    </td>
                                    <td>{sp.name}</td>
                                    <td>{sp.price.toLocaleString()} đ</td>
                                </tr>
                            ))}
                        </tbody>
                    </Table>
                </>
            )}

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
                        <th>Hành động</th>
                    </tr>
                </thead>
                <tbody>
                    {product.map((p) => (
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
                                {p.salePrice !== -1
                                    ? p.salePrice.toLocaleString()
                                    : p.price.toLocaleString()} đ
                            </td>
                            <td>
                                <Button onClick={() => handleAddProduct(p)}>
                                    Thêm
                                </Button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </Table>
        </Container>
    );
};

export default CreateSale;
