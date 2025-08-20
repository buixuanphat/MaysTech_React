import { useEffect, useState } from "react";
import Apis, { endpoint } from "../configs/Apis";
import { Button, Container, Table } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const Categories = () => {
    const [categories, setCategories] = useState([]);
    const navigate = useNavigate();

    const loadCategories = async () => {
        try {
            let response = (await Apis.get(endpoint["getCategoryList"]));
            setCategories(response.data.data);
        }
        catch (err) {
            console.error("Lỗi khi load danh mục", err);
        }
    }

    const deleteCategory = async (id) => {
        if (window.confirm("Bạn có chắc chắn muốn xóa không? Hành động này sẽ không thể phục hồi")) {
            try {
                await Apis.delete(endpoint.deleteCategory(id));
                alert("Xóa thành công!");
                navigate("/categories");
                loadCategories();
            } catch (err) {
                console.error("Lỗi khi xóa danh mục:", err);
                alert("Xóa thất bại!");
            }
        }
    }

    useEffect(() => {
        loadCategories();
    }, [])

    return (
        <Container>
            <div className="d-flex justify-content-between align-items-center mb-4 w-100">
                <h2 className="mb-0">Danh sách danh mục</h2>
                <Button onClick={() => navigate("/add-category")}>Thêm danh mục</Button>
            </div>
            <Table striped bordered hover responsive>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Tên</th>
                    </tr>
                </thead>
                <tbody>
                    {categories.map((c) => (
                        <tr key={c.id}>
                            <td>{c.id}</td>
                            <td>{c.name}</td>
                            <td>
                                <Button variant="warning" size="sm" className="me-2" onClick={() => navigate(`/update-category/${c.id}`)}>
                                    Cập nhật
                                </Button>
                                <Button
                                    variant="danger" size="sm"
                                    onClick={() => {
                                        deleteCategory(c.id);
                                    }}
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

export default Categories;