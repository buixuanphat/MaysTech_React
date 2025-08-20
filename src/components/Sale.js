import { useEffect, useState } from "react";
import Apis, { endpoint } from "../configs/Apis";
import { useNavigate } from "react-router-dom";
import { Button, Container, Table } from "react-bootstrap";

const Sale = () => {
    const [sales, setSales] = useState([]);

    const navigate = useNavigate();

    const loadSale = async () => {
        try {
            let response = await Apis.get(endpoint.getAllSale);
            setSales(response.data.data);
        }
        catch (err) {
            console.error("Lỗi khi load all sale: ", err);
        }
    }

    const deleteSale = async (id) => {
        try {
            if (window.confirm("Bạn có chắc chắn muốn xóa không? Hành động này sẽ không thể phục hồi")) {
                try {
                    await Apis.delete(endpoint.deleteSale(id));
                    alert("Xóa thành công!");
                    loadSale();
                } catch (err) {
                    console.error("Lỗi khi xóa sale:", err);
                    alert("Xóa thất bại!");
                }
            }
        }
        catch (err) {
            console.error("Lỗi khi xóa sale", err);
        }
    }

    useEffect(() => {
        loadSale();
    }, [])

    return (
        <Container>
            <div className="d-flex justify-content-between align-items-center mb-4 w-100">
                <h2 className="mb-0">Danh sách giảm giá</h2>
                <Button onClick={() => navigate("/add-sale")}>Thêm giảm giá</Button>
            </div>
            <Table striped bordered hover responsive>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Tỷ lệ giảm giá</th>
                    </tr>
                </thead>
                <tbody>
                    {sales.map((s) => (
                        <tr key={s.id}>
                            <td>{s.id}</td>
                            <td>{s.percent}</td>
                            <td>
                                <Button variant="warning" size="sm" className="me-2" onClick={() => navigate(`/update-sale/${s.id}`)}>
                                    Cập nhật
                                </Button>
                                <Button
                                    variant="danger" size="sm"
                                    onClick={()=>{deleteSale(s.id)}}
                                >
                                    Xóa
                                </Button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </Table>
        </Container>
    );
}
export default Sale;