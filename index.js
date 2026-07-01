import express from 'express'
import UserRoute from './routes/user.route.js'
import CategoryRoute from  './routes/category.route.js'
import ProductRoute from './routes/product.route.js'
import TransaksiRoute from './routes/transaksi.route.js'
import path from 'path'
import cors from 'cors'

const app = express()
app.use(express.json())
app.use(cors({
    origin: 'http://localhost:3000',
    credentials: true
}))

const imagePath = express.static(path.join(process.cwd(), 'uploads'))
app.use('/image', imagePath)

app.get('/',(req, res) => {
    res.send("selamat datang di Toko Plastik")
})

app.use('/user', UserRoute)
app.use('/category', CategoryRoute)
app.use('/product', ProductRoute)
app.use('/transaksi', TransaksiRoute)

app.listen(3200, () => {
    console.log('sever started')
})

app.router
