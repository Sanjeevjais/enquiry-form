let express=require('express');
let cors =require('cors');
const enquiryRouter=require('./App/routes/web/enquiryRoutes');

require('dotenv').config();


let app=express();
app.use(cors());
let mongoose=require('mongoose');

app.use(express.json());

app.use('/api/website/enquiry',enquiryRouter);


mongoose.connect(process.env.DBURL).then(()=>{
         console.log('connected to mongoDb');
         app.listen(process.env.PORT,()=>{
            console.log('server is running');
         });
}).catch((err)=>{console.log(err)})
