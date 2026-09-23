sap.ui.require(
    [
        'sap/fe/test/JourneyRunner',
        'com/sap/empmanageui/test/integration/FirstJourney',
		'com/sap/empmanageui/test/integration/pages/EmployeesList',
		'com/sap/empmanageui/test/integration/pages/EmployeesObjectPage',
		'com/sap/empmanageui/test/integration/pages/EmployeeOrdersObjectPage'
    ],
    function(JourneyRunner, opaJourney, EmployeesList, EmployeesObjectPage, EmployeeOrdersObjectPage) {
        'use strict';
        var JourneyRunner = new JourneyRunner({
            // start index.html in web folder
            launchUrl: sap.ui.require.toUrl('com/sap/empmanageui') + '/index.html'
        });

       
        JourneyRunner.run(
            {
                pages: { 
					onTheEmployeesList: EmployeesList,
					onTheEmployeesObjectPage: EmployeesObjectPage,
					onTheEmployeeOrdersObjectPage: EmployeeOrdersObjectPage
                }
            },
            opaJourney.run
        );
    }
);