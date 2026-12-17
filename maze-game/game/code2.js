gdjs.WINNER_33Code = {};
gdjs.WINNER_33Code.localVariables = [];
gdjs.WINNER_33Code.idToCallbackMap = new Map();
gdjs.WINNER_33Code.GDWinnerObjects1= [];
gdjs.WINNER_33Code.GDWinnerObjects2= [];
gdjs.WINNER_33Code.GDNewSpriteObjects1= [];
gdjs.WINNER_33Code.GDNewSpriteObjects2= [];


gdjs.WINNER_33Code.asyncCallback13536844 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.WINNER_33Code.localVariables);
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Game Lvl 2", false);
}
gdjs.WINNER_33Code.localVariables.length = 0;
}
gdjs.WINNER_33Code.idToCallbackMap.set(13536844, gdjs.WINNER_33Code.asyncCallback13536844);
gdjs.WINNER_33Code.eventsList0 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.WINNER_33Code.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(2), (runtimeScene) => (gdjs.WINNER_33Code.asyncCallback13536844(runtimeScene, asyncObjectsList)), 13536844, asyncObjectsList);
}
}

}


};gdjs.WINNER_33Code.eventsList1 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {

{ //Subevents
gdjs.WINNER_33Code.eventsList0(runtimeScene);} //End of subevents
}

}


};

gdjs.WINNER_33Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.WINNER_33Code.GDWinnerObjects1.length = 0;
gdjs.WINNER_33Code.GDWinnerObjects2.length = 0;
gdjs.WINNER_33Code.GDNewSpriteObjects1.length = 0;
gdjs.WINNER_33Code.GDNewSpriteObjects2.length = 0;

gdjs.WINNER_33Code.eventsList1(runtimeScene);
gdjs.WINNER_33Code.GDWinnerObjects1.length = 0;
gdjs.WINNER_33Code.GDWinnerObjects2.length = 0;
gdjs.WINNER_33Code.GDNewSpriteObjects1.length = 0;
gdjs.WINNER_33Code.GDNewSpriteObjects2.length = 0;


return;

}

gdjs['WINNER_33Code'] = gdjs.WINNER_33Code;
