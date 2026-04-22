import styled from "styled-components";

export const Container = styled.div`
  min-height: 100vh;
  padding: 40px 20px;
  display: flex;
  justify-content: center;
`;

export const Content = styled.div`
  width: 100%;
  max-width: 900px;
  background: ${(props) => props.theme.white};
  border-radius: 20px;
  padding: 32px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
`;

export const BackButton = styled.button`
  height: 42px;
  border: none;
  border-radius: 10px;
  padding: 0 16px;
  margin-bottom: 20px;
  background: #ececec;
  color: ${(props) => props.theme.black};
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;

  &:hover {
    filter: brightness(0.97);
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
  margin-bottom: 32px;
`;

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

export const Row = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

export const InputGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const Label = styled.label`
  font-size: 15px;
  font-weight: 600;
  color: ${(props) => props.theme.black};
`;

export const Input = styled.input`
  width: 100%;
  height: 48px;
  border: 1px solid #dcdcdc;
  border-radius: 12px;
  padding: 0 14px;
  font-size: 15px;
  outline: none;
  transition: 0.2s ease;

  &:focus {
    border-color: ${(props) => props.theme.purple || "#9758a6"};
    box-shadow: 0 0 0 3px rgba(151, 88, 166, 0.12);
  }

  &::placeholder {
    color: #999;
  }
`;

export const CheckboxContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 30px;

  input {
    width: 20px;
    height: 20px;
    cursor: pointer;
  }
`;

export const SubmitButton = styled.button`
  width: 100%;
  height: 52px;
  border: none;
  border-radius: 14px;
  background: ${(props) => props.theme.purple || "#9758a6"};
  color: ${(props) => props.theme.white};
  font-size: 16px;
  font-weight: 700;
  cursor: pointer;
  transition: 0.2s ease;
  margin-top: 10px;

  &:hover {
    filter: brightness(0.95);
  }

  &:disabled {
    opacity: 0.7;
    cursor: not-allowed;
  }
`;