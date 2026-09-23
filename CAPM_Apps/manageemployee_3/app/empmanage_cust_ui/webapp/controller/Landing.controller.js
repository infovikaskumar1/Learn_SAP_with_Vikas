sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast"
], (Controller, MessageToast) => {
    "use strict";

    return Controller.extend("com.sap.empmanagecustui.controller.Landing", {
        onInit() {
        },

        onPressDeleteCustomer: function (oEvent) {

            debugger;
            let oBindingContext = oEvent.getSource().getBindingContext(),
                sGroupID = oBindingContext.getGroupId(),
                oModel = this.getView().getModel();

            oBindingContext.delete(sGroupID, true).then(function () {
                oModel.refresh();
                MessageToast.show("Customer has been deleted");
            }).catch(function (oError) {
                MessageToast.show(oError);
            });
        },
    });
});