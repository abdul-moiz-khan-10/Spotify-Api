import multer from 'multer'


const maxSize = 10000000 // 10MB
const storage = multer.diskStorage({
    destination: (req, file, cd) => {
        cb(null, './public/temp')
    },
    filename: function (req, file, cb) {
        cb(null, file.originalname)
    }
})

export const upload = multer({
    storage,
    limits: { fileSize: maxSize },
})