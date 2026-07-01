import { prisma } from "../lib/prisma.js"

export const create = async (req, res) => {
    const body = req.body

    await prisma.kategori.create({
        data:{
            name: body.name,
            description: body.description
        }
    })
    res.json({
        message: 'Category created successfulyy'
    })
}
export const getAllCategory = async (req, res) => {
    const data = await prisma.kategori.findMany({})
    res.json(data)
}

export const getCategoryById = async (req, res) => {
    const idCategory = req.params.id
    const data = await prisma.kategori.findUnique({
        where: {
            id: Number(idCategory)
        }
    })
    res.json(data)
}
export const updateCategory = async (req, res) => {
    const idCategory = Number(req.params.id)
    await prisma.kategori.update({
        where: {
            id: idCategory
        },
        data: req.body
    })
     res.json({
            message: 'Data was Successfully'
        })
}
export const deleteCategory = async (req, res) => {
    const idCategory = Number(req.params.id)
    await prisma.kategori.delete({
        where: {
           id: idCategory
        }
    })
    res.json({
        message: "Data was deleted"
    })
}
