import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Apis, { endpoint } from "../configs/Apis";
import { Button, Container, Form } from "react-bootstrap";

const CreateBrand = () => {
    const [brand, setBrand] = useState({
        "name": ""
    });

    const navigate = useNavigate();

    const createBrand = async () => {
        try {
            await Apis.post(endpoint.createBrand,
                {
                    "name": brand.name
                }
            );
            alert("Thêm thương hiệu thành công");
            navigate("/brands");
        }
        catch (err) {
            console.log("Lỗi khi tạo brand: ", err);
        }
    }

    const handleChange = (e) => {
        const { name, value } = e.target;
        setBrand(prev => ({
            ...prev, [name]: value
        }));
    };

    return (
        <Container>
            <h2 className="mb-4">Thêm thương hiệu</h2>
            <Form>
                <Form.Group className="mb-3">
                    <Form.Label>Tên thương hiệu</Form.Label>
                    <Form.Control
                        name="name"
                        value={brand.name}
                        onChange={handleChange}
                        required
                    />
                </Form.Group>

                <Button className="mb-4" variant="primary" onClick={createBrand}>
                    Lưu
                </Button>
            </Form>
        </Container>

    );
}
export default CreateBrand;