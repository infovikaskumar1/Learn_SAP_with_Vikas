using { emp.db as emp} from '../db/emp-schema';


// service EmployeeService{
//     entity Employees as projection on emp.Employees
// }

service EmployeeService @(path: '/manageemployee'){
    entity Employees as projection on emp.Employees
    entity EmployeeOrders as projection on emp.EmployeeOrders
}

// service EmployeeService @(path: '/manageemployee'){
//     @readonly entity Employees as projection on emp.Employees
// }

// service EmployeeService @(path: '/manageemployee'){
//     entity Employees as projection on emp.Employees {
//         ID,firstName,lastName, fullName
//     }
// }

// service EmployeeService @(path: '/manageemployee'){
//     entity Employees as projection on emp.Employees excluding {
//         projectName, joiningDate
//     }
// }

// service EmployeeService @(path: '/manageemployee'){
//     entity Employees as projection on emp.Employees {
//         *
//     } where ID = 102
// }

// service EmployeeService @(path: '/manageemployee'){
//     entity Employees as projection on emp.Employees {
//         *,
//         email as emailAddress,
//         phone as phoneNumber
//     }
// }

// service EmployeeService @(path: '/manageemployee'){
//     entity Employees as projection on emp.Employees {
//         email as emailAddress,
//         phone as phoneNumber,
//         ID,
//         joiningDate
//     }
// }


