import { prisma } from "../lib/prisma.js"

export const createTransaksi = async (req, res) => {
    const body = req.body

    const produk = await prisma.produk.findUnique({
        where: {
            id: Number(body.id_produk)
        }
    })

    await prisma.transaksi.create({
        data: {
            id_kasir: Number(body.id_kasir),
            id_produk: Number(body.id_produk),
            jumlah: Number(body.jumlah),
            harga: produk.harga,
            total: produk.harga * Number(body.jumlah),
            metode_pembayaran: body.metode_pembayaran,
            status: body.status
        }
    } ) 

   if(body.status === "BERHASIL"){

    await prisma.produk.update({
        where:{
            id:Number(body.id_produk)
        },
        data:{
            stok:{
                decrement: Number(body.jumlah)
            }
        }
    })

}

    res.json({
        message: "Transaksi created successfully"
    })
}

export const updateTransaksi = async (req, res) => {
    const body = req.body

    const produk = await prisma.produk.findUnique({
        where: {
            id: Number(body.id_produk)
        }
    })

    await prisma.transaksi.update({
        where: {
            id: Number(req.params.id)
        },
        data: {
            id_kasir: Number(body.id_kasir),
            id_produk: Number(body.id_produk),
            jumlah: Number(body.jumlah),
            harga: produk.harga,
            total: produk.harga * Number(body.jumlah),
            metode_pembayaran: body.metode_pembayaran,
            status: body.status
        }
    })

    res.json({
        message: "Transaksi was update Successfully"
    })
}

export const getAllTransaksi = async (req, res) => {
    const data = await prisma.transaksi.findMany({
        include: {
            kasir: true,
            produk: true
        }
    })

    res.json(data)
}

export const getTransaksiById = async (req, res) => {
    const idTransaksi = req.params.id

    const data = await prisma.transaksi.findUnique({
        where: {
            id: Number(idTransaksi)
        },
        include: {
            kasir: true,
            produk: true
        }
    })

    res.json(data)
}

export const deleteTransaksi = async (req, res) => {
    const idTransaksi = Number(req.params.id)

    await prisma.transaksi.delete({
        where: {
            id: idTransaksi
        }
    })

    res.json({
        message: "Data was deleted"
    })
}