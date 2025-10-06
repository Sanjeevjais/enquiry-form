import React from 'react'
import { Table, TableBody, TableCell, TableHead, TableHeadCell, TableRow } from "flowbite-react";
import { toast, ToastContainer } from 'react-toastify';
import axios from 'axios';
const EnquiryList = ({ data, getAllenquiry, Swal ,setFormData}) => {

    let deleteRow = (delId) => {
        Swal.fire({
            title: "Do you want to delete?",
            showDenyButton: true,
            showCancelButton: true,
            confirmButtonText: "Save",
        }).then((result) => {
            
            if (result.isConfirmed) {
                axios.delete(`http://localhost:8020/api/website/enquiry/delete/${delId}`)
                    .then((res) => {
                        toast.success('Enquiry deleted successfully');
                        getAllenquiry();
                    })
             //Swal.fire("Deleted!", "", "success");
            } else if (result.isDenied) {
                Swal.fire("Changes are not saved", "", "info");
            }
        });
    }

    let editRow=(ediId)=>{
            axios.get(`http://localhost:8020/api/website/enquiry/single/${ediId}`)
            .then((res)=>{
                //console.log(res.data);
                let data =res.data;
                setFormData(data.enquiry);
            })
            .catch((err)=>{
                console.log(err);
            })


    }
    return (
        <div className='bg-gray-200 p-4'>
            <h2 className='text-[20px] mb-4'>Enquiry List</h2>
            <div className="overflow-x-auto">
                <Table>

                    <TableHead>
                        <TableRow>
                            <TableHeadCell>SR NO</TableHeadCell>
                            <TableHeadCell>Name</TableHeadCell>
                            <TableHeadCell>Email</TableHeadCell>
                            <TableHeadCell>Phone</TableHeadCell>
                            <TableHeadCell>Message</TableHeadCell>
                            <TableHeadCell>Delete</TableHeadCell>
                            <TableHeadCell>Edit</TableHeadCell>
                        </TableRow>
                    </TableHead>

                    <TableBody className="divide-y">


                        {
                            data.length >= 1 ?
                                data.map((item, index) => {
                                    return (
                                        <TableRow key={index} className="bg-white dark:border-gray-700 dark:bg-gray-800">
                                            <TableCell className="whitespace-nowrap font-medium text-gray-900 dark:text-white">
                                                {index + 1}
                                            </TableCell>
                                            <TableCell>{item.name}</TableCell>
                                            <TableCell>{item.email}</TableCell>
                                            <TableCell>{item.phone}</TableCell>
                                            <TableCell>{item.message}</TableCell>
                                            <TableCell>
                                                <button onClick={() => deleteRow(item._id)} className='bg-red-500 text-white px-4 rounded-md'>Delete</button>
                                            </TableCell>
                                            <TableCell>
                                                <button onClick={() => editRow(item._id)} className='bg-blue-500 text-white px-4 rounded-md'>Edit</button>
                                            </TableCell>
                                        </TableRow>
                                    )
                                })
                                :
                                <TableRow className="bg-white dark:border-gray-700 dark:bg-gray-800">
                                    <TableCell colSpan={7} className='text-center'>No Data Found</TableCell>
                                </TableRow>

                        }

                    </TableBody>

                </Table>
            </div>
        </div>
    )
}

export default EnquiryList;