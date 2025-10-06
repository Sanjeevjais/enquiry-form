import React from 'react'
import { Button, Checkbox, Label, TextInput, Textarea } from "flowbite-react";
import { ToastContainer, toast } from 'react-toastify';
import EnquiryList from './enquiry/EnquiryList';

import Swal from 'sweetalert2';

import axios from 'axios';
import { useState } from 'react';
import { useEffect } from 'react';


const Enquiry = () => {
    let [enquiryList, setEnquiryList] = useState([]);

    let [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        message: ''
    })
    let getValue = (e) => {

        console.log(e);

        let oldData = { ...formData };

        let inputName = e.target.name;
        let inputValue = e.target.value;

        oldData[inputName] = inputValue;
        setFormData(oldData);

    }
    let saveEnquiry = (e) => {
        e.preventDefault();
        if (formData._id) {

            axios.put(`http://localhost:8020/api/website/enquiry/update/${formData._id}`,formData)
                .then((res) => {
                    //console.log(res.data);
                    toast.success('Enquiry Updated Successfully')
                    setFormData({
                        name: '',
                        email: '',
                        phone: '',
                        message: '',
                        _id: ''
                    })
                    getAllenquiry();
                })

        }

        else {
            axios.post("http://localhost:8020/api/website/enquiry/insert", formData)
                .then((res) => {
                    toast.success('Enquiry Saved Successfully');
                    setFormData({
                        name: '',
                        email: '',
                        phone: '',
                        message: '',
                        _id: ''
                    });
                    getAllenquiry();
                })

        }
    }

    let getAllenquiry = () => {
        axios.get('http://localhost:8020/api/website/enquiry/view')
            .then((res) => {
                return res.data;
            }).then((finalData) => {
                if (finalData.status == 1) {
                    setEnquiryList(finalData.enquiryList);
                }
            })
    }

    useEffect(() => {
        getAllenquiry();
    }, [])
    return (
        <div>
            <ToastContainer />
            <h1 className='text-[40px] font-bold text-center py-6'>User Enquiry </h1>

            <div className='grid grid-cols-[30%_auto] gap-10'>
                <div className='bg-gray-200 p-4'>
                    <h2 className='text-[20px]'>Enquiry Form</h2>
                    <form action="" onSubmit={saveEnquiry}>
                        <div className='py-3'>
                            <Label htmlFor="name">Your Name</Label>
                            <TextInput onChange={getValue} name="name" value={formData.name} type="text" placeholder="Enter Your Name" required />
                        </div>

                        <div className='py-3'>
                            <Label htmlFor="email">Your Email</Label>
                            <TextInput onChange={getValue} name="email" value={formData.email} type="eamil" placeholder="Enter Your Email" required />
                        </div>

                        <div className='py-3'>
                            <Label htmlFor="phone">Your Phone</Label>
                            <TextInput onChange={getValue} name="phone" value={formData.phone} type="text" placeholder="Enter Your Phone No" required />
                        </div>



                        <div className='py-3'>
                            <Label htmlFor="msg">Your Message</Label>
                            <Textarea onChange={getValue} name="message" value={formData.message} placeholder="Leave a comment..." required rows={4} />
                        </div>

                        <Button type="submit" className='bg-blue-500'>
                            {formData._id ? 'Updata' : 'Save'}
                        </Button>
                    </form>
                </div>

                <EnquiryList data={enquiryList} getAllenquiry={getAllenquiry} Swal={Swal} setFormData={setFormData} />

            </div>



        </div>
    )
}

export default Enquiry