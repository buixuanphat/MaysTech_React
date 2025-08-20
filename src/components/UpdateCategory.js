import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Apis, { endpoint } from "../configs/Apis";
import { Button, Container, Form } from "react-bootstrap";

const UpdateCategory = () => {
    const [name, setName] = useState();

    const navigate = useNavigate();

    const { catId } = useParams();

    const updateCategory = async () => {
        try {
            await Apis.patch(endpoint.updateCategory(catId), {
                "name": name
            });
            alert("Cập nhật danh mục thành công");
            navigate("/categories");
        }
        catch (err) {
            console.log("Lỗi khi cập nhật danh mục: ", err);
        }
    }

    const loadCategoryById = async (catdId) => {
        try {
            let res = await Apis.get(endpoint.getCategoryById(catId));
            setName(res.data.data.name);
        }
        catch (err) {
            console.error("Lỗi khi lấy thông tin danh mục: ", err);
        }
    }

    useEffect((catId) => {
        loadCategoryById(catId);
    }, []);


    return (
        <Container>
            <h2 className="mb-4">Cập nhật danh mục</h2>
            <Form>
                <Form.Group className="mb-3">
                    <Form.Label>Tên danh mục</Form.Label>
                    <Form.Control
                        value={name}
                        onChange={(e) => {setName(e.target.value)}
                        }
                        required
                    />
                </Form.Group>

                <Button className="mb-4" variant="primary" onClick={updateCategory}>
                    Lưu
                </Button>
            </Form>
        </Container>
    );
}
export default UpdateCategory;