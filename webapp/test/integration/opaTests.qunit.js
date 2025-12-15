/* global QUnit */
QUnit.config.autostart = false;

sap.ui.require(["fiori/project1/test/integration/AllJourneys"
], function () {
	QUnit.start();
});
