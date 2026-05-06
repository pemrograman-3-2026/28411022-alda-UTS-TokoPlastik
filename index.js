import express from 'express'
import UserRoute from './routes/user.route.js'
import KategoriRoute from  './routes/kategori.route.js'
import ProdukRoute from './routes/produk.route.js'

const app = express()
app.use(express.json())

app.get('/',(req, res) => {
    res.send("selamat datang di Toko Plastik")
})

app.use('/user', UserRoute)
app.use('/kategori', KategoriRoute)
app.use('/produk', ProdukRoute)

app.listen(3000, () => {
    console.log('sever started')
})

app.router
