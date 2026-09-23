namespace emp.db;

using {
    cuid,
    managed
} from '@sap/cds/common';


// entity Employees {
//     key ID           : Integer;
//         firstName    : String(15);
//         lastName     : String(15);
//         fullName     : String(30);
//         email        : String(20);
//         phone        : String(10);
//         designation  : String(20);
//         salary       : Decimal(10, 2);
//         managerName   : String(30);
//         baseLocation : String(20);
//         projectName  : String(20);
//         joiningDate  : Date;
// }

// entity Employees {
//     key ID           : UUID;
//         employeeid   : Integer;
//         firstName    : String(15);
//         lastName     : String(15);
//         fullName     : String(30);
//         email        : String(20);
//         phone        : String(10);
//         designation  : String(20);
//         salary       : Decimal(10, 2);
//         managerName  : String(30);
//         baseLocation : String(20);
//         projectName  : String(20);
//         joiningDate  : Date;
// }

// entity Employees : cuid, managed {
//     employeeid   : Integer;
//     firstName    : String(15);
//     lastName     : String(15);
//     fullName     : String(30);
//     email        : String(20);
//     phone        : String(10);
//     designation  : String(20);
//     salary       : Decimal(10, 2);
//     managerName  : String(30);
//     baseLocation : String(20);
//     projectName  : String(20);
//     joiningDate  : Date;
//     //empAddress: Composition of one Address;
//     empAddress   : Address;
//}

// entity EmployeeOrders : cuid, managed {
//     orderID          : Integer;
//     name             : String(30);
//     description      : String(100);
//     quantity         : Integer;
//     pricePerQuantity : Decimal(10, 2);
//     totalPrice       : Decimal(10, 2);
//     currency         : String(3);
//     orderDate        : Date;
//     shipAddress      : Address;
// }

// type Address {
//     street     : String(100);
//     city       : String(50);
//     postalCode : String(10);
//     state      : String(50);
//     country    : String(20);
// }


// aspect Address {
//     street: String(100);
//     city: String(50);
//     postalCode: String(10);
//     state: String(50);
//     country: String(20);
// }

// entity Employees : cuid, managed {
//     employeeid   : Integer;
//     firstName    : String(15);
//     lastName     : String(15);
//     fullName     : String(30);
//     email        : String(20);
//     phone        : String(10);
//     designation  : String(20);
//     salary       : Decimal(10, 2);
//     managerName  : String(30);
//     baseLocation : String(20);
//     projectName  : String(20);
//     joiningDate  : Date;
//     empAddress   : Address;
//     empOrder: Association to many EmployeeOrders on ID = empOrder.empID // Unmanaged Association - One to many
// }

// entity EmployeeOrders : cuid, managed {
//     orderID          : Integer;
//     name             : String(30);
//     description      : String(100);
//     quantity         : Integer;
//     pricePerQuantity : Decimal(10, 2);
//     totalPrice       : Decimal(10, 2);
//     currency         : String(3);
//     orderDate        : Date;
//     shipAddress      : Address;
//     empID: UUID;
//     employee: Association to one Employees on empID = employee.ID // // Unmanaged Association - One to one

// }

// type Address {
//     street     : String(100);
//     city       : String(50);
//     postalCode : String(10);
//     state      : String(50);
//     country    : String(20);
// }


// entity Employees : cuid, managed {
//     employeeid   : Integer;
//     firstName    : String(15);
//     lastName     : String(15);
//     fullName     : String(30);
//     email        : String(20);
//     phone        : String(10);
//     designation  : String(20);
//     salary       : Decimal(10, 2);
//     managerName  : String(30);
//     baseLocation : String(20);
//     projectName  : String(20);
//     joiningDate  : Date;
//     empAddress   : Address;
//     empOrder:  Association to many EmployeeOrders on empOrder.employee = $self// Managed Association - One to many
// }

// entity EmployeeOrders : cuid, managed {
//     orderID          : Integer;
//     name             : String(30);
//     description      : String(100);
//     quantity         : Integer;
//     pricePerQuantity : Decimal(10, 2);
//     totalPrice       : Decimal(10, 2);
//     currency         : String(3);
//     orderDate        : Date;
//     shipAddress      : Address;
//     employee:  Association to one Employees // Managed Association - One to one

// }

// type Address {
//     street     : String(100);
//     city       : String(50);
//     postalCode : String(10);
//     state      : String(50);
//     country    : String(20);
// }


// entity Employees : cuid, managed {
//     employeeid   : Integer;
//     firstName    : String(15);
//     lastName     : String(15);
//     fullName     : String(30);
//     email        : String(20);
//     phone        : String(10);
//     designation  : String(20);
//     salary       : Decimal(10, 2);
//     managerName  : String(30);
//     baseLocation : String(20);
//     projectName  : String(20);
//     joiningDate  : Date;
//     empAddress   : Address;
//     empOrder: Composition of many EmployeeOrders on ID = empOrder.empID // Unmanaged Composition - One to many
// }

// entity EmployeeOrders : cuid, managed {
//     orderID          : Integer;
//     name             : String(30);
//     description      : String(100);
//     quantity         : Integer;
//     pricePerQuantity : Decimal(10, 2);
//     totalPrice       : Decimal(10, 2);
//     currency         : String(3);
//     orderDate        : Date;
//     shipAddress      : Address;
//     empID: UUID;
//     employee: Composition of one Employees on empID = employee.ID // Unmanaged Composition - One to one

// }

// type Address {
//     street     : String(100);
//     city       : String(50);
//     postalCode : String(10);
//     state      : String(50);
//     country    : String(20);
// }


// entity Employees : cuid, managed {
//     employeeid   : Integer;
//     firstName    : String(15);
//     lastName     : String(15);
//     fullName     : String(30);
//     email        : String(20);
//     phone        : String(10);
//     designation  : String(20);
//     salary       : Decimal(10, 2);
//     managerName  : String(30);
//     baseLocation : String(20);
//     projectName  : String(20);
//     joiningDate  : Date;
//     empAddress   : Address;
//     empOrder:  Composition of many EmployeeOrders on empOrder.employee = $self// Managed Composition - One to many
// }

// entity EmployeeOrders : cuid, managed {
//     orderID          : Integer;
//     name             : String(30);
//     description      : String(100);
//     quantity         : Integer;
//     pricePerQuantity : Decimal(10, 2);
//     totalPrice       : Decimal(10, 2);
//     currency         : String(3);
//     orderDate        : Date;
//     shipAddress      : Address;
//     employee:  Composition of one Employees // Managed Composition - One to one

// }

// type Address {
//     street     : String(100);
//     city       : String(50);
//     postalCode : String(10);
//     state      : String(50);
//     country    : String(20);
// }



entity Employees : cuid, managed {
    employeeid   : Integer;
    firstName    : String(15);
    lastName     : String(15);
    fullName     : String(30);
    email        : String(20);
    phone        : String(10);
    designation  : String(20);
    salary       : Decimal(10, 2);
    managerName  : String(30);
    baseLocation : String(20);
    projectName  : String(20);
    joiningDate  : Date;
    empAddress   : Address;
    empOrder:  Composition of many EmployeeOrders on empOrder.employee = $self// Managed Composition - One to many
}

entity EmployeeOrders : cuid, managed {
    orderID          : Integer;
    name             : String(30);
    description      : String(100);
    quantity         : Integer;
    pricePerQuantity : Decimal(10, 2);
    totalPrice       : Decimal(10, 2);
    currency         : String(3);
    orderDate        : Date;
    shipAddress      : Address;
    employee:  Association to one Employees // Managed Association - One to one

}

type Address {
    street     : String(100);
    city       : String(50);
    postalCode : String(10);
    state      : String(50);
    country    : String(20);
}