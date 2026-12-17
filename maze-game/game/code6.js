gdjs.Game_32Lvl_322Code = {};
gdjs.Game_32Lvl_322Code.localVariables = [];
gdjs.Game_32Lvl_322Code.idToCallbackMap = new Map();
gdjs.Game_32Lvl_322Code.GDPlayerObjects1= [];
gdjs.Game_32Lvl_322Code.GDPlayerObjects2= [];
gdjs.Game_32Lvl_322Code.GDPlant_9595ObstacleObjects1= [];
gdjs.Game_32Lvl_322Code.GDPlant_9595ObstacleObjects2= [];
gdjs.Game_32Lvl_322Code.GDWall_9595ObstacleObjects1= [];
gdjs.Game_32Lvl_322Code.GDWall_9595ObstacleObjects2= [];
gdjs.Game_32Lvl_322Code.GDNewSpriteObjects1= [];
gdjs.Game_32Lvl_322Code.GDNewSpriteObjects2= [];
gdjs.Game_32Lvl_322Code.GDCoinObjects1= [];
gdjs.Game_32Lvl_322Code.GDCoinObjects2= [];
gdjs.Game_32Lvl_322Code.GDclosed_9595off_9595partObjects1= [];
gdjs.Game_32Lvl_322Code.GDclosed_9595off_9595partObjects2= [];
gdjs.Game_32Lvl_322Code.GDmoney2Objects1= [];
gdjs.Game_32Lvl_322Code.GDmoney2Objects2= [];
gdjs.Game_32Lvl_322Code.GDNewSprite2Objects1= [];
gdjs.Game_32Lvl_322Code.GDNewSprite2Objects2= [];
gdjs.Game_32Lvl_322Code.GDNewSprite3Objects1= [];
gdjs.Game_32Lvl_322Code.GDNewSprite3Objects2= [];
gdjs.Game_32Lvl_322Code.GDBarrierObjects1= [];
gdjs.Game_32Lvl_322Code.GDBarrierObjects2= [];


gdjs.Game_32Lvl_322Code.mapOfGDgdjs_9546Game_959532Lvl_9595322Code_9546GDPlant_95959595ObstacleObjects1Objects = Hashtable.newFrom({"Plant_Obstacle": gdjs.Game_32Lvl_322Code.GDPlant_9595ObstacleObjects1});
gdjs.Game_32Lvl_322Code.mapOfGDgdjs_9546Game_959532Lvl_9595322Code_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Game_32Lvl_322Code.GDPlayerObjects1});
gdjs.Game_32Lvl_322Code.mapOfGDgdjs_9546Game_959532Lvl_9595322Code_9546GDPlant_95959595ObstacleObjects1Objects = Hashtable.newFrom({"Plant_Obstacle": gdjs.Game_32Lvl_322Code.GDPlant_9595ObstacleObjects1});
gdjs.Game_32Lvl_322Code.mapOfGDgdjs_9546Game_959532Lvl_9595322Code_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Game_32Lvl_322Code.GDPlayerObjects1});
gdjs.Game_32Lvl_322Code.mapOfGDgdjs_9546Game_959532Lvl_9595322Code_9546GDNewSpriteObjects1Objects = Hashtable.newFrom({"NewSprite": gdjs.Game_32Lvl_322Code.GDNewSpriteObjects1});
gdjs.Game_32Lvl_322Code.mapOfGDgdjs_9546Game_959532Lvl_9595322Code_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Game_32Lvl_322Code.GDPlayerObjects1});
gdjs.Game_32Lvl_322Code.mapOfGDgdjs_9546Game_959532Lvl_9595322Code_9546GDCoinObjects1Objects = Hashtable.newFrom({"Coin": gdjs.Game_32Lvl_322Code.GDCoinObjects1});
gdjs.Game_32Lvl_322Code.mapOfGDgdjs_9546Game_959532Lvl_9595322Code_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Game_32Lvl_322Code.GDPlayerObjects1});
gdjs.Game_32Lvl_322Code.mapOfGDgdjs_9546Game_959532Lvl_9595322Code_9546GDBarrierObjects1Objects = Hashtable.newFrom({"Barrier": gdjs.Game_32Lvl_322Code.GDBarrierObjects1});
gdjs.Game_32Lvl_322Code.mapOfGDgdjs_9546Game_959532Lvl_9595322Code_9546GDBarrierObjects1Objects = Hashtable.newFrom({"Barrier": gdjs.Game_32Lvl_322Code.GDBarrierObjects1});
gdjs.Game_32Lvl_322Code.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Plant_Obstacle"), gdjs.Game_32Lvl_322Code.GDPlant_9595ObstacleObjects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Game_32Lvl_322Code.GDPlayerObjects1);
{for(var i = 0, len = gdjs.Game_32Lvl_322Code.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Game_32Lvl_322Code.GDPlayerObjects1[i].separateFromObjectsList(gdjs.Game_32Lvl_322Code.mapOfGDgdjs_9546Game_959532Lvl_9595322Code_9546GDPlant_95959595ObstacleObjects1Objects, false);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Barrier"), gdjs.Game_32Lvl_322Code.GDBarrierObjects1);
{runtimeScene.getScene().getVariables().getFromIndex(0).setNumber(5);
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "Player.Countdown");
}
{runtimeScene.getGame().getVariables().getFromIndex(0).setNumber(0);
}
{for(var i = 0, len = gdjs.Game_32Lvl_322Code.GDBarrierObjects1.length ;i < len;++i) {
    gdjs.Game_32Lvl_322Code.GDBarrierObjects1[i].hide();
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Plant_Obstacle"), gdjs.Game_32Lvl_322Code.GDPlant_9595ObstacleObjects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Game_32Lvl_322Code.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Game_32Lvl_322Code.mapOfGDgdjs_9546Game_959532Lvl_9595322Code_9546GDPlayerObjects1Objects, gdjs.Game_32Lvl_322Code.mapOfGDgdjs_9546Game_959532Lvl_9595322Code_9546GDPlant_95959595ObstacleObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Game_32Lvl_322Code.GDPlayerObjects1 */
{runtimeScene.getScene().getVariables().getFromIndex(0).setNumber(0);
}
{for(var i = 0, len = gdjs.Game_32Lvl_322Code.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Game_32Lvl_322Code.GDPlayerObjects1[i].deleteFromScene(runtimeScene);
}
}
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Game Lvl 2", false);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 0);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Game_32Lvl_322Code.GDPlayerObjects1);
{for(var i = 0, len = gdjs.Game_32Lvl_322Code.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Game_32Lvl_322Code.GDPlayerObjects1[i].deleteFromScene(runtimeScene);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(0).setNumber(5);
}
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Die Scene", false);
}
}

}


{


let isConditionTrue_0 = false;
{
{gdjs.evtTools.camera.setCameraZoom(runtimeScene, 0.5, "", 0.1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite"), gdjs.Game_32Lvl_322Code.GDNewSpriteObjects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Game_32Lvl_322Code.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Game_32Lvl_322Code.mapOfGDgdjs_9546Game_959532Lvl_9595322Code_9546GDPlayerObjects1Objects, gdjs.Game_32Lvl_322Code.mapOfGDgdjs_9546Game_959532Lvl_9595322Code_9546GDNewSpriteObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Winner!", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Coin"), gdjs.Game_32Lvl_322Code.GDCoinObjects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Game_32Lvl_322Code.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Game_32Lvl_322Code.mapOfGDgdjs_9546Game_959532Lvl_9595322Code_9546GDPlayerObjects1Objects, gdjs.Game_32Lvl_322Code.mapOfGDgdjs_9546Game_959532Lvl_9595322Code_9546GDCoinObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Game_32Lvl_322Code.GDCoinObjects1 */
gdjs.copyArray(runtimeScene.getObjects("money2"), gdjs.Game_32Lvl_322Code.GDmoney2Objects1);
{runtimeScene.getGame().getVariables().getFromIndex(0).add(1);
}
{for(var i = 0, len = gdjs.Game_32Lvl_322Code.GDCoinObjects1.length ;i < len;++i) {
    gdjs.Game_32Lvl_322Code.GDCoinObjects1[i].deleteFromScene(runtimeScene);
}
}
{for(var i = 0, len = gdjs.Game_32Lvl_322Code.GDmoney2Objects1.length ;i < len;++i) {
    gdjs.Game_32Lvl_322Code.GDmoney2Objects1[i].getBehavior("Text").setText("Money: " + runtimeScene.getGame().getVariables().getFromIndex(0).getAsString());
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(0).getAsNumber() == 3);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("closed_off_part"), gdjs.Game_32Lvl_322Code.GDclosed_9595off_9595partObjects1);
{for(var i = 0, len = gdjs.Game_32Lvl_322Code.GDclosed_9595off_9595partObjects1.length ;i < len;++i) {
    gdjs.Game_32Lvl_322Code.GDclosed_9595off_9595partObjects1[i].deleteFromScene(runtimeScene);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Barrier"), gdjs.Game_32Lvl_322Code.GDBarrierObjects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Game_32Lvl_322Code.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Game_32Lvl_322Code.mapOfGDgdjs_9546Game_959532Lvl_9595322Code_9546GDPlayerObjects1Objects, gdjs.Game_32Lvl_322Code.mapOfGDgdjs_9546Game_959532Lvl_9595322Code_9546GDBarrierObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Game_32Lvl_322Code.GDBarrierObjects1 */
/* Reuse gdjs.Game_32Lvl_322Code.GDPlayerObjects1 */
{for(var i = 0, len = gdjs.Game_32Lvl_322Code.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Game_32Lvl_322Code.GDPlayerObjects1[i].separateFromObjectsList(gdjs.Game_32Lvl_322Code.mapOfGDgdjs_9546Game_959532Lvl_9595322Code_9546GDBarrierObjects1Objects, false);
}
}
}

}


};

gdjs.Game_32Lvl_322Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Game_32Lvl_322Code.GDPlayerObjects1.length = 0;
gdjs.Game_32Lvl_322Code.GDPlayerObjects2.length = 0;
gdjs.Game_32Lvl_322Code.GDPlant_9595ObstacleObjects1.length = 0;
gdjs.Game_32Lvl_322Code.GDPlant_9595ObstacleObjects2.length = 0;
gdjs.Game_32Lvl_322Code.GDWall_9595ObstacleObjects1.length = 0;
gdjs.Game_32Lvl_322Code.GDWall_9595ObstacleObjects2.length = 0;
gdjs.Game_32Lvl_322Code.GDNewSpriteObjects1.length = 0;
gdjs.Game_32Lvl_322Code.GDNewSpriteObjects2.length = 0;
gdjs.Game_32Lvl_322Code.GDCoinObjects1.length = 0;
gdjs.Game_32Lvl_322Code.GDCoinObjects2.length = 0;
gdjs.Game_32Lvl_322Code.GDclosed_9595off_9595partObjects1.length = 0;
gdjs.Game_32Lvl_322Code.GDclosed_9595off_9595partObjects2.length = 0;
gdjs.Game_32Lvl_322Code.GDmoney2Objects1.length = 0;
gdjs.Game_32Lvl_322Code.GDmoney2Objects2.length = 0;
gdjs.Game_32Lvl_322Code.GDNewSprite2Objects1.length = 0;
gdjs.Game_32Lvl_322Code.GDNewSprite2Objects2.length = 0;
gdjs.Game_32Lvl_322Code.GDNewSprite3Objects1.length = 0;
gdjs.Game_32Lvl_322Code.GDNewSprite3Objects2.length = 0;
gdjs.Game_32Lvl_322Code.GDBarrierObjects1.length = 0;
gdjs.Game_32Lvl_322Code.GDBarrierObjects2.length = 0;

gdjs.Game_32Lvl_322Code.eventsList0(runtimeScene);
gdjs.Game_32Lvl_322Code.GDPlayerObjects1.length = 0;
gdjs.Game_32Lvl_322Code.GDPlayerObjects2.length = 0;
gdjs.Game_32Lvl_322Code.GDPlant_9595ObstacleObjects1.length = 0;
gdjs.Game_32Lvl_322Code.GDPlant_9595ObstacleObjects2.length = 0;
gdjs.Game_32Lvl_322Code.GDWall_9595ObstacleObjects1.length = 0;
gdjs.Game_32Lvl_322Code.GDWall_9595ObstacleObjects2.length = 0;
gdjs.Game_32Lvl_322Code.GDNewSpriteObjects1.length = 0;
gdjs.Game_32Lvl_322Code.GDNewSpriteObjects2.length = 0;
gdjs.Game_32Lvl_322Code.GDCoinObjects1.length = 0;
gdjs.Game_32Lvl_322Code.GDCoinObjects2.length = 0;
gdjs.Game_32Lvl_322Code.GDclosed_9595off_9595partObjects1.length = 0;
gdjs.Game_32Lvl_322Code.GDclosed_9595off_9595partObjects2.length = 0;
gdjs.Game_32Lvl_322Code.GDmoney2Objects1.length = 0;
gdjs.Game_32Lvl_322Code.GDmoney2Objects2.length = 0;
gdjs.Game_32Lvl_322Code.GDNewSprite2Objects1.length = 0;
gdjs.Game_32Lvl_322Code.GDNewSprite2Objects2.length = 0;
gdjs.Game_32Lvl_322Code.GDNewSprite3Objects1.length = 0;
gdjs.Game_32Lvl_322Code.GDNewSprite3Objects2.length = 0;
gdjs.Game_32Lvl_322Code.GDBarrierObjects1.length = 0;
gdjs.Game_32Lvl_322Code.GDBarrierObjects2.length = 0;


return;

}

gdjs['Game_32Lvl_322Code'] = gdjs.Game_32Lvl_322Code;
