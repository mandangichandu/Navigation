sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("project5.controller.Nav1", {
        onNavBack: function() {
            history.go(-1);
    
        }
    });
});