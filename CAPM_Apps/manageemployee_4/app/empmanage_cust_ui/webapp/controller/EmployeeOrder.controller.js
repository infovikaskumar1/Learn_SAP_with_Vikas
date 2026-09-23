sap.ui.define([
    'sap/ui/core/mvc/Controller',
    'sap/ui/model/json/JSONModel',
    'sap/m/MessageToast'
], function(Controller, JSONModel, MessageToast) {
    'use strict';
    return Controller.extend("com.sap.empmanagecustui.controller.EmployeeOrder", {
        onInit: function () {
            this.getRouter().getRoute("RouteEmployeeOrder").attachPatternMatched(this.onRouteMatch, this)
        },

        onRouteMatch: function (oArg) {
            this.sEmployeeID = oArg.getParameter("arguments").ID;
            this.orderTableBinding();
        },

        orderTableBinding: function () {
            let oJosnModel = new JSONModel({
                edit: false
            }),
                sEntity = "/Employees('" + this.sEmployeeID + "')",
                oModel = this.getOwnerComponent().getModel();
            this.getView().setModel(oJosnModel, "orderDet");
            let oBindContextModel = oModel.bindContext(sEntity, null, {
                $expand: "empOrder"
            });

            oBindContextModel.requestObject().then(data => {
                oJosnModel.setProperty("/order", data);
            }).catch(oError => {
                MessageToast.show(oError);
            });

            let olIstBinding = oModel.bindList("/EmployeeOrders", null, [], []);
            olIstBinding.requestContexts().then(function (aData) {
                oJosnModel.setProperty("/EmployeeOrdersContext", aData);
            }).catch(function (error) {
                MessageToast.show(oError);
            });
        },

        getRouter: function () {
            return sap.ui.core.UIComponent.getRouterFor(this);
        },

        onPressDeleteOrder: function (oEvent) {
            let oSelectedContext = oEvent.getSource().getBindingContext("orderDet");
            let oModel = this.getView().getModel("orderDet"),
                aEmployeeOrdersContext = oModel.getProperty("/EmployeeOrdersContext");
            let index = aEmployeeOrdersContext.findIndex( function (oItem) {
                return oItem.getObject().ID === oSelectedContext.getObject().ID;
            });

            let sGroupID = aEmployeeOrdersContext[index].getGroupId();
            aEmployeeOrdersContext[index].delete(sGroupID, true).then( function () {
                MessageToast.show("Order has been deleted");
                this.orderTableBinding()
            }.bind(this)).catch(function (oError) {
                MessageToast.show(oError);
            });
        },

        onPressEditEmployeesOrders: function () {
            let oModelOrderDetail =  this.getView().getModel("orderDet");
                oModelOrderDetail.setProperty("/edit", false);
            oModelOrderDetail.updateBindings();
        },

        onPressDisplayEmployeesOrders: function () {
            let oModelOrderDetail =  this.getView().getModel("orderDet");
                oModelOrderDetail.setProperty("/edit", true);
            oModelOrderDetail.updateBindings();   
        },

        onPressEditSave: function () {
            let oTable = this.byId("idTableEmployeeOrder"),
                aItems = oTable.getItems();
            let oModel = this.getView().getModel("orderDet"),
                aEmployeeOrdersContext = oModel.getProperty("/EmployeeOrdersContext"),
                aIndex = [],
                oModelMain = this.getView().getModel(),
                nIndex = 0;

            for(var i = 0; i<aItems.length; i++) {
                let index = aEmployeeOrdersContext.findIndex( function (oItem) {
                    return oItem.getObject().ID === aItems[i].getBindingContext("orderDet").getObject().ID;
                });
                aIndex.push(index);
            }

            aIndex.forEach( function (oItem) {
                let oContextByIndex = aEmployeeOrdersContext[oItem],
                    oItemData = aItems[nIndex].getBindingContext("orderDet").getObject();
                    oContextByIndex.setProperty("orderID", oItemData.orderID, "update");
                    oContextByIndex.setProperty("name", oItemData.name, "update");
                    oContextByIndex.setProperty("description", oItemData.description, "update");
                    oContextByIndex.setProperty("quantity", parseFloat(oItemData.quantity), "update");
                    oContextByIndex.setProperty("pricePerQuantity", parseFloat(oItemData.pricePerQuantity), "update");
                    nIndex = nIndex + 1;
            });

            oModelMain.submitBatch("update").then(function () {
                MessageToast.show("Order has been updated"); 
                this.orderTableBinding() 
            }.bind(this)).catch( function (oError) {
                MessageToast.show(oError);
            })
        }
    })
});