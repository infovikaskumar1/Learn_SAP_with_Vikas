using { employee.db as emp} from '../db/emp-schema';
using {ZEMPLOYEEMANAGE_SRV_02 as external} from './external/ZEMPLOYEEMANAGE_SRV_02';

service EmployeeService @(path: '/manageemployee'){
    entity Employees as projection on emp.Employees;
    entity EmployeeOrders as projection on emp.EmployeeOrders;

    function demoFunction(name: String(10)) returns String;
    function getEmployeeCount() returns Integer;
    function getEmployeeByBaseLocation(location: String(15)) returns array of Employees;

    action changeLocation(ID: UUID, location: String(15)) returns String;
    action salaryIncrease(ID: UUID, percentage: Integer) returns String;

    entity EmployeeS4hana as projection on external.EmployeeSet {
        key Id as employeeID,
        Name,
        Email,
        Phoneno as Mobile,
        Location,
        Managername
    }
}

// annotate EmployeeService.Employees with @odata.draft.enabled;

// annotate EmployeeService.Employees with {
//   @readonly fullName  
// }

// annotate EmployeeService.EmployeeOrders with {
//   @readonly totalPrice  
// }
