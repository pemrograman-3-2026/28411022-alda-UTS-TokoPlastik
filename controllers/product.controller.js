import { existsSync, unlinkSync } from "fs"
import { prisma } from "../lib/prisma.js"

const removeFilesFromStatic = async (filename) => {
    existsSync(`/uploads/$(filename)`) && unlinkSync(`/uploads/$(filename)`);
}

export const createProduct = async (req, res) => { 
    const filename = req.file.filename
    const body =  req.body
    
    await prisma.produk.create({
        data: {
            name: body.name,
            id_kategori: Number(body.id_kategori),
            harga: Number(body.harga),
            stok: Number(body.stok),
            image: filename, 
            description: body.description
        }
    })

    console.log(req.file)
    res.json({
        message: 'product created successfully'
    })
}
export const updateProduct  = async (req, res) =>{
    const body = req.body

    const oldImage = await prisma.produk.findUnique({
        where : {
            id : Number(req.params.id)
        },
        select: {
            image : true
        }
    })

    let data = {
        name: body.name,
        id_kategori: Number(body.id_kategori),
        harga: Number(body.harga),
        stok: Number(body.stok),
        description: body.description
    }

    if (req.file){
        data = {
            ...data,
            image : req.file.filename
        }
    }

    const updateData = await prisma.produk.update({
        where : {
            id: Number(req.params.id)
        },
        data
    })

    if (req.file && updateData){
        await removeFilesFromStatic(oldImage.image)
    }

    res.json({
        message : 'product was update Succesfully'
    })

}
export const getAllProduct = async (req, res) => {
    const data = await prisma.produk.findMany({
        include: {
            kategori : true
        }
    })
    res.json(data)
}
export const getProductById = async (req, res) => {
    const idProduct = req.params.id
    const data = await prisma.produk.findUnique({
        where: {
            id: Number(idProduct)
        }
    })
    res.json(data)
}
export const deleteProduct = async (req, res) => {
    const idProduct = Number(req.params.id)
    await prisma.produk.delete({
        where: {
           id: idProduct
        }
    })
    res.json({
        message: "Data was deleted"
    })
}
