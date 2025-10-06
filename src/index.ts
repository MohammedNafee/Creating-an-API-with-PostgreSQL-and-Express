import express, { Request, Response } from 'express'
import bodyParser from 'body-parser'
import orderRoutes from './handlers/orders'
import productRoutes from './handlers/products'
import userRoutes from './handlers/users'

const app: express.Application = express()
const address: string = "localhost:3000"

app.use(bodyParser.json())
app.use(express.json())

app.get('/', function (_req: Request, res: Response) {
    res.send('Hello World!')
})

app.use(orderRoutes);
app.use(productRoutes);
app.use(userRoutes);

app.listen(3000, function () {
    console.log(`starting app on: ${address}`)
})
