// image variables
var carPic = document.createElement("img");
var car2Pic = document.createElement("img");
var trackPics = [];
var trackPicRoad = document.createElement("img");
var trackPicWall = document.createElement("img");
var trackPicFinish=document.createElement("img");
var trackPicPylon=document.createElement("img");
var picsToLoad = 0;
var totalImgs = 0;

function countLoadedImageAndLaunchIfReady() {
	picsToLoad -= 1;
	if (picsToLoad == 0){
		loadingDoneSoStartGame();
	}
	// document.getElementById("debugText2").innerHTML = "Loading (" + picsToLoad + " , " + totalImgs + ") ";
}

function loadImages() {
     var imageList = [
       {varName:carPic, theFile:"player1.png"},
       {varName:car2Pic, theFile:"player2.png"},

       {trackType:TRACK_ROAD, theFile:"track_road.png"},
       {trackType:TRACK_WALL, theFile:"track_tree.png"},
       {trackType:TRACK_PYLON, theFile:"img_pylon.png"},
       {trackType:TRACK_FINISH, theFile:"track_goal.png"}
       ];

     picsToLoad = imageList.length;

     for(var i=0;i<imageList.length;i++) {
       if(imageList[i].trackType != undefined) {
         loadImageForTrackCode(imageList[i].trackType, imageList[i].theFile);
       } else {
         beginLoadingImage(imageList[i].varName, imageList[i].theFile);
       } // end of else
     } // end of for imageList
   } // end of function loadImages





function beginLoadingImage(imgVar, fileName) {
   // the .onload function happens asynchronously
   imgVar.onload=countLoadedImageAndLaunchIfReady;
   imgVar.src="images/"+fileName;
}


 function loadImageForTrackCode(trackCode, fileName) {
    trackPics[trackCode] = document.createElement("img");
    beginLoadingImage(trackPics[trackCode],fileName);
}