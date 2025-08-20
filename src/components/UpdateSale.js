import { useEffect, useState } from "react";
import Apis, { endpoint } from "../configs/Apis";
import { Button, Container, Table, Image, Form } from "react-bootstrap";
import { useNavigate, useParams } from "react-router-dom";

const UpdateSale = () => {
    const [sale, setSale] = useState({
        percent: 0
    });

    const { saleId } = useParams();

    const navigate = useNavigate();

    const [product, setProduct] = useState([]);
    const [selectedProducts, setSelectedProducts] = useState([]);
    const [newSelectedProducts, setNewSelectedProducts] = useState([]);

    const loadSale = async (id) => {
        try {
            let res = await Apis.get(endpoint.getSaleById(id));
            setSale(res.data.data);
        }
        catch (err) {
            console.error("Lỗi khi load sale: ", err);
        }
    }

    const loadDetailSale = async (id) => {
        try {
            let res = await Apis.get(endpoint.getDetailSale(id));
            setSelectedProducts(res.data.data);
            setNewSelectedProducts(res.data.data);
        }
        catch (err) {
            console.error("Lỗi khi load detail sale: ", err);
        }
    }

    const loadProduct = async () => {
        try {
            let res = await Apis.get(endpoint.getProductCanAddSale);
            setProduct(res.data.data ?? []);
        }
        catch (err) {
            console.error("Lỗi khi tải sản phẩm: ", err);
        }
    };

    const updateSale = async (saleId) => {
        try {
            await Apis.patch(endpoint.updateSale(saleId), {
                "percent": sale.percent
            });

            // Lấy id sản phẩm trong list cũ và mới
            const oldIds = selectedProducts.map(sp => sp.id);
            const newIds = newSelectedProducts.map(sp => sp.id);

            // Tìm sản phẩm cần xóa 
            const toDelete = oldIds.filter(id => !newIds.includes(id));
            // Tìm sản phẩm cần thêm 
            const toAdd = newIds.filter(id => !oldIds.includes(id));

            // Xóa
            for (const id of toDelete) {
                await deleteSaleDetail(id);  
            }

            // Thêm
            for (const id of toAdd) {
                await createSaleDetail(saleId, id);
            }

            alert("Cập nhật giảm giá thành công");
            navigate("/sales");
        } catch (err) {
            console.error("Lỗi khi cập nhật sale: ", err);
        }
    };


    const deleteSaleDetail = async (id) => {
        try {
            await Apis.delete(endpoint.deleteSaleDetail(id));
        }
        catch (err) {
            console.error("Lỗi khi xóa details sale: ", err);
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
        if (!newSelectedProducts.find(sp => sp.id === p.id)) {
            setNewSelectedProducts(prev => [...prev, p]);
        }
    };

    const handleRemoveProduct = (id) => {
        setNewSelectedProducts(prev => prev.filter(sp => sp.id !== id));
    };


    useEffect(() => {
        loadSale(saleId);
        loadProduct();
        loadDetailSale(saleId);
    }, saleId);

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

                <Button className="mb-4" variant="primary" onClick={() => { updateSale(saleId) }}>
                    Lưu
                </Button>
            </Form>

            {newSelectedProducts.length > 0 && (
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
                            {newSelectedProducts.map((sp) => (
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
                                    <td>
                                        <Button variant="danger" onClick={() => handleRemoveProduct(sp.id)}>
                                            Xoá
                                        </Button>
                                    </td>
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

export default UpdateSale;
