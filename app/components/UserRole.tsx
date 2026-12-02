export default function UserRole({ role }){
    let content = '';
    if(role === 'administrator'){
        content = 'ADMIN';
    }else if (role === 'Supervisor'){
        content = 'STAFF';
    }else if (role ===  'coustomer'){
        content = 'CUSTOMER';
    }else{
        content = 'GUEST';
    }

    return (            
        <span className=" ms-2 inline-flex items-center rounded-md bg-blue-50 px-2 py-1 text-xs font-medium text-blue-700 ring-1 ring-inset ring-blue-700/10">
            {content}
        </span>
    )
}