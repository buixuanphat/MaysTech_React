import { useState } from "react";
import Apis, { endpoint } from "../configs/Apis";
import { Button, Container, Form } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const CreateCategory = () => {
    const [category, setCategory] = useState({
        "name": ""
    });

    const navigate = useNavigate();

    const createCategory = async () => {
        try {
            await Apis.post(endpoint.createCategory, category);
            alert("Tạo danh mục thành công");
            navigate("/categories");
        }
        catch (err) {
            console.error("Lỗi khi tạo danh mục: ", err);
        }
    }

    const handleChange = (e) => {
        const { name, value } = e.target;
        setCategory(prev => ({
            ...prev, [name]: value
        }));
    };

    return (
        <Container>
            <h2 className="mb-4">Thêm danh mục</h2>
            <Form>
                <Form.Group className="mb-3">
                    <Form.Label>Tên danh mục</Form.Label>
                    <Form.Control
                        name="name"
                        value={category.name}
                        onChange={handleChange}
                        required
                    />
                </Form.Group>

                <Button className="mb-4" variant="primary" onClick={createCategory}>
                    Lưu
                </Button>
            </Form>
        </Container>

    );

}
export default CreateCategory;