'use client';

import staff from "../data/users.json";
import MyMenu from "../components/menu";
import MyFooter from "../components/footer";
import UserRole from "../components/UserRole";
import { useState } from "react"; //อัพเดทข้อมูลแบบ realtime

export default function Supervisor(){
    let title = "ทีมงานของเรา";
    let description = "";

    const [tmpRole, setTmpRole] = useState('');
    const [objStaff, setObjStaff] = useState(staff);

    const handleRole =(r) =>{
        setTmpRole(r);
    }

    let filterByRole = null;
    filterByRole = objStaff.filter(user => user.userRole.includes(tmpRole)
    );

    const handleAddStaff =(e) =>{
        e.preventDefault();
        const newStaff = {
        "userId": (filterByRole.length +1),
        "userFullname": "Pattawe Sompong",
        "userEmail": "Pattawee.Som@Gmail.com",
        "userAvatar": "/images/Profile_1.jpg",
        "userRole": "adminstrator",
        "userAtive": false  
        };
        setObjStaff((prev)=>[...prev, newStaff]);
    }
    const handleView = (id:any) => {
        alert (`คุณเลือกโปรไฟล์รหัส ${id}?`);
    }
    

    return(
        
        <div>
        <MyMenu/>
            <div className="flex flex-wrap items-baseline gap-3">
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                {title}
            </h1>
            <p className="inline-flex items-center gap-1.5 rounded-full bg-cyan-100 px-2.5 py-0.5 text-sm text-cyan-900">
                <span>{description}</span>
                <span className="font-semibold">
                {filterByRole.length} คน
                </span>
            </p>
                <button className="ms-2 bg-red-500 inline-flex items-center justify-center border align-middle select-none font-sans font-medium text-center transition-all duration-300 ease-in disabled:opacity-50 disabled:shadow-none disabled:cursor-not-allowed data-[shape=pill]:rounded-full data-[width=full]:w-full focus:shadow-none text-sm rounded-md py-2 px-4 shadow-sm hover:shadow-md bg-red-500 border-slate-800 text-slate-50 hover:bg-slate-700 hover:border-slate-700"
                onClick={handleAddStaff}>
                    + Add New staff
                </button>
            </div>

            {/* {การอ่ายข้อมูลจาก Object array ด้วย map Function } */}
            <div className="flex justify-center">
                
                <button className="ms-2 bg-orange-500 inline-flex items-center justify-center border align-middle select-none font-sans font-medium text-center transition-all duration-300 ease-in disabled:opacity-50 disabled:shadow-none disabled:cursor-not-allowed data-[shape=pill]:rounded-full data-[width=full]:w-full focus:shadow-none text-sm rounded-md py-2 px-4 shadow-sm hover:shadow-md bg-orange-500 border-slate-800 text-slate-50 hover:bg-slate-700 hover:border-slate-700"
                onClick={(e)=>handleRole('')}>
                    ALL
                </button>
                <button className="ms-2 bg-blue-500 inline-flex items-center justify-center border align-middle select-none font-sans font-medium text-center transition-all duration-300 ease-in disabled:opacity-50 disabled:shadow-none disabled:cursor-not-allowed data-[shape=pill]:rounded-full data-[width=full]:w-full focus:shadow-none text-sm rounded-md py-2 px-4 shadow-sm hover:shadow-md bg-blue-500 border-slate-800 text-slate-50 hover:bg-slate-700 hover:border-slate-700"
                onClick={(e)=>handleRole('Supervisor')}>
                    Supervisor
                </button>
                <button className="ms-2 bg-green-500 inline-flex items-center justify-center border align-middle select-none font-sans font-medium text-center transition-all duration-300 ease-in disabled:opacity-50 disabled:shadow-none disabled:cursor-not-allowed data-[shape=pill]:rounded-full data-[width=full]:w-full focus:shadow-none text-sm rounded-md py-2 px-4 shadow-sm hover:shadow-md bg-green-500 border-slate-800 text-slate-50 hover:bg-slate-700 hover:border-slate-700"
                onClick={(e)=>handleRole('coustomer')}>
                    coustomer
                </button>
                <button className="ms-2 bg-red-500 inline-flex items-center justify-center border align-middle select-none font-sans font-medium text-center transition-all duration-300 ease-in disabled:opacity-50 disabled:shadow-none disabled:cursor-not-allowed data-[shape=pill]:rounded-full data-[width=full]:w-full focus:shadow-none text-sm rounded-md py-2 px-4 shadow-sm hover:shadow-md bg-red-500 border-slate-800 text-slate-50 hover:bg-slate-700 hover:border-slate-700"
                onClick={(e)=>handleRole('Staff')}>
                    staff
                </button>
            </div>


            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {/* {<!-- Card 1 -->} */}
                    {
                        filterByRole.map((stfObj,ind) =>(
                        
                            <div key={ind} className="flex flex-col justify-between rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                                <div>
                                    <div className="flex justify-center items-center ">
                                        <img src={stfObj.userAvatar} className="h-64 w-64"/>
                                        
                                    </div>
                                    <h3 className="text-lg font-semibold text-gray-900">
                                    {stfObj.userFullname}
                                    <UserRole role ={`${stfObj.userRole}`}/>
                                    </h3>
                                    <p className="mt-2 text-sm text-gray-600">
                                        {stfObj.userEmail}
                                    </p>
                                </div>
                                <button className="mt-4 w-full rounded-lg bg-blue-300 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700" 
                                onClick={
                                    ()=>handleView(`${stfObj.userId}`)
                                    }>
                                View Profile &rarr;
                                </button>
                            </div>
                        
                        ))
                    }
            </div>

        <MyFooter/>
        </div>
    );
}