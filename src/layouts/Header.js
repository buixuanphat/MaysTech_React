import { Container, Nav, Navbar } from "react-bootstrap";

const Header = () => {
  return (
    <Navbar expand="lg" bg="light" variant="light" className="shadow-sm mb-4">
      <Container>
        <Navbar.Brand href="/">MaysTech Admin</Navbar.Brand>
        <Navbar.Toggle aria-controls="admin-navbar" />
        <Navbar.Collapse id="admin-navbar">
          <Nav className="me-auto">
            <Nav.Link href="/products">Sản phẩm</Nav.Link>
            <Nav.Link href="/product-hightlight">Nổi bật</Nav.Link>
            <Nav.Link href="/categories">Danh mục</Nav.Link>
            <Nav.Link href="/brands">Thương hiệu</Nav.Link>
            <Nav.Link href="/sales">Giảm giá</Nav.Link>
            <Nav.Link href="/orders">Đơn hàng</Nav.Link>
            <Nav.Link href="/stats">Thống kê</Nav.Link>
          </Nav>
          <Nav>
             <Nav.Link href="/logout">Đăng xuất</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Header;
