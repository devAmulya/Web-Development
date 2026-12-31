import multer from 'multer'

const storage = multer.diskStorage({
    destination: function (req, file, cb){
        cb(null, 'D:/Users/SHIVAM GUPTA/Desktop/programming/web development/CHAI_AUR_CODE/BACKEND/Main_Project/Backend/public/temp')
    },
    filename: function (req, file, cb) {
        cb(null, file.originalname)
    }
})

export const upload = multer({
    storage, 
})