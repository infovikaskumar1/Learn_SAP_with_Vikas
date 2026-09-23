//before - It executes before the default handler(CAPM Logic)
//after - It executes after the default handler (CAPM Logic)
//on - It completely overrides the default handler (CAPM Logic) - full override

const cds = require('@sap/cds');
const log = cds.log();

module.exports = cds.service.impl( async function () {

    const { Employees, EmployeeOrders } = this.entities;
    

    this.before('DELETE', 'Employees', (req) => {

        console.log('User ID:', req.user.id);
        const roles = req.user.roles || []; // fallback to empty array
        console.log('User Roles:', roles);
        
        if (!req.user.is('Admin')) {
            req.reject(403, 'Only admin can delete employees');
        }
    });

    try {
        this.on('READ', 'EmployeeS4hana', async (req) => {
            const service = cds.connect.to('ZEMPLOYEEMANAGE_SRV_02');    
            let result = (await service).run(req.query);
            return result;
        });
    } catch (error) {
        req.error('500', error.message);
    }

    // this.before('CREATE', 'Employees', (req) => {
    //     const data = req.data;
        
    //     //Before CREATE - Data Validation
    //     // if (!data.firstName) {
    //     //     req.reject(400, 'First name is mandatory');
    //     // } else if (!data.lastName) {
    //     //     req.reject(400, 'Last name is mandatory');
    //     // } else if (!data.email) {
    //     //     req.reject(400, 'Email is mandatory');
    //     // } else if (!data.phone) {
    //     //     req.reject(400, 'Mobile No. is mandatory');
    //     // }

    //      //Before CREATE -  Data filling
    //      //data.fullName = data.firstName + ' ' + data.lastName;

    //      //Before CREATE - Data filling
    //     // if (Array.isArray(data.empOrder)) {
    //     //     data.empOrder.forEach(oItem => {
    //     //         oItem.totalPrice = oItem.quantity * oItem.pricePerQuantity;
    //     //     });
    //     // }
    // });

    // this.before('UPDATE', 'Employees', (req) => {
    //     const data = req.data;
        
    //     //Before CREATE - Data Validation
    //     // if (!data.firstName) {
    //     //     req.reject(400, 'First name is mandatory');
    //     // } else if (!data.lastName) {
    //     //     req.reject(400, 'Last name is mandatory');
    //     // } else if (!data.email) {
    //     //     req.reject(400, 'Email is mandatory');
    //     // } else if (!data.phone) {
    //     //     req.reject(400, 'Mobile No. is mandatory');
    //     // }

    //      //Before CREATE -  Data filling
    //     // data.fullName = data.firstName + ' ' + data.lastName;

    //      //Before CREATE - Data filling
    //     // if (Array.isArray(data.empOrder)) {
    //     //     data.empOrder.forEach(oItem => {
    //     //         oItem.totalPrice = oItem.quantity * oItem.pricePerQuantity;
    //     //     });
    //     // }
    // });


    this.after('READ', 'Employees', (data) => {
        if (Array.isArray(data)) {
            data.forEach(oItem => {
                const oReceiveDate = new Date(oItem.joiningDate);
                const oSystemDate = new Date();
                // Calculate difference in milliseconds
                let diffInMs = Math.abs(oSystemDate - oReceiveDate);

                // Calculate difference in days
                let diffInDays = diffInMs / (1000 * 60 * 60 * 24);

                // Check if difference is more than 365 days
                if (diffInDays > 365) {
                    oItem.empType = 'Old';
                } else {
                    oItem.empType = 'New';
                }

            });

            log.debug("Debugging");
            log.info('Informational log');
            log.warn('Warning');
            log.error('Error occurred');
            
            return data;
        }
    });

    //async makes a function return a Promise
    //await makes a function wait for a Promise

    // this.on('READ', Employees, async (req) => {
       
    //     let isExpanded = false;
    //     if(req.query.SELECT.columns[1] && req.query.SELECT.columns[1].expand) {
    //         isExpanded = true;
    //     }
    //     const tx = cds.transaction(req);
    //     const result = await tx.run(
    //         req.data.ID ? SELECT.one.from(Employees).where({ ID: req.data.ID }) : SELECT.from(Employees)

    //     );

    //     if (isExpanded) {
    //         const aItems = await tx.run(
    //             SELECT.from(EmployeeOrders).where({ employee_ID: req.data.ID })
    //         );
    //         result.empOrder = aItems;
    //     }
       
    //     return result;
    // });

    // this.on('CREATE', Employees, async (req) => {
    //     const tx = cds.transaction(req);
    //     const data = req.data;

    //     // Create employee
    //     const employeeID = cds.utils.uuid();

    //     await tx.run(
    //         INSERT.into(Employees).entries({
    //             ID: employeeID,
    //             employeeid: data.employeeid,
    //             firstName: data.firstName,
    //             lastName: data.lastName,
    //             fullName: data.fullName,
    //             email: data.email,
    //             phone: data.phone,
    //             designation: data.designation,
    //             salary: data.salary,
    //             managerName: data.managerName,
    //             baseLocation: data.baseLocation,
    //             projectName: data.projectName,     
    //             joiningDate: data.joiningDate,
    //             empAddress_street: data.empAddress_street,
    //             empAddress_city: data.empAddress_city,
    //             empAddress_postalCode: data.empAddress_postalCode,
    //             empAddress_state: data.empAddress_state,
    //             empAddress_country: data.empAddress_country,
    //             panNo: data.panNo
    //         })
    //     );

    //     // Insert each order manually (if provided)
    //     if (data.empOrder && data.empOrder.length > 0) {
    //         const orderEntries = data.empOrder.map((order) =>
    //         ({
    //             ID: cds.utils.uuid(),
    //             orderID: order.orderID,
    //             name: order.name,
    //             description: order.description,
    //             quantity: order.quantity,
    //             pricePerQuantity: order.pricePerQuantity,
    //             totalPrice: order.totalPrice,
    //             currency: order.currency,
    //             orderDate: order.orderDate,
    //             shipAddress_street: order.shipAddress_street,
    //             shipAddress_city: order.shipAddress_city,
    //             shipAddress_postalCode: order.shipAddress_postalCode,
    //             shipAddress_state: order.shipAddress_state,
    //             shipAddress_country: order.shipAddress_country,
    //             employee_ID: employeeID  // foreign key to parent

    //         }));
    //         await tx.run(INSERT.into(EmployeeOrders).entries(orderEntries));
    //     }

    //     return {
    //         ID: employeeID,
    //         employeeId: data.employeeId,
    //         firstName: data.firstName,
    //         lastName: data.lastName,
    //         fullName: data.fullName,
    //         email: data.email,
    //         mobile: data.mobile,
    //         salary: data.salary,
    //         desigination: data.desigination,
    //         baseLocation: data.baseLocation,
    //         project: data.project,
    //         managerName: data.managerName,
    //         joiningDate: data.joiningDate,
    //         empAddress_street: data.empAddress_street,
    //         empAddress_city: data.empAddress_city,
    //         empAddress_postalCode: data.empAddress_postalCode,
    //         empAddress_state: data.empAddress_state,
    //         empAddress_country: data.empAddress_country,
    //         empOrder: data.empOrder ? data.empOrder : []
    //     };

    // });


    this.on('demoFunction', (req)=> {
        const { name } = req.data;
        //return req.data.name + " Kumar";
        return name + " Kumar";
    });

    this.on('getEmployeeCount', async (req)=> {
        const tx = cds.transaction(req);
        const result = await tx.run(
            SELECT.from(Employees)
        );
        return result.length;
    });

    this.on('getEmployeeByBaseLocation', async (req) => {
        const location = req.data.location;
        const tx = cds.transaction(req);
        const result = await tx.run(
            SELECT.from(Employees).where({ baseLocation: location })
        )
        return result;
    });

    this.on('changeLocation', async (req) => {
        let message = "";
        const {ID, location} = req.data;
        const tx = cds.transaction(req);
        const result = await tx.run(
            UPDATE(Employees).set({ baseLocation: location }).where({ ID: ID })
        )

        if (result === 0) {
            message = 'No record found or updated';
        } else {
            message = 'Updated Successfully';
        }

        return message;
    });

    this.on('salaryIncrease', async (req) => {
        const { ID, percentage } = req.data;

        const tx = cds.transaction(req);
        const result = await tx.run(
            SELECT.one.from(Employees).where({ ID: ID })
        )

        if (!result) {
            return "Employee not found";
        } else {
            const increasedSalary = result.salary * (percentage / 100);
            const newSalary = increasedSalary + Number(result.salary);
            await tx.run(
                UPDATE(Employees).set({ salary: newSalary }).where({ ID: ID })
            )

            return `Salary increased by ${percentage}%`;
        }

    });

});
