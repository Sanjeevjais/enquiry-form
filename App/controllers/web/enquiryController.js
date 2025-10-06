
const enquiryModel=require('../../models/enquiry.model');
let enquiryInsert=(req,res)=>{
      
    let {name,email,phone,message}=req.body;

    let enquiry=new enquiryModel({
        name:name,
        email:email,
        phone:phone,
        message:message
    })
    enquiry.save().then(()=>{
        res.send({status:1,message:"Enquiry saved successfully"})
    }).catch((err)=>{
        res.send({status:0,message:"error while saving details",err})
    })

}



let enquiryList=async(req,res)=>{
    let enquiry=await enquiryModel.find();

    res.send({status:1,enquiryList:enquiry});

}


let enquiryDelete=async(req,res)=>{
    let enId=req.params.id;
    let delRes=await enquiryModel.deleteOne({_id:enId});
    res.send({status:1,message:"Enquiry deleted successfully",delRes});
}

let enquirysingleRow=async(req,res)=>{
    let enId=req.params.id;
    let enquiry=await enquiryModel.find({_id:enId});

    res.send({status:1,enquiry:enquiry[0]});
}


let enquiryUpdate=async(req,res)=>{
    let enId=req.params.id;
    let {name,email,phone,message}=req.body;

    let updateObj={name,email,phone,message};
    let updateRes=await enquiryModel.updateOne({_id:enId},updateObj);
    res.send({status:1,message:"Enquiry update successfully",updateObj});
}
module.exports={enquiryInsert,enquiryList,enquiryDelete,enquirysingleRow,enquiryUpdate};