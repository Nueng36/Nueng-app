import staff from "../data/users.json";
import MyMenu from "../components/menu";
import MyFooter from "../components/footer";

export default function Staff(){
    let title = "ทีมงานของเรา";
    return(
        
        <div>
        <MyMenu/>
        <h1>{title}</h1>
            {/* {การอ่ายข้อมูลจาก Object array ด้วย map Function } */}

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {/* {<!-- Card 1 -->} */}
                    {
                        staff.map((stfObj,ind) =>(
                        
                            <div key={ind} className="flex flex-col justify-between rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                                <div>
                                    <div className="flex justify-center items-center ">
                                        <img src={stfObj.userAvatar} className="h-64 w-64"/>
                                        
                                    </div>
                                    <h3 className="text-lg font-semibold text-gray-900">{stfObj.userFullname}</h3>
                                    <p className="mt-2 text-sm text-gray-600">
                                        {stfObj.userEmail}
                                    </p>
                                </div>
                                <button className="mt-4 w-full rounded-lg bg-blue-300 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">
                                View Profile
                                </button>
                            </div>
                        
                        ))
                    }
            </div>

        <MyFooter/>
        </div>
    );
}