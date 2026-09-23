sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast",
    "sap/m/MessageBox",
    "sap/ui/core/Fragment",
    'sap/ui/model/json/JSONModel'
], (Controller, MessageToast, MessageBox, Fragment, JSONModel) => {
    "use strict";

    return Controller.extend("com.sap.empmanagecustui.controller.Landing", {
        onInit() {
            this.getRouter().getRoute("RouteLanding").attachPatternMatched(this.onRouteMatch, this);
        },

        onPressDeleteEmp: function (oEvent) {
            let oBindingContext = oEvent.getSource().getBindingContext(),
                sGroupID = oBindingContext.getGroupId(),
                oModel = this.getView().getModel();

            oBindingContext.delete(sGroupID, true).then(function () {
                oModel.refresh();
                MessageToast.show("Employee has been deleted");
            }).catch(function (oError) {
                MessageToast.show(oError);
            });
        },

        onPressNavigate: function (oEvent) {
            let oBindingContext = oEvent.getSource().getBindingContext(),
                oProperties = oBindingContext.getObject();
            this.getRouter().navTo("RouteEmployeeOrder", {
                ID: oProperties.ID
            })
        },

        onPressEditEmps: function () {
            let oTable = this.byId("idTableEmp"),
                oSelectedItem = oTable.getSelectedItem(),
                oView = this.getView();
            if (oSelectedItem) {
                let oSelectedItemContext = oSelectedItem.getBindingContext();
                if (!this.editData) {
                    this.editData = Fragment.load({
                        name: 'com.sap.empmanagecustui.view.fragment.EmpEdit',
                        controller: this,
                        id: oView.getId()
                    }).then(function (ODialog) {
                        oView.addDependent(ODialog);
                        return ODialog;
                    }.bind(this));
                }

                this.editData.then(function (ODialog) {
                    ODialog.open();
                    let oForm = this.byId("idEmpUpdate");
                    oForm.setBindingContext(oSelectedItemContext);
                }.bind(this));
            } else {
                MessageBox.warning("Select row to update the record");
            }
        },

        onPressClose: function () {
            this.editData.then(function (ODialog) {
                ODialog.close();
            });
        },

        onPressUpdateEmp: function () {
            var oModel = this.getView().getModel();
            var sGroupID = oModel.getGroupId();
            oModel.submitBatch(sGroupID).then(function (data) {
                oModel.refresh();
                this.onPressClose();
                MessageToast.show("Employeee has been updated");
            }.bind(this)).catch(function (oError) {
                MessageBox.show(oError);
            });
        },

        onPressCreateEmps: function () {
            let oView = this.getView();
            oView.setModel(new JSONModel({
                employeeid: "",
                firstName: "",
                lastName: "",
                fullName: "",
                email: "",
                phone: "",
                salary: "",
                designation: "",
                baseLocation: "",
                managerName: "",
                orderItems: []
            }), "create");

            if (!this.createData) {
                this.createData = Fragment.load({
                    name: 'com.sap.empmanagecustui.view.fragment.EmpCreate',
                    controller: this,
                    id: oView.getId()
                }).then(function (ODialog) {
                    oView.addDependent(ODialog);
                    return ODialog;
                }.bind(this));
            }

            this.createData.then(function (ODialog) {
                ODialog.open();
            }.bind(this));
        },

        onPressDeleteOrderCreate: function (oEvent) {
            let oCreateModel = this.getView().getModel("create"),
                index = this.byId("idTableEmpOrder").indexOfItem(oEvent.getSource().getParent());
            oCreateModel.getData().orderItems.splice(index, 1);
            oCreateModel.updateBindings();
        },

        onPressAddOrder: function () {
            let oCreateModel = this.getView().getModel("create"),
                oData = oCreateModel.getData(),
                bResult = true;

            bResult = oData.orderItems.every(function (oItem) {
                return oItem.orderID && oItem.name && oItem.description && oItem.quantity && oItem.pricePerQuantity
            });

            if (bResult) {
                oData.orderItems.push({
                    orderID: "",
                    name: "",
                    description: "",
                    quantity: "",
                    pricePerQuantity: "",
                    totalPrice: ""
                });
                oCreateModel.updateBindings();
            } else {
                MessageBox.warning("Please fill the value");
            }
        },

        onPressCloseSave: function () {
            this.createData.then(function (ODialog) {
                ODialog.close();
            });
        },

        onPressSaveCsutomers: function () {
            let oModel = this.getView().getModel(),
                oTable = this.byId("idTableEmp"),
                oBinding = oTable.getBinding("items"),
                sGroupID = oModel.getGroupId(),
                oCreateModel = this.getView().getModel("create"),
                oModelData = oCreateModel.getData();

            if (oModelData.employeeid && oModelData.firstName && oModelData.lastName && oModelData.email && oModelData.phone && oModelData.salary && oModelData.designation && oModelData.baseLocation && oModelData.managerName && oModelData.orderItems.length) {
                
                let bResult = oModelData.orderItems.every(function (oItem) {
                    return oItem.orderID && oItem.name && oItem.description && oItem.quantity && oItem.pricePerQuantity
                });

                if (true) {
                    oBinding.create({
                        employeeid: oModelData.employeeid,
                        firstName: oModelData.firstName,
                        lastName: oModelData.lastName,
                        fullName: oModelData.fullName,
                        email: oModelData.email,
                        phone: oModelData.phone,
                        salary: parseFloat(oModelData.salary),
                        designation: oModelData.designation,
                        baseLocation: oModelData.baseLocation,
                        managerName: oModelData.managerName,
                        empOrder: this.getOrders(oModelData.orderItems)
                    });
                    oModel.submitBatch(sGroupID).then(function () {
                        oModel.refresh();
                        MessageToast.show("Employee has been created");
                        this.onPressCloseSave();
                    }.bind(this)).catch(function (oError) {
                        MessageToast.show(oError);
                    });
                } else {
                    MessageBox.warning("Please fill all the mandatory fields");
                }
            } else {
                MessageBox.warning("Please fill all the mandatory fields");
            }
        },

        getOrders: function (orderItems) {
            let aItem = [];
            orderItems.forEach(function (oItem) {
                aItem.push({
                    orderID: oItem.orderID,
                    name: oItem.name,
                    description: oItem.description,
                    quantity: Number(oItem.quantity),
                    pricePerQuantity: parseFloat(oItem.pricePerQuantity),
                    totalPrice: parseFloat(oItem.totalPrice)
                });
            });
            return aItem;
        },

        onChangepricePerQuantity: function (oEvent) {
            var oContext = oEvent.getSource().getBindingContext("create");
            var finalPrice = Number(oContext.getObject().quantity) * parseFloat(oContext.getObject().pricePerQuantity); 
            oContext.getModel().setProperty(oContext.getPath() + "/totalPrice", finalPrice.toString());
        },

        onChangeFirstName: function() {
            var oModel = this.getView().getModel("create");
            var sFullName = oModel.getProperty('/firstName') + " " + oModel.getProperty('/lastName'); 
            oModel.setProperty("/fullName", sFullName);
        },

        onChangeLastName: function() {
            var oModel = this.getView().getModel("create");
            var sFullName = oModel.getProperty('/firstName') + " " + oModel.getProperty('/lastName'); 
            oModel.setProperty("/fullName", sFullName);
        },

        onRouteMatch: function (oArg) {

        },

        getRouter: function () {
            return sap.ui.core.UIComponent.getRouterFor(this);
        }
    });
});