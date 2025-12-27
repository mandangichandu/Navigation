sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("project5.controller.view5", {
        onNavigate: function() {
            this.getOwnerComponent().getRouter().navTo("Nav1");
        }
    });
});