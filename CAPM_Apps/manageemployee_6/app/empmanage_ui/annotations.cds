using EmployeeService as service from '../../srv/emp-service';
annotate service.Employees with @(
    UI.SelectionFields: [
        
        employeeid,
        firstName,
        lastName,
        baseLocation,
        managerName,
        joiningDate,
        empAddress_city,
        empAddress_state,
        empAddress_country
    ],

    UI.HeaderInfo                : {
        TypeName      : 'Employee',
        TypeNamePlural: 'Employees',
        
        Title         : {
            $Type: 'UI.DataField',
            Value: employeeid,
        },
        
        Description   : {Value: fullName },

        ImageUrl      : 'sap-icon://alert',
    },

    UI.LineItem                  : [
        {
            $Type: 'UI.DataField',
            Value: employeeid,
        },
        {
            $Type: 'UI.DataField',
            Label: '{i18n>FullName}',
            Value: fullName,
        },
        {
            $Type: 'UI.DataField',
            Label: 'Email',
            Value: email,
        },
        {
            $Type: 'UI.DataField',
            Label: 'Mobile No.',
            Value: phone,
        },

        {
            $Type: 'UI.DataField',
            Label: 'Emp Type',
            Value: empType,
        },

        {
            $Type: 'UI.DataField',
            Label: 'Salary',
            Value: salary,
        },
        {
            $Type: 'UI.DataField',
            Label: 'Desigination',
            Value: designation,
        },
        {
            $Type: 'UI.DataField',
            Value: joiningDate,
        },
        {
            $Type: 'UI.DataField',
            Label: 'Project',
            Value: projectName,
        },
        {
            $Type: 'UI.DataField',
            Value: baseLocation,
        },
        {
            $Type: 'UI.DataField',
            Value: managerName,
        }
    ],

    UI.HeaderFacets              : [
        {
            ID    : 'idJoining',
            $Type : 'UI.ReferenceFacet',
            Target: '@UI.DataPoint#joiningDateHF'
        },
        {
            ID    : 'idEmpType',
            $Type : 'UI.ReferenceFacet',
            Target: '@UI.DataPoint#empTypeHF'
        },
        {
            ID    : 'idBaseLoc',
            $Type : 'UI.ReferenceFacet',
            Target: '@UI.DataPoint#BaseLocHF'
        },
        {
            ID    : 'idDesigination',
            $Type : 'UI.ReferenceFacet',
            Target: '@UI.DataPoint#desiginationHF'
        },
        {
            ID    : 'idManagerName',
            $Type : 'UI.ReferenceFacet',
            Target: '@UI.DataPoint#managerNameHF'
        }
    ],

    UI.DataPoint #joiningDateHF  : {
        $Type: 'UI.DataPointType',
        Value: joiningDate,
        Title: 'Joining Date'
    },
    UI.DataPoint #empTypeHF      : {
        $Type: 'UI.DataPointType',
        Value: empType,
        Title: 'Employee Type'
    },
    UI.DataPoint #BaseLocHF      : {
        $Type: 'UI.DataPointType',
        Value: baseLocation,
        Title: 'Base Location'
    },
    UI.DataPoint #desiginationHF : {
        $Type: 'UI.DataPointType',
        Value: designation,
        Title: 'Desigination'
    },
    UI.DataPoint #managerNameHF  : {
        $Type: 'UI.DataPointType',
        Value: managerName,
        Title: 'Manager Name'
    },


    UI.Facets                    : [

    {
        $Type : 'UI.ReferenceFacet',
        ID    : 'idGenInfo',
        Label : 'General Information',
        Target: '@UI.FieldGroup#GenInfoFacet',
    },
    {
        $Type: 'UI.ReferenceFacet',
        ID: 'idEmpOrder',
        Label: 'Order',
        Target : 'empOrder/@UI.LineItem#empOrderFacet',
    }

    ],


    UI.FieldGroup #GenInfoFacet: {
        $Type: 'UI.FieldGroupType',
        Data : [
            {
                $Type: 'UI.DataField',
                Value: employeeid,
            },
            {
                $Type: 'UI.DataField',
                Value: firstName,
            },
            {
                $Type: 'UI.DataField',
                Value: lastName,
            },
            {
                $Type: 'UI.DataField',
                Label: 'Full Name',
                Value: fullName,
            },
            {
                $Type: 'UI.DataField',
                Label: 'Email',
                Value: email,
            },
            {
                $Type: 'UI.DataField',
                Label: 'Mobile',
                Value: phone,
            },
            {
                $Type: 'UI.DataField',
                Label: 'Salary',
                Value: salary,
            },
            {
                $Type: 'UI.DataField',
                Label: 'Desigination',
                Value: designation,
            },
            {
                $Type: 'UI.DataField',
                Value: baseLocation,
            },
            {
                $Type: 'UI.DataField',
                Label: 'Project',
                Value: projectName,
            },
            {
                $Type: 'UI.DataField',
                Value: managerName,
            },
            {
                $Type: 'UI.DataField',
                Value: joiningDate,
            },
            {
                $Type: 'UI.DataField',
                Label: 'Employee Type',
                Value: empType,
            },
            {
                $Type: 'UI.DataField',
                Value: empAddress_street,
            },
            {
                $Type: 'UI.DataField',
                Value: empAddress_city,
            },
            {
                $Type: 'UI.DataField',
                Value: empAddress_postalCode,
            },
            {
                $Type: 'UI.DataField',
                Value: empAddress_state,
            },
            {
                $Type: 'UI.DataField',
                Value: empAddress_country,
            }
        ]
    }
    
);

annotate service.EmployeeOrders with @(
    UI.LineItem #empOrderFacet: [
        {
            $Type : 'UI.DataField',
            Value : orderID,
            Label : 'Order ID'
        },
        {
            $Type : 'UI.DataField',
            Value : name,
            Label : 'Name'
        },
        {
            $Type : 'UI.DataField',
            Value : description,
            Label : 'Description'
        },
        {
            $Type : 'UI.DataField',
            Value : quantity,
            Label : 'Quantity'
        },
        {
            $Type : 'UI.DataField',
            Value : pricePerQuantity,
            Label : 'Price per Qty.'
        },
        {
            $Type : 'UI.DataField',
            Value : totalPrice,
            Label : 'Total Price'
        },
        {
            $Type : 'UI.DataField',
            Value : currency,
            Label : 'Currency'
        },
        {
            $Type : 'UI.DataField',
            Value : orderDate,
            Label : 'Order Date'
        },
        {
            $Type : 'UI.DataField',
            Value : shipAddress_postalCode,
        },
        {
            $Type : 'UI.DataField',
            Value : shipAddress_street,
        },
        {
            $Type : 'UI.DataField',
            Value : shipAddress_city,
        },
        {
            $Type : 'UI.DataField',
            Value : shipAddress_state,
        },
        {
            $Type : 'UI.DataField',
            Value : shipAddress_country,
        }
    ],
    UI.Facets: [
        {
            $Type: 'UI.ReferenceFacet',
            ID: 'idEmpOrder',
            Label: 'General Information',
            Target: '@UI.FieldGroup#empOrderFacet'
        }

    ],

    UI.FieldGroup #empOrderFacet: {
        $Type: 'UI.FieldGroupType',
        Data : [
            {
            $Type : 'UI.DataField',
            Value : orderID,
            Label : 'Order ID'
        },
        {
            $Type : 'UI.DataField',
            Value : name,
            Label : 'Name'
        },
        {
            $Type : 'UI.DataField',
            Value : description,
            Label : 'Description'
        },
        {
            $Type : 'UI.DataField',
            Value : quantity,
            Label : 'Quantity'
        },
        {
            $Type : 'UI.DataField',
            Value : pricePerQuantity,
            Label : 'Price per Qty.'
        },
        {
            $Type : 'UI.DataField',
            Value : totalPrice,
            Label : 'Total Price'
        },
        {
            $Type : 'UI.DataField',
            Value : currency,
            Label : 'Currency'
        },
        {
            $Type : 'UI.DataField',
            Value : orderDate,
            Label : 'Order Date'
        },
        {
            $Type : 'UI.DataField',
            Value : shipAddress_postalCode,
        },
        {
            $Type : 'UI.DataField',
            Value : shipAddress_street,
        },
        {
            $Type : 'UI.DataField',
            Value : shipAddress_city,
        },
        {
            $Type : 'UI.DataField',
            Value : shipAddress_state,
        },
        {
            $Type : 'UI.DataField',
            Value : shipAddress_country,
        }
        ]
    }

);


annotate service.Employees with {
    employeeid @Common.Label : '{i18n>EmployeeId}'
};

annotate service.Employees with {
    firstName @Common.Label : '{i18n>FirstName}'
};

annotate service.Employees with {
    lastName @Common.Label : 'Last Name'
};

annotate service.Employees with {
    baseLocation @Common.Label : 'Base Location'
};
annotate service.Employees with {
    managerName @Common.Label : 'Manager Name'
};
annotate service.Employees with {
    joiningDate @Common.Label : 'Joining Date'
};

annotate service.Employees : empAddress.city with @Common.Label: 'City';
annotate service.Employees : empAddress.state with @Common.Label: 'State';
annotate service.Employees : empAddress.country with @Common.Label: 'Country';
annotate service.Employees : empAddress.street with @Common.Label: 'Street';
annotate service.Employees : empAddress.postalCode with @Common.Label: 'Postal Code';


annotate service.EmployeeOrders : shipAddress.street with @Common.Label: 'Street';
annotate service.EmployeeOrders : shipAddress.city with @Common.Label: 'City';
annotate service.EmployeeOrders : shipAddress.postalCode with @Common.Label: 'Postal Code';
annotate service.EmployeeOrders : shipAddress.state with @Common.Label: 'State';
annotate service.EmployeeOrders : shipAddress.country with @Common.Label: 'Country';

