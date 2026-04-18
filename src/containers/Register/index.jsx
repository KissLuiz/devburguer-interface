import {yupResolver} from '@hookform/resolvers/yup'
import { appendErrors, useForm } from 'react-hook-form';
import * as yup from 'yup'
import {api} from '../../services/api.js'
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom';

import {Container, Form, InputContainer, LeftContainer, Link, RightContainer, Title} from './styles.js'
import Logo from '../../assets/logo.png'
import { Button } from '../../components/Button/index.jsx';

export function Register() {
  const navigate = useNavigate()
  const schema = yup
  .object({
    name: yup.string().required('O nome é obrigatório'),
    email: yup.string().email('Digite um e-mail válido!').required('O e-mail é obrigatório!'),
    password: yup.string().min(6, 'A senha deve ter pelo menos 6 caracteres.').required('Digite uma senha!'),
    confirmPassword: yup.string().oneOf([yup.ref('password')], 'As senhas devem ser iguais').required('Confirme sua senha!')
  })
  .required()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  })

  const onSubmit = async (data) => {

    try {
      const {status} = 
      await api.post('/users', {
      name: data.name,
      email: data.email,
      password: data.password,
    }, {
      validateStatus: () => true,
    }
    )

    if(status === 200 || status === 201) {
      toast.success('Conta criada com sucesso!')
      setTimeout(() => {
        navigate('/login')
      }, 2000);
    } else if (status === 409) {
      toast.error('Email já cadastrado!')
    } else {
      throw new Error()
    }

    } catch (error) {
      toast.error('Falha ao conectar-se ao servidor, tente novamente mais tarde.')
    }
    
  }


  return (
    <Container>
      <LeftContainer>
        <img src={Logo}/>
      </LeftContainer>

      <RightContainer>
        <Title>Criar Conta</Title>
        <Form onSubmit={handleSubmit(onSubmit)}>
          <InputContainer>
            <label>Nome:</label>
            <input type="text"{...register("name")}/>
            <p>{errors?.name?.message}</p>
          </InputContainer>

          <InputContainer>
            <label>Email:</label>
            <input type="Email"{...register("email")}/>
            <p>{errors?.email?.message}</p>
          </InputContainer>

          <InputContainer>
            <label>Senha:</label>
            <input type="password"{...register("password")}/>
            <p>{errors?.password?.message}</p>
          </InputContainer>

          <InputContainer>
            <label>Confirmar senha:</label>
            <input type="password"{...register("confirmPassword")}/>
            <p>{errors?.confirmPassword?.message}</p>
          </InputContainer>
          <Button type='submit'>Criar Conta</Button>
        </Form>

        <p>Já possui conta? <Link to="/login">Clique aqui.</Link></p>
      </RightContainer>

    </Container>
  );
}
