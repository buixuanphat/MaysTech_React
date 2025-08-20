import { useState, useEffect } from "react";
import Apis, { endpoint } from "../configs/Apis";
import { BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer, Legend } from "recharts";

const Stats = () => {
    const [productRevenue, setProductRevenue] = useState([]);
    const [dailyRevenue, setDailyRevenue] = useState([]);
    const [monthlyRevenue, setMonthlyRevenue] = useState([]);
    const [yearlyRevenue, setYearlyRevenue] = useState([]);

    const loadProductRevenue = async () => {
        try {
            let res = await Apis.get(endpoint.productRevenue);
            setProductRevenue(res.data.data); 
        } catch (err) {
            console.error("Lỗi khi load product revenue: ", err);
        }
    };

    const loadDailyStats = async () => {
        try {
            let res = await Apis.get(endpoint.dailyRevenue);
            setDailyRevenue(res.data.data);
        } catch(err) {
            console.error("Lỗi khi load daily stats: ", err);
        }
    };

    const loadMonthlyStats = async () => {
        try {
            let res = await Apis.get(endpoint.monthlyRevenue);
            setMonthlyRevenue(res.data.data);
        } catch(err) {
            console.error("Lỗi khi load monthly stats: ", err);
        }
    };

    const loadYearlyStats = async () => {
        try {
            let res = await Apis.get(endpoint.yearlyRevenue);
            setYearlyRevenue(res.data.data);
        } catch(err) {
            console.error("Lỗi khi load yearly stats: ", err);
        }
    };

    useEffect(() => {
        loadProductRevenue();
        loadDailyStats();
        loadMonthlyStats();
        loadYearlyStats();
    }, []);

    const renderChart = (data, dataKeyX, title) => (
        <div style={{ width: "100%", height: 400, marginBottom: 50 }}>
            <h2 className="text-center">{title}</h2>
            <ResponsiveContainer>
                <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 100 }}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey={dataKeyX} />
                    <YAxis />
                    <Tooltip formatter={(value) => new Intl.NumberFormat("vi-VN").format(value) + " ₫"} />
                    <Legend />
                    <Bar dataKey="revenue" fill="#82ca9d" name="Doanh thu" />
                </BarChart>
            </ResponsiveContainer>
        </div>
    );

    return (
        <div>
            {renderChart(productRevenue, "name", "Doanh thu theo sản phẩm")}
            {renderChart(dailyRevenue, "time", "Doanh thu theo ngày")}
            {renderChart(monthlyRevenue, "time", "Doanh thu theo tháng")}
            {renderChart(yearlyRevenue, "time", "Doanh thu theo năm")}
        </div>
    );
};

export default Stats;
