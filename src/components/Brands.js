import { useEffect, useState } from "react";
import Apis, { endpoint } from "../configs/Apis";
import { Container, Table , Image, Button} from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const Brands = () => {
    const [brands, setBrands] = useState([]);

    const navigate = useNavigate();

    const loadBrands = async () => {
        try {
            let response = await Apis.get(endpoint["getBrandList"]);
            setBrands(response.data.data);
        }
        catch (err) {
            console.error("Lỗi khi load brands", err)
        }
    }

       const deleteBrand = async (id) => {
            if (window.confirm("Bạn có chắc chắn muốn xóa không? Hành động này sẽ không thể phục hồi")) {
                try {
                    await Apis.delete(endpoint.deleleBrand(id));
                    alert("Xóa thành công!");
                    navigate("/brands");
                    loadBrands();
                } catch (err) {
                    console.error("Lỗi khi xóa thương hiệu:", err);
                    alert("Xóa thất bại!");
                }
            }
        }

    useEffect(() => {
        loadBrands();
    }, []);

    return (
        <Container>
            <div className="d-flex justify-content-between align-items-center mb-4 w-100">
                <h2 className="mb-4">Danh sách thương hiệu</h2>
                <Button onClick={() => navigate("/add-brand")}>Thêm thương hiệu</Button>
            </div>
            <Table striped bordered hover responsive>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Tên</th>
                    </tr>
                </thead>
                <tbody>
                    {brands.map((b) => (
                        <tr key={b.id}>
                            <td>{b.id}</td>
                            <td>{b.name}</td>
                            <td>
                                <Button variant="warning" size="sm" className="me-2" onClick={() => navigate(`/update-brand/${b.id}`)}>
                                    Cập nhật
                                </Button>
                                <Button variant="danger" size="sm" onClick={()=>{deleteBrand(b.id)}}>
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

export default Brands;