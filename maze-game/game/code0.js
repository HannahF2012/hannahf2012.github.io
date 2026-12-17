gdjs.Starter_32pageCode = {};
gdjs.Starter_32pageCode.localVariables = [];
gdjs.Starter_32pageCode.idToCallbackMap = new Map();
gdjs.Starter_32pageCode.GDNewSpriteObjects1= [];
gdjs.Starter_32pageCode.GDNewSpriteObjects2= [];
gdjs.Starter_32pageCode.GDUnnamedObjects1= [];
gdjs.Starter_32pageCode.GDUnnamedObjects2= [];
gdjs.Starter_32pageCode.GDNewTextObjects1= [];
gdjs.Starter_32pageCode.GDNewTextObjects2= [];


gdjs.Starter_32pageCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "a");
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Level !", false);
}
}

}


};

gdjs.Starter_32pageCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Starter_32pageCode.GDNewSpriteObjects1.length = 0;
gdjs.Starter_32pageCode.GDNewSpriteObjects2.length = 0;
gdjs.Starter_32pageCode.GDUnnamedObjects1.length = 0;
gdjs.Starter_32pageCode.GDUnnamedObjects2.length = 0;
gdjs.Starter_32pageCode.GDNewTextObjects1.length = 0;
gdjs.Starter_32pageCode.GDNewTextObjects2.length = 0;

gdjs.Starter_32pageCode.eventsList0(runtimeScene);
gdjs.Starter_32pageCode.GDNewSpriteObjects1.length = 0;
gdjs.Starter_32pageCode.GDNewSpriteObjects2.length = 0;
gdjs.Starter_32pageCode.GDUnnamedObjects1.length = 0;
gdjs.Starter_32pageCode.GDUnnamedObjects2.length = 0;
gdjs.Starter_32pageCode.GDNewTextObjects1.length = 0;
gdjs.Starter_32pageCode.GDNewTextObjects2.length = 0;


return;

}

gdjs['Starter_32pageCode'] = gdjs.Starter_32pageCode;
