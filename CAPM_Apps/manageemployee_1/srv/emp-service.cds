using { employee.db as emp} from '../db/emp-schema';


service EmployeeService @(path: '/manageemployee'){
    entity Employees as projection on emp.Employees;
    entity EmployeeOrders as projection on emp.EmployeeOrders;
}
