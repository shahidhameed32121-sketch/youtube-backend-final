const multer = require("multer"); 

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    // ⚠️ Change: Vercel par sirf '/tmp' folder allowed hota hai
    cb(null, "/tmp");
  },
  filename: function (req, file, cb) {
    // File ka naam wahi rakho jo asli hai
    cb(null, file.originalname);
  }
});

const upload = multer({ 
  storage, 
});

module.exports = { upload };