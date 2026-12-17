gdjs.would_32you_32like_32to_32try_32againCode = {};
gdjs.would_32you_32like_32to_32try_32againCode.localVariables = [];
gdjs.would_32you_32like_32to_32try_32againCode.idToCallbackMap = new Map();
gdjs.would_32you_32like_32to_32try_32againCode.GDNewTextObjects1= [];
gdjs.would_32you_32like_32to_32try_32againCode.GDNewTextObjects2= [];
gdjs.would_32you_32like_32to_32try_32againCode.GDNewText2Objects1= [];
gdjs.would_32you_32like_32to_32try_32againCode.GDNewText2Objects2= [];


gdjs.would_32you_32like_32to_32try_32againCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.wasKeyJustPressed(runtimeScene, "a");
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Level !", false);
}
}

}


};

gdjs.would_32you_32like_32to_32try_32againCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.would_32you_32like_32to_32try_32againCode.GDNewTextObjects1.length = 0;
gdjs.would_32you_32like_32to_32try_32againCode.GDNewTextObjects2.length = 0;
gdjs.would_32you_32like_32to_32try_32againCode.GDNewText2Objects1.length = 0;
gdjs.would_32you_32like_32to_32try_32againCode.GDNewText2Objects2.length = 0;

gdjs.would_32you_32like_32to_32try_32againCode.eventsList0(runtimeScene);
gdjs.would_32you_32like_32to_32try_32againCode.GDNewTextObjects1.length = 0;
gdjs.would_32you_32like_32to_32try_32againCode.GDNewTextObjects2.length = 0;
gdjs.would_32you_32like_32to_32try_32againCode.GDNewText2Objects1.length = 0;
gdjs.would_32you_32like_32to_32try_32againCode.GDNewText2Objects2.length = 0;


return;

}

gdjs['would_32you_32like_32to_32try_32againCode'] = gdjs.would_32you_32like_32to_32try_32againCode;
