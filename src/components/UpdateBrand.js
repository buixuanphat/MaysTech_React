import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Apis, { endpoint } from "../configs/Apis";
import { Button, Container, Form } from "react-bootstrap";

const UpdateBrand = () => {
    const [name, setName] = useState();

    const navigate = useNavigate();

    const { brandId } = useParams();

    const updateCategory = async () => {
        try {
            await Apis.patch(endpoint.updateBrand(brandId), {
                "name": name
            });
            alert("Cập nhật thương hiệu thành công");
            navigate("/brands");
        }
        catch (err) {
            console.log("Lỗi khi cập nhật thương hiệu: ", err);
        }
    }

    const loadBrandById = async (brandId) => {
        try {
            let res = await Apis.get(endpoint.getBrandById(brandId));
            setName(res.data.data.name);
        }
        catch (err) {
            console.error("Lỗi khi lấy thông tin thương hiệu: ", err);
        }
    }

    useEffect((catId) => {
        loadBrandById(brandId);
    }, []);


    return (
        <Container>
            <h2 className="mb-4">Cập nhật thương hiệu</h2>
            <Form>
                <Form.Group className="mb-3">
                    <Form.Label>Tên thương hiệu</Form.Label>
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
export default UpdateBrand;