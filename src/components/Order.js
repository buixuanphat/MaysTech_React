import { Tabs, Tab, Container, Table, Button } from "react-bootstrap";
import { useState, useEffect } from "react";
import Apis, { endpoint } from "../configs/Apis";

const Orders = () => {
    const [tab, setTab] = useState("preparing");
    const [deliveries, setDeliveries] = useState([]);

    const loadDeliveries = async (tab) => {
        try {
            let res = await Apis.get(endpoint.getDeliverieListByStatus(tab));
            setDeliveries(res.data.data);
        } catch (err) {
            console.error("Lỗi khi load deliveries:", err);
        }
    };

    const updateStatus = async (id, status) => {
        try {
            if (status === "preparing") status = "shipping"
            else if (status === "shipping") status = "delivered";

            await Apis.patch(endpoint.updateStatus(id), null, {
                params: {
                    status: status
                }
            });

            alert("Cập nhật trạng thái thành công");
            await loadDeliveries(tab);
            
        }
        catch (err) {
            console.error("Lỗi khi cập nhật trạng thái đơn hàng: ", err);
        }
    }

    const cancel = async (id, status) =>
    {
        try
        {
            await Apis.patch(endpoint.cancel(id));
            alert("Đã chấp nhận hủy đơn hàng");
            await loadDeliveries(status);
        }
        catch(err)
        {
            console.error("Lỗi khi hủy đơn hàng: ", err);
        }
    }


        const ignore = async (id, status) =>
    {
        try
        {
            await Apis.patch(endpoint.ignore(id));
            alert("Đã hủy yêu cầu");
            await loadDeliveries(status);
        }
        catch(err)
        {
            console.error("Lỗi khi hủy yêu cầu: ", err);
        }
    }

    useEffect(() => {
        loadDeliveries(tab);
    }, [tab]);

    const renderTable = () => (
        <Table striped bordered hover responsive>
            <thead>
                <tr>
                    <th>ID</th>
                    <th>User ID</th>
                    <th>Ngày đặt</th>
                    <th>Ngày nhận</th>
                    <th>Trạng thái</th>
                    <th>Tổng SL</th>
                    <th>Tổng tiền</th>
                    <th>Địa chỉ</th>
                    {(tab === "preparing" || tab === "shipping") && (<th>Hành động</th>)}
                    {(tab === "preparing" || tab === "shipping") && (<th>Yêu cầu hủy</th>)}
                </tr>
            </thead>
            <tbody>
                {deliveries.length > 0 ? (
                    deliveries.map((d) => (
                        <tr key={d.id}>
                            <td>{d.id}</td>
                            <td>{d.userId}</td>
                            <td>{d.startDate}</td>
                            <td>{d.receivedDate ?? "-"}</td>
                            <td>{d.status}</td>
                            <td>{d.totalAmount}</td>
                            <td>{d.totalPrice.toLocaleString()} ₫</td>
                            <td>{d.address}</td>
                            <td>
                                {
                                    tab === "preparing" && (tab === "preparing" || tab === "shipping") && (<Button variant="primary" onClick={() => { updateStatus(d.id, tab) }}>Đã chuẩn bị</Button>)
                                }
                                {
                                    tab === "shipping" && (tab === "preparing" || tab === "shipping") && (<Button variant="primary" onClick={() => { updateStatus(d.id, tab) }}>Đã giao</Button>)
                                }
                            </td>
                            {d.cancellationRequest === true && (tab === "preparing" || tab === "shipping") && (
                                <td>
                                    <Button variant="primary" className="me-2" onClick={()=>{
                                        cancel(d.id, tab)
                                    }}>Xác nhận</Button>
                                    <Button variant="danger" onClick={()=>
                                        {
                                            ignore(d.id, tab);
                                        }
                                    }>Không chấp nhận</Button>
                                </td>
                            )}

                        </tr>
                    ))
                ) : (
                    <tr>
                        <td colSpan={9} className="text-center">Không có đơn hàng</td>
                    </tr>
                )}
            </tbody>
        </Table>
    );

    return (
        <Container className="mt-4">
            <h2>Danh sách đơn hàng</h2>
            <Tabs
                id="orders-tabs"
                activeKey={tab}
                onSelect={(t) => setTab(t)}
                className="mb-3"
                justify
            >
                <Tab eventKey="preparing" title="Chờ xác nhận">
                    {renderTable()}
                </Tab>
                <Tab eventKey="shipping" title="Đang giao">
                    {renderTable()}
                </Tab>
                <Tab eventKey="delivered" title="Đã giao">
                    {renderTable()}
                </Tab>
                <Tab eventKey="canceled" title="Đã huỷ">
                    {renderTable()}
                </Tab>
            </Tabs>
        </Container>
    );
};

export default Orders;
