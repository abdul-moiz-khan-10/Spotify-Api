import dotenv from 'dotenv'
import connectDb from './db/dbConnect.js'
import { app } from './app.js'

dotenv.config({
    path: './.env'
})

const PORT = process.env.PORT || 3000
connectDb()
    .then(() => {
        app.on('error', (err) => {
            console.error('Database connection error:', err)
        })

        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`)
        })
    })
    .catch(err => {
        console.error('Failed to connect to the database:', err)
    })