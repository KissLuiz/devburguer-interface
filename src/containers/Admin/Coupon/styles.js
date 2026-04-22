import styled from "styled-components";

export const Container = styled.div`
  min-height: 100vh;
  padding: 40px 20px;
  display: flex;
  justify-content: center;
`;

export const Content = styled.div`
  width: 100%;
  max-width: 1200px;
  background: ${(props) => props.theme.white};
  border-radius: 20px;
  padding: 32px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
`;

export const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 20px;
  margin-bottom: 28px;

  @media (max-width: 768px) {
    flex-direction: column;
  }
`;

export const Title = styled.h1`
  font-size: 32px;
  font-weight: 700;
  color: ${(props) => props.theme.black};
  margin-bottom: 8px;
`;

export const Subtitle = styled.p`
  font-size: 16px;
  color: #666;
`;

export const NewCouponButton = styled.button`
  height: 48px;
  border: none;
  border-radius: 12px;
  padding: 0 20px;
  background: ${(props) => props.theme.purple || "#9758a6"};
  color: ${(props) => props.theme.white};
  font-size: 15px;
  font-weight: 700;
  cursor: pointer;
  transition: 0.2s ease;

  &:hover {
    filter: brightness(0.95);
  }
`;

export const TableContainer = styled.div`
  width: 100%;
  overflow-x: auto;
`;

export const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  min-width: 1000px;

  thead tr {
    background: ${(props) => props.theme.black};
  }

  th {
    color: ${(props) => props.theme.white};
    text-align: left;
    padding: 16px;
    font-size: 14px;
    font-weight: 700;
  }

  td {
    padding: 16px;
    border-bottom: 1px solid #ececec;
    font-size: 14px;
    color: ${(props) => props.theme.black};
    vertical-align: middle;
  }

  tbody tr:hover {
    background: #fafafa;
  }
`;

export const StatusBadge = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 74px;
  height: 32px;
  padding: 0 12px;
  border-radius: 999px;
  font-size: 13px;
  font-weight: 700;
  color: ${(props) => (props.$active ? "#0f7a35" : "#9b1c1c")};
  background: ${(props) => (props.$active ? "#e9f9ef" : "#fdeaea")};
`;

export const Actions = styled.div`
  display: flex;
  gap: 8px;
  align-items: center;
`;

export const DeleteButton = styled.button`
  height: 36px;
  border: none;
  border-radius: 10px;
  padding: 0 14px;
  background: #d93025;
  color: #fff;
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;

  &:hover {
    filter: brightness(0.95);
  }
`;

export const EmptyMessage = styled.div`
  padding: 40px 0;
  text-align: center;
  font-size: 16px;
  color: #666;
`;