gdjs.Level_32_33Code = {};
gdjs.Level_32_33Code.localVariables = [];
gdjs.Level_32_33Code.idToCallbackMap = new Map();
gdjs.Level_32_33Code.GDwallObjects1= [];
gdjs.Level_32_33Code.GDwallObjects2= [];
gdjs.Level_32_33Code.GDplayerObjects1= [];
gdjs.Level_32_33Code.GDplayerObjects2= [];
gdjs.Level_32_33Code.GDThe_9595endObjects1= [];
gdjs.Level_32_33Code.GDThe_9595endObjects2= [];
gdjs.Level_32_33Code.GDobjectObjects1= [];
gdjs.Level_32_33Code.GDobjectObjects2= [];
gdjs.Level_32_33Code.GDNewSpriteObjects1= [];
gdjs.Level_32_33Code.GDNewSpriteObjects2= [];
gdjs.Level_32_33Code.GDMoney_9595txtObjects1= [];
gdjs.Level_32_33Code.GDMoney_9595txtObjects2= [];


gdjs.Level_32_33Code.mapOfGDgdjs_9546Level_959532_959533Code_9546GDplayerObjects1Objects = Hashtable.newFrom({"player": gdjs.Level_32_33Code.GDplayerObjects1});
gdjs.Level_32_33Code.mapOfGDgdjs_9546Level_959532_959533Code_9546GDobjectObjects1Objects = Hashtable.newFrom({"object": gdjs.Level_32_33Code.GDobjectObjects1});
gdjs.Level_32_33Code.asyncCallback13187732 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.Level_32_33Code.localVariables);
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "would you like to try again", false);
}
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Level !", false);
}
{runtimeScene.getGame().getVariables().getFromIndex(0).setNumber(0);
}
gdjs.Level_32_33Code.localVariables.length = 0;
}
gdjs.Level_32_33Code.idToCallbackMap.set(13187732, gdjs.Level_32_33Code.asyncCallback13187732);
gdjs.Level_32_33Code.eventsList0 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.Level_32_33Code.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(2), (runtimeScene) => (gdjs.Level_32_33Code.asyncCallback13187732(runtimeScene, asyncObjectsList)), 13187732, asyncObjectsList);
}
}

}


};gdjs.Level_32_33Code.mapOfGDgdjs_9546Level_959532_959533Code_9546GDplayerObjects1Objects = Hashtable.newFrom({"player": gdjs.Level_32_33Code.GDplayerObjects1});
gdjs.Level_32_33Code.mapOfGDgdjs_9546Level_959532_959533Code_9546GDThe_95959595endObjects1Objects = Hashtable.newFrom({"The_end": gdjs.Level_32_33Code.GDThe_9595endObjects1});
gdjs.Level_32_33Code.asyncCallback13189668 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.Level_32_33Code.localVariables);
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Game Lvl 2", false);
}
gdjs.Level_32_33Code.localVariables.length = 0;
}
gdjs.Level_32_33Code.idToCallbackMap.set(13189668, gdjs.Level_32_33Code.asyncCallback13189668);
gdjs.Level_32_33Code.eventsList1 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.Level_32_33Code.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(2), (runtimeScene) => (gdjs.Level_32_33Code.asyncCallback13189668(runtimeScene, asyncObjectsList)), 13189668, asyncObjectsList);
}
}

}


};gdjs.Level_32_33Code.mapOfGDgdjs_9546Level_959532_959533Code_9546GDwallObjects1Objects = Hashtable.newFrom({"wall": gdjs.Level_32_33Code.GDwallObjects1});
gdjs.Level_32_33Code.mapOfGDgdjs_9546Level_959532_959533Code_9546GDplayerObjects1Objects = Hashtable.newFrom({"player": gdjs.Level_32_33Code.GDplayerObjects1});
gdjs.Level_32_33Code.mapOfGDgdjs_9546Level_959532_959533Code_9546GDwallObjects1Objects = Hashtable.newFrom({"wall": gdjs.Level_32_33Code.GDwallObjects1});
gdjs.Level_32_33Code.mapOfGDgdjs_9546Level_959532_959533Code_9546GDplayerObjects1Objects = Hashtable.newFrom({"player": gdjs.Level_32_33Code.GDplayerObjects1});
gdjs.Level_32_33Code.mapOfGDgdjs_9546Level_959532_959533Code_9546GDNewSpriteObjects1Objects = Hashtable.newFrom({"NewSprite": gdjs.Level_32_33Code.GDNewSpriteObjects1});
gdjs.Level_32_33Code.eventsList2 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("object"), gdjs.Level_32_33Code.GDobjectObjects1);
gdjs.copyArray(runtimeScene.getObjects("player"), gdjs.Level_32_33Code.GDplayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Level_32_33Code.mapOfGDgdjs_9546Level_959532_959533Code_9546GDplayerObjects1Objects, gdjs.Level_32_33Code.mapOfGDgdjs_9546Level_959532_959533Code_9546GDobjectObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Level_32_33Code.GDplayerObjects1 */
{for(var i = 0, len = gdjs.Level_32_33Code.GDplayerObjects1.length ;i < len;++i) {
    gdjs.Level_32_33Code.GDplayerObjects1[i].deleteFromScene(runtimeScene);
}
}

{ //Subevents
gdjs.Level_32_33Code.eventsList0(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("The_end"), gdjs.Level_32_33Code.GDThe_9595endObjects1);
gdjs.copyArray(runtimeScene.getObjects("player"), gdjs.Level_32_33Code.GDplayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Level_32_33Code.mapOfGDgdjs_9546Level_959532_959533Code_9546GDplayerObjects1Objects, gdjs.Level_32_33Code.mapOfGDgdjs_9546Level_959532_959533Code_9546GDThe_95959595endObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "WINNER!", false);
}

{ //Subevents
gdjs.Level_32_33Code.eventsList1(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
{
}

}


{

gdjs.copyArray(runtimeScene.getObjects("player"), gdjs.Level_32_33Code.GDplayerObjects1);
gdjs.copyArray(runtimeScene.getObjects("wall"), gdjs.Level_32_33Code.GDwallObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Level_32_33Code.mapOfGDgdjs_9546Level_959532_959533Code_9546GDwallObjects1Objects, gdjs.Level_32_33Code.mapOfGDgdjs_9546Level_959532_959533Code_9546GDplayerObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Level_32_33Code.GDplayerObjects1 */
/* Reuse gdjs.Level_32_33Code.GDwallObjects1 */
{for(var i = 0, len = gdjs.Level_32_33Code.GDplayerObjects1.length ;i < len;++i) {
    gdjs.Level_32_33Code.GDplayerObjects1[i].separateFromObjectsList(gdjs.Level_32_33Code.mapOfGDgdjs_9546Level_959532_959533Code_9546GDwallObjects1Objects, false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite"), gdjs.Level_32_33Code.GDNewSpriteObjects1);
gdjs.copyArray(runtimeScene.getObjects("player"), gdjs.Level_32_33Code.GDplayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Level_32_33Code.mapOfGDgdjs_9546Level_959532_959533Code_9546GDplayerObjects1Objects, gdjs.Level_32_33Code.mapOfGDgdjs_9546Level_959532_959533Code_9546GDNewSpriteObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Money_txt"), gdjs.Level_32_33Code.GDMoney_9595txtObjects1);
/* Reuse gdjs.Level_32_33Code.GDNewSpriteObjects1 */
{runtimeScene.getGame().getVariables().getFromIndex(0).add(1);
}
{for(var i = 0, len = gdjs.Level_32_33Code.GDNewSpriteObjects1.length ;i < len;++i) {
    gdjs.Level_32_33Code.GDNewSpriteObjects1[i].deleteFromScene(runtimeScene);
}
}
{for(var i = 0, len = gdjs.Level_32_33Code.GDMoney_9595txtObjects1.length ;i < len;++i) {
    gdjs.Level_32_33Code.GDMoney_9595txtObjects1[i].getBehavior("Text").setText("Money: " + runtimeScene.getGame().getVariables().getFromIndex(0).getAsString());
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.areSceneAssetsLoaded(runtimeScene, "Level !");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "a");
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Level !", false);
}
}

}


};

gdjs.Level_32_33Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Level_32_33Code.GDwallObjects1.length = 0;
gdjs.Level_32_33Code.GDwallObjects2.length = 0;
gdjs.Level_32_33Code.GDplayerObjects1.length = 0;
gdjs.Level_32_33Code.GDplayerObjects2.length = 0;
gdjs.Level_32_33Code.GDThe_9595endObjects1.length = 0;
gdjs.Level_32_33Code.GDThe_9595endObjects2.length = 0;
gdjs.Level_32_33Code.GDobjectObjects1.length = 0;
gdjs.Level_32_33Code.GDobjectObjects2.length = 0;
gdjs.Level_32_33Code.GDNewSpriteObjects1.length = 0;
gdjs.Level_32_33Code.GDNewSpriteObjects2.length = 0;
gdjs.Level_32_33Code.GDMoney_9595txtObjects1.length = 0;
gdjs.Level_32_33Code.GDMoney_9595txtObjects2.length = 0;

gdjs.Level_32_33Code.eventsList2(runtimeScene);
gdjs.Level_32_33Code.GDwallObjects1.length = 0;
gdjs.Level_32_33Code.GDwallObjects2.length = 0;
gdjs.Level_32_33Code.GDplayerObjects1.length = 0;
gdjs.Level_32_33Code.GDplayerObjects2.length = 0;
gdjs.Level_32_33Code.GDThe_9595endObjects1.length = 0;
gdjs.Level_32_33Code.GDThe_9595endObjects2.length = 0;
gdjs.Level_32_33Code.GDobjectObjects1.length = 0;
gdjs.Level_32_33Code.GDobjectObjects2.length = 0;
gdjs.Level_32_33Code.GDNewSpriteObjects1.length = 0;
gdjs.Level_32_33Code.GDNewSpriteObjects2.length = 0;
gdjs.Level_32_33Code.GDMoney_9595txtObjects1.length = 0;
gdjs.Level_32_33Code.GDMoney_9595txtObjects2.length = 0;


return;

}

gdjs['Level_32_33Code'] = gdjs.Level_32_33Code;
