import { Controller, useForm } from "react-hook-form";
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from "yup";
import { ImageIcon } from "@phosphor-icons/react";
import { Container, ErrorMessage, Form, Input, InputGroup, Label, Select, SubmitButton, UploadLabel } from "./styles";
import { useEffect, useState } from "react";
import { api } from "../../../services/api";
import { toast } from "react-toastify";
import { useLocation, useNavigate } from "react-router-dom";
import { ContainerCheckbox } from "./styles";


const schema = yup.object({
    name: yup.string().required('Digite o nome do produto'),
    price: yup.number().positive().required('Digite o preço do produto').typeError('Digite o preço do produto'),
    category: yup.object().required('Selecione a categoria'),
    offer: yup.bool(),
})

export function EditProduct() {
    const [filename, setFilename] = useState(null)
    const [categories, setCategories] = useState([]);

    const { state: { product } } = useLocation();
    const navigate = useNavigate()


    useEffect(() => {
        async function loadCategories() {
            const { data } = await api.get('/categories')

            setCategories(data);
        }

        loadCategories()
    }, [])

    const { register, handleSubmit, control, formState: { errors } } = useForm({
        resolver: yupResolver(schema)
    });
    const onSubmit = async (data) => {
        const productFormData = new FormData()

        productFormData.append('name', data.name)
        productFormData.append('price', data.price * 100)
        productFormData.append('category_id', data.category.id)
        productFormData.append('file', data.file[0])
        productFormData.append('offer', data.offer)

        await toast.promise(api.put(`/products/${product.id}`, productFormData), {
            pending: 'Editando produto',
            success: 'Produto editado com sucesso',
            error: 'Falha ao editar o produto, tente novamente mais tarde',
        })

        setTimeout(() => {
            navigate('/admin/produtos')
        }, 2000);
    }
    return (
        <Container>
            <Form onSubmit={handleSubmit(onSubmit)}>
                <InputGroup>
                    <Label>Nome:</Label>
                    <Input type="text" {...register("name")} defaultValue={product.name} />
                    <ErrorMessage>{errors?.name?.message}</ErrorMessage>
                </InputGroup>
                <InputGroup>
                    <Label>Preço:</Label>
                    <Input type="number" step='any' {...register("price")} defaultValue={product.price / 100} />
                    <ErrorMessage>{errors?.price?.message}</ErrorMessage>
                </InputGroup>
                <InputGroup>
                    <UploadLabel>
                        <ImageIcon />
                        <input type="file" {...register("file")} accept="image/png, image/jpeg" onChange={(value) => {
                            setFilename(value.target.files[0]?.name)
                            register('file').onChange(value)
                        }} />

                        {filename || 'Upload do Produto'}
                    </UploadLabel>

                    <ErrorMessage>{errors?.file?.message}</ErrorMessage>
                </InputGroup>
                <InputGroup>
                    <Label>Categoria:</Label>
                    <Controller name="category" control={control} defaultValue={product.category} render={({ field }) => (

                        <Select
                            {...field}
                            defaultValue={product.category}
                            options={categories}
                            getOptionLabel={category => category.name}
                            getOptionValue={category => category.id}
                            placeholder='Categorias'
                            menuPortalTarget={document.body}
                        />
                    )} />

                    <ErrorMessage>{errors?.category?.message}</ErrorMessage>
                </InputGroup>

                <InputGroup>
                    <ContainerCheckbox>
                        <input type="checkbox" {...register("offer")} defaultChecked={product.offer} />
                        <Label>Produto em Oferta?</Label>
                    </ContainerCheckbox>
                </InputGroup>

                <SubmitButton>Editar Produto</SubmitButton>
            </Form>
        </Container>
    )
}