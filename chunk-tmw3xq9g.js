var pX="187";var uX=0,G$=1,lX=2;var B2=1,dX=2,N0=3,K0=0,w3=1,W3=2,W5=0,y0=1,W$=2,Q$=3,Z$=4,z5=5;var i5=100,cX=101,nX=102,iX=103,sX=104,oX=200,D5=201,aX=202,rX=203,tX=204,S5=205,eX=206,DN=207,$N=208,YN=209,XN=210,NN=211,KN=212,MN=213,JN=214,LN=0,EN=1,GN=2,H$=3,WN=4,QN=5,ZN=6,HN=7,BN=0,UN=1,CN=2,U5=0,B$=1,U$=2,C$=3,b0=4,F$=5,h0=6,O$=7;var x0=301,M0=302,xD=303,gD=304,s5=1000,w5=1001,FN=1002,Q5=1003,ON=1004;var g0=1005;var r7=1006,mD=1007;var j3=1008;var $3=1009,qN=1010,RN=1011,m0=1012,q$=1013,o5=1014,Z5=1015,_3=1016,R$=1017,P$=1018,U2=1020,PN=35902,_N=35899,AN=1021,VN=1022,J3=1023,J0=1026,a5=1027,IN=1028,_$=1029,C2=1030,A$=1031;var V$=1033,pD=33776,uD=33777,lD=33778,dD=33779,I$=35840,k$=35841,T$=35842,z$=35843,S$=36196,w$=37492,j$=37496,v$=37488,f$=37489,cD=37490,y$=37491,b$=37808,h$=37809,x$=37810,g$=37811,m$=37812,p$=37813,u$=37814,l$=37815,d$=37816,c$=37817,n$=37818,i$=37819,s$=37820,o$=37821,a$=36492,r$=36494,t$=36495,e$=36283,DY=36284,nD=36285,$Y=36286;var YY=0,kN=1,F2="",L0="srgb",XY="srgb-linear",NY="linear",s7="srgb";var TN=512,zN=513,SN=514,KY=515,wN=516,jN=517,MY=518,JY=519;var O2=35048;var LY="300 es",EY=2000;function M1(D){for(let $=D.length-1;$>=0;--$)if(D[$]>=65535)return!0;return!1}function J1(D){return ArrayBuffer.isView(D)&&!(D instanceof DataView)}function v0(D){return document.createElementNS("http://www.w3.org/1999/xhtml",D)}function vN(){let D=v0("canvas");return D.style.display="block",D}var GX={},Y0=null;function f0(...D){let $="THREE."+D.shift();if(Y0)Y0("log",$,...D);else console.log($,...D)}function fN(D){let $=D[0];if(typeof $==="string"&&$.startsWith("TSL:")){let Y=D[1];if(Y&&Y.isStackTrace)D[0]+=" "+Y.getLocation();else D[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return D}function Q7(...D){D=fN(D);let $="THREE."+D.shift();if(Y0)Y0("warn",$,...D);else{let Y=D[0];if(Y&&Y.isStackTrace)console.warn(Y.getError($));else console.warn($,...D)}}function U7(...D){D=fN(D);let $="THREE."+D.shift();if(Y0)Y0("error",$,...D);else{let Y=D[0];if(Y&&Y.isStackTrace)console.error(Y.getError($));else console.error($,...D)}}function j0(...D){let $=D.join(" ");if($ in GX)return;GX[$]=!0,Q7(...D)}function yN(D,$,Y){return new Promise(function(X,N){function K(){switch(D.clientWaitSync($,D.SYNC_FLUSH_COMMANDS_BIT,0)){case D.WAIT_FAILED:N();break;case D.TIMEOUT_EXPIRED:setTimeout(K,Y);break;default:X()}}setTimeout(K,Y)})}var bN={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class j5{addEventListener(D,$){if(this._listeners===void 0)this._listeners={};let Y=this._listeners;if(Y[D]===void 0)Y[D]=[];if(Y[D].indexOf($)===-1)Y[D].push($)}hasEventListener(D,$){let Y=this._listeners;if(Y===void 0)return!1;return Y[D]!==void 0&&Y[D].indexOf($)!==-1}removeEventListener(D,$){let Y=this._listeners;if(Y===void 0)return;let X=Y[D];if(X!==void 0){let N=X.indexOf($);if(N!==-1)X.splice(N,1)}}dispatchEvent(D){let $=this._listeners;if($===void 0)return;let Y=$[D.type];if(Y!==void 0){D.target=this;let X=Y.slice(0);for(let N=0,K=X.length;N<K;N++)X[N].call(this,D);D.target=null}}}var z3=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var m4=Math.PI/180,hD=180/Math.PI;function r5(){let D=Math.random()*4294967295|0,$=Math.random()*4294967295|0,Y=Math.random()*4294967295|0,X=Math.random()*4294967295|0;return(z3[D&255]+z3[D>>8&255]+z3[D>>16&255]+z3[D>>24&255]+"-"+z3[$&255]+z3[$>>8&255]+"-"+z3[$>>16&15|64]+z3[$>>24&255]+"-"+z3[Y&63|128]+z3[Y>>8&255]+"-"+z3[Y>>16&255]+z3[Y>>24&255]+z3[X&255]+z3[X>>8&255]+z3[X>>16&255]+z3[X>>24&255]).toLowerCase()}function h7(D,$,Y){return Math.max($,Math.min(Y,D))}function L1(D,$){return(D%$+$)%$}function p4(D,$,Y){return(1-Y)*D+Y*$}function hN(D){return Math.pow(2,Math.floor(Math.log(D)/Math.LN2))}function iD(D){switch(D.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function xN(D,$){if($.constructor===Float32Array)return D;let Y=iD($);if(Y===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(D/Y,-1)}function gN(D,$){if($.constructor===Float32Array)return D;let Y=iD($);if(Y===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(D*Y)}class C7{static{this.prototype.isVector2=!0}constructor(D=0,$=0){this.x=D,this.y=$}get width(){return this.x}set width(D){this.x=D}get height(){return this.y}set height(D){this.y=D}set(D,$){return this.x=D,this.y=$,this}setScalar(D){return this.x=D,this.y=D,this}setX(D){return this.x=D,this}setY(D){return this.y=D,this}setComponent(D,$){switch(D){case 0:this.x=$;break;case 1:this.y=$;break;default:throw Error("THREE.Vector2: index is out of range: "+D)}return this}getComponent(D){switch(D){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+D)}}clone(){return new this.constructor(this.x,this.y)}copy(D){return this.x=D.x,this.y=D.y,this}add(D){return this.x+=D.x,this.y+=D.y,this}addScalar(D){return this.x+=D,this.y+=D,this}addVectors(D,$){return this.x=D.x+$.x,this.y=D.y+$.y,this}addScaledVector(D,$){return this.x+=D.x*$,this.y+=D.y*$,this}sub(D){return this.x-=D.x,this.y-=D.y,this}subScalar(D){return this.x-=D,this.y-=D,this}subVectors(D,$){return this.x=D.x-$.x,this.y=D.y-$.y,this}multiply(D){return this.x*=D.x,this.y*=D.y,this}multiplyScalar(D){return this.x*=D,this.y*=D,this}divide(D){return this.x/=D.x,this.y/=D.y,this}divideScalar(D){return this.multiplyScalar(1/D)}applyMatrix3(D){let $=this.x,Y=this.y,X=D.elements;return this.x=X[0]*$+X[3]*Y+X[6],this.y=X[1]*$+X[4]*Y+X[7],this}min(D){return this.x=Math.min(this.x,D.x),this.y=Math.min(this.y,D.y),this}max(D){return this.x=Math.max(this.x,D.x),this.y=Math.max(this.y,D.y),this}clamp(D,$){return this.x=h7(this.x,D.x,$.x),this.y=h7(this.y,D.y,$.y),this}clampScalar(D,$){return this.x=h7(this.x,D,$),this.y=h7(this.y,D,$),this}clampLength(D,$){let Y=this.length();return this.divideScalar(Y||1).multiplyScalar(h7(Y,D,$))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(D){return this.x*D.x+this.y*D.y}cross(D){return this.x*D.y-this.y*D.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(D){let $=Math.sqrt(this.lengthSq()*D.lengthSq());if($===0)return Math.PI/2;let Y=this.dot(D)/$;return Math.acos(h7(Y,-1,1))}distanceTo(D){return Math.sqrt(this.distanceToSquared(D))}distanceToSquared(D){let $=this.x-D.x,Y=this.y-D.y;return $*$+Y*Y}manhattanDistanceTo(D){return Math.abs(this.x-D.x)+Math.abs(this.y-D.y)}setLength(D){return this.normalize().multiplyScalar(D)}lerp(D,$){return this.x+=(D.x-this.x)*$,this.y+=(D.y-this.y)*$,this}lerpVectors(D,$,Y){return this.x=D.x+($.x-D.x)*Y,this.y=D.y+($.y-D.y)*Y,this}equals(D){return D.x===this.x&&D.y===this.y}fromArray(D,$=0){return this.x=D[$],this.y=D[$+1],this}toArray(D=[],$=0){return D[$]=this.x,D[$+1]=this.y,D}fromBufferAttribute(D,$){return this.x=D.getX($),this.y=D.getY($),this}rotateAround(D,$){let Y=Math.cos($),X=Math.sin($),N=this.x-D.x,K=this.y-D.y;return this.x=N*Y-K*X+D.x,this.y=N*X+K*Y+D.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class c7{constructor(D=0,$=0,Y=0,X=1){this.isQuaternion=!0,this._x=D,this._y=$,this._z=Y,this._w=X}static slerpFlat(D,$,Y,X,N,K,M){let J=Y[X+0],L=Y[X+1],E=Y[X+2],U=Y[X+3],W=N[K+0],G=N[K+1],C=N[K+2],O=N[K+3];if(U!==O||J!==W||L!==G||E!==C){let R=J*W+L*G+E*C+U*O;if(R<0)W=-W,G=-G,C=-C,O=-O,R=-R;let Q=1-M;if(R<0.9995){let Z=Math.acos(R),q=Math.sin(Z);Q=Math.sin(Q*Z)/q,M=Math.sin(M*Z)/q,J=J*Q+W*M,L=L*Q+G*M,E=E*Q+C*M,U=U*Q+O*M}else{J=J*Q+W*M,L=L*Q+G*M,E=E*Q+C*M,U=U*Q+O*M;let Z=1/Math.sqrt(J*J+L*L+E*E+U*U);J*=Z,L*=Z,E*=Z,U*=Z}}D[$]=J,D[$+1]=L,D[$+2]=E,D[$+3]=U}static multiplyQuaternionsFlat(D,$,Y,X,N,K){let M=Y[X],J=Y[X+1],L=Y[X+2],E=Y[X+3],U=N[K],W=N[K+1],G=N[K+2],C=N[K+3];return D[$]=M*C+E*U+J*G-L*W,D[$+1]=J*C+E*W+L*U-M*G,D[$+2]=L*C+E*G+M*W-J*U,D[$+3]=E*C-M*U-J*W-L*G,D}get x(){return this._x}set x(D){this._x=D,this._onChangeCallback()}get y(){return this._y}set y(D){this._y=D,this._onChangeCallback()}get z(){return this._z}set z(D){this._z=D,this._onChangeCallback()}get w(){return this._w}set w(D){this._w=D,this._onChangeCallback()}set(D,$,Y,X){return this._x=D,this._y=$,this._z=Y,this._w=X,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(D){return this._x=D.x,this._y=D.y,this._z=D.z,this._w=D.w,this._onChangeCallback(),this}setFromEuler(D,$=!0){let{_x:Y,_y:X,_z:N,_order:K}=D,M=Math.cos,J=Math.sin,L=M(Y/2),E=M(X/2),U=M(N/2),W=J(Y/2),G=J(X/2),C=J(N/2);switch(K){case"XYZ":this._x=W*E*U+L*G*C,this._y=L*G*U-W*E*C,this._z=L*E*C+W*G*U,this._w=L*E*U-W*G*C;break;case"YXZ":this._x=W*E*U+L*G*C,this._y=L*G*U-W*E*C,this._z=L*E*C-W*G*U,this._w=L*E*U+W*G*C;break;case"ZXY":this._x=W*E*U-L*G*C,this._y=L*G*U+W*E*C,this._z=L*E*C+W*G*U,this._w=L*E*U-W*G*C;break;case"ZYX":this._x=W*E*U-L*G*C,this._y=L*G*U+W*E*C,this._z=L*E*C-W*G*U,this._w=L*E*U+W*G*C;break;case"YZX":this._x=W*E*U+L*G*C,this._y=L*G*U+W*E*C,this._z=L*E*C-W*G*U,this._w=L*E*U-W*G*C;break;case"XZY":this._x=W*E*U-L*G*C,this._y=L*G*U-W*E*C,this._z=L*E*C+W*G*U,this._w=L*E*U+W*G*C;break;default:Q7("Quaternion: .setFromEuler() encountered an unknown order: "+K)}if($===!0)this._onChangeCallback();return this}setFromAxisAngle(D,$){let Y=$/2,X=Math.sin(Y);return this._x=D.x*X,this._y=D.y*X,this._z=D.z*X,this._w=Math.cos(Y),this._onChangeCallback(),this}setFromRotationMatrix(D){let $=D.elements,Y=$[0],X=$[4],N=$[8],K=$[1],M=$[5],J=$[9],L=$[2],E=$[6],U=$[10],W=Y+M+U;if(W>0){let G=0.5/Math.sqrt(W+1);this._w=0.25/G,this._x=(E-J)*G,this._y=(N-L)*G,this._z=(K-X)*G}else if(Y>M&&Y>U){let G=2*Math.sqrt(1+Y-M-U);this._w=(E-J)/G,this._x=0.25*G,this._y=(X+K)/G,this._z=(N+L)/G}else if(M>U){let G=2*Math.sqrt(1+M-Y-U);this._w=(N-L)/G,this._x=(X+K)/G,this._y=0.25*G,this._z=(J+E)/G}else{let G=2*Math.sqrt(1+U-Y-M);this._w=(K-X)/G,this._x=(N+L)/G,this._y=(J+E)/G,this._z=0.25*G}return this._onChangeCallback(),this}setFromUnitVectors(D,$){let Y=D.dot($)+1;if(Y<0.00000001)if(Y=0,Math.abs(D.x)>Math.abs(D.z))this._x=-D.y,this._y=D.x,this._z=0,this._w=Y;else this._x=0,this._y=-D.z,this._z=D.y,this._w=Y;else this._x=D.y*$.z-D.z*$.y,this._y=D.z*$.x-D.x*$.z,this._z=D.x*$.y-D.y*$.x,this._w=Y;return this.normalize()}angleTo(D){return 2*Math.acos(Math.abs(h7(this.dot(D),-1,1)))}rotateTowards(D,$){let Y=this.angleTo(D);if(Y===0)return this;let X=Math.min(1,$/Y);return this.slerp(D,X),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(D){return this._x*D._x+this._y*D._y+this._z*D._z+this._w*D._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let D=this.length();if(D===0)this._x=0,this._y=0,this._z=0,this._w=1;else D=1/D,this._x=this._x*D,this._y=this._y*D,this._z=this._z*D,this._w=this._w*D;return this._onChangeCallback(),this}multiply(D){return this.multiplyQuaternions(this,D)}premultiply(D){return this.multiplyQuaternions(D,this)}multiplyQuaternions(D,$){let{_x:Y,_y:X,_z:N,_w:K}=D,M=$._x,J=$._y,L=$._z,E=$._w;return this._x=Y*E+K*M+X*L-N*J,this._y=X*E+K*J+N*M-Y*L,this._z=N*E+K*L+Y*J-X*M,this._w=K*E-Y*M-X*J-N*L,this._onChangeCallback(),this}slerp(D,$){let{_x:Y,_y:X,_z:N,_w:K}=D,M=this.dot(D);if(M<0)Y=-Y,X=-X,N=-N,K=-K,M=-M;let J=1-$;if(M<0.9995){let L=Math.acos(M),E=Math.sin(L);J=Math.sin(J*L)/E,$=Math.sin($*L)/E,this._x=this._x*J+Y*$,this._y=this._y*J+X*$,this._z=this._z*J+N*$,this._w=this._w*J+K*$,this._onChangeCallback()}else this._x=this._x*J+Y*$,this._y=this._y*J+X*$,this._z=this._z*J+N*$,this._w=this._w*J+K*$,this.normalize();return this}slerpQuaternions(D,$,Y){return this.copy(D).slerp($,Y)}random(){let D=2*Math.PI*Math.random(),$=2*Math.PI*Math.random(),Y=Math.random(),X=Math.sqrt(1-Y),N=Math.sqrt(Y);return this.set(X*Math.sin(D),X*Math.cos(D),N*Math.sin($),N*Math.cos($))}equals(D){return D._x===this._x&&D._y===this._y&&D._z===this._z&&D._w===this._w}fromArray(D,$=0){return this._x=D[$],this._y=D[$+1],this._z=D[$+2],this._w=D[$+3],this._onChangeCallback(),this}toArray(D=[],$=0){return D[$]=this._x,D[$+1]=this._y,D[$+2]=this._z,D[$+3]=this._w,D}fromBufferAttribute(D,$){return this._x=D.getX($),this._y=D.getY($),this._z=D.getZ($),this._w=D.getW($),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(D){return this._onChangeCallback=D,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class c{static{this.prototype.isVector3=!0}constructor(D=0,$=0,Y=0){this.x=D,this.y=$,this.z=Y}set(D,$,Y){if(Y===void 0)Y=this.z;return this.x=D,this.y=$,this.z=Y,this}setScalar(D){return this.x=D,this.y=D,this.z=D,this}setX(D){return this.x=D,this}setY(D){return this.y=D,this}setZ(D){return this.z=D,this}setComponent(D,$){switch(D){case 0:this.x=$;break;case 1:this.y=$;break;case 2:this.z=$;break;default:throw Error("THREE.Vector3: index is out of range: "+D)}return this}getComponent(D){switch(D){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+D)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(D){return this.x=D.x,this.y=D.y,this.z=D.z,this}add(D){return this.x+=D.x,this.y+=D.y,this.z+=D.z,this}addScalar(D){return this.x+=D,this.y+=D,this.z+=D,this}addVectors(D,$){return this.x=D.x+$.x,this.y=D.y+$.y,this.z=D.z+$.z,this}addScaledVector(D,$){return this.x+=D.x*$,this.y+=D.y*$,this.z+=D.z*$,this}sub(D){return this.x-=D.x,this.y-=D.y,this.z-=D.z,this}subScalar(D){return this.x-=D,this.y-=D,this.z-=D,this}subVectors(D,$){return this.x=D.x-$.x,this.y=D.y-$.y,this.z=D.z-$.z,this}multiply(D){return this.x*=D.x,this.y*=D.y,this.z*=D.z,this}multiplyScalar(D){return this.x*=D,this.y*=D,this.z*=D,this}multiplyVectors(D,$){return this.x=D.x*$.x,this.y=D.y*$.y,this.z=D.z*$.z,this}applyEuler(D){return this.applyQuaternion(WX.setFromEuler(D))}applyAxisAngle(D,$){return this.applyQuaternion(WX.setFromAxisAngle(D,$))}applyMatrix3(D){let $=this.x,Y=this.y,X=this.z,N=D.elements;return this.x=N[0]*$+N[3]*Y+N[6]*X,this.y=N[1]*$+N[4]*Y+N[7]*X,this.z=N[2]*$+N[5]*Y+N[8]*X,this}applyNormalMatrix(D){return this.applyMatrix3(D).normalize()}applyMatrix4(D){let $=this.x,Y=this.y,X=this.z,N=D.elements,K=1/(N[3]*$+N[7]*Y+N[11]*X+N[15]);return this.x=(N[0]*$+N[4]*Y+N[8]*X+N[12])*K,this.y=(N[1]*$+N[5]*Y+N[9]*X+N[13])*K,this.z=(N[2]*$+N[6]*Y+N[10]*X+N[14])*K,this}applyQuaternion(D){let $=this.x,Y=this.y,X=this.z,N=D.x,K=D.y,M=D.z,J=D.w,L=2*(K*X-M*Y),E=2*(M*$-N*X),U=2*(N*Y-K*$);return this.x=$+J*L+K*U-M*E,this.y=Y+J*E+M*L-N*U,this.z=X+J*U+N*E-K*L,this}project(D){return this.applyMatrix4(D.matrixWorldInverse).applyMatrix4(D.projectionMatrix)}unproject(D){return this.applyMatrix4(D.projectionMatrixInverse).applyMatrix4(D.matrixWorld)}transformDirection(D){let $=this.x,Y=this.y,X=this.z,N=D.elements;return this.x=N[0]*$+N[4]*Y+N[8]*X,this.y=N[1]*$+N[5]*Y+N[9]*X,this.z=N[2]*$+N[6]*Y+N[10]*X,this.normalize()}divide(D){return this.x/=D.x,this.y/=D.y,this.z/=D.z,this}divideScalar(D){return this.multiplyScalar(1/D)}min(D){return this.x=Math.min(this.x,D.x),this.y=Math.min(this.y,D.y),this.z=Math.min(this.z,D.z),this}max(D){return this.x=Math.max(this.x,D.x),this.y=Math.max(this.y,D.y),this.z=Math.max(this.z,D.z),this}clamp(D,$){return this.x=h7(this.x,D.x,$.x),this.y=h7(this.y,D.y,$.y),this.z=h7(this.z,D.z,$.z),this}clampScalar(D,$){return this.x=h7(this.x,D,$),this.y=h7(this.y,D,$),this.z=h7(this.z,D,$),this}clampLength(D,$){let Y=this.length();return this.divideScalar(Y||1).multiplyScalar(h7(Y,D,$))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(D){return this.x*D.x+this.y*D.y+this.z*D.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(D){return this.normalize().multiplyScalar(D)}lerp(D,$){return this.x+=(D.x-this.x)*$,this.y+=(D.y-this.y)*$,this.z+=(D.z-this.z)*$,this}lerpVectors(D,$,Y){return this.x=D.x+($.x-D.x)*Y,this.y=D.y+($.y-D.y)*Y,this.z=D.z+($.z-D.z)*Y,this}cross(D){return this.crossVectors(this,D)}crossVectors(D,$){let{x:Y,y:X,z:N}=D,K=$.x,M=$.y,J=$.z;return this.x=X*J-N*M,this.y=N*K-Y*J,this.z=Y*M-X*K,this}projectOnVector(D){let $=D.lengthSq();if($===0)return this.set(0,0,0);let Y=D.dot(this)/$;return this.copy(D).multiplyScalar(Y)}projectOnPlane(D){return u4.copy(this).projectOnVector(D),this.sub(u4)}reflect(D){return this.sub(u4.copy(D).multiplyScalar(2*this.dot(D)))}angleTo(D){let $=Math.sqrt(this.lengthSq()*D.lengthSq());if($===0)return Math.PI/2;let Y=this.dot(D)/$;return Math.acos(h7(Y,-1,1))}distanceTo(D){return Math.sqrt(this.distanceToSquared(D))}distanceToSquared(D){let $=this.x-D.x,Y=this.y-D.y,X=this.z-D.z;return $*$+Y*Y+X*X}manhattanDistanceTo(D){return Math.abs(this.x-D.x)+Math.abs(this.y-D.y)+Math.abs(this.z-D.z)}setFromSpherical(D){return this.setFromSphericalCoords(D.radius,D.phi,D.theta)}setFromSphericalCoords(D,$,Y){let X=Math.sin($)*D;return this.x=X*Math.sin(Y),this.y=Math.cos($)*D,this.z=X*Math.cos(Y),this}setFromCylindrical(D){return this.setFromCylindricalCoords(D.radius,D.theta,D.y)}setFromCylindricalCoords(D,$,Y){return this.x=D*Math.sin($),this.y=Y,this.z=D*Math.cos($),this}setFromMatrixPosition(D){let $=D.elements;return this.x=$[12],this.y=$[13],this.z=$[14],this}setFromMatrixScale(D){let $=this.setFromMatrixColumn(D,0).length(),Y=this.setFromMatrixColumn(D,1).length(),X=this.setFromMatrixColumn(D,2).length();return this.x=$,this.y=Y,this.z=X,this}setFromMatrixColumn(D,$){return this.fromArray(D.elements,$*4)}setFromMatrix3Column(D,$){return this.fromArray(D.elements,$*3)}setFromEuler(D){return this.x=D._x,this.y=D._y,this.z=D._z,this}setFromColor(D){return this.x=D.r,this.y=D.g,this.z=D.b,this}equals(D){return D.x===this.x&&D.y===this.y&&D.z===this.z}fromArray(D,$=0){return this.x=D[$],this.y=D[$+1],this.z=D[$+2],this}toArray(D=[],$=0){return D[$]=this.x,D[$+1]=this.y,D[$+2]=this.z,D}fromBufferAttribute(D,$){return this.x=D.getX($),this.y=D.getY($),this.z=D.getZ($),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let D=Math.random()*Math.PI*2,$=Math.random()*2-1,Y=Math.sqrt(1-$*$);return this.x=Y*Math.cos(D),this.y=$,this.z=Y*Math.sin(D),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var u4=new c,WX=new c7;class O7{static{this.prototype.isMatrix3=!0}constructor(D,$,Y,X,N,K,M,J,L){if(this.elements=[1,0,0,0,1,0,0,0,1],D!==void 0)this.set(D,$,Y,X,N,K,M,J,L)}set(D,$,Y,X,N,K,M,J,L){let E=this.elements;return E[0]=D,E[1]=X,E[2]=M,E[3]=$,E[4]=N,E[5]=J,E[6]=Y,E[7]=K,E[8]=L,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(D){let $=this.elements,Y=D.elements;return $[0]=Y[0],$[1]=Y[1],$[2]=Y[2],$[3]=Y[3],$[4]=Y[4],$[5]=Y[5],$[6]=Y[6],$[7]=Y[7],$[8]=Y[8],this}extractBasis(D,$,Y){return D.setFromMatrix3Column(this,0),$.setFromMatrix3Column(this,1),Y.setFromMatrix3Column(this,2),this}setFromMatrix4(D){let $=D.elements;return this.set($[0],$[4],$[8],$[1],$[5],$[9],$[2],$[6],$[10]),this}multiply(D){return this.multiplyMatrices(this,D)}premultiply(D){return this.multiplyMatrices(D,this)}multiplyMatrices(D,$){let Y=D.elements,X=$.elements,N=this.elements,K=Y[0],M=Y[3],J=Y[6],L=Y[1],E=Y[4],U=Y[7],W=Y[2],G=Y[5],C=Y[8],O=X[0],R=X[3],Q=X[6],Z=X[1],q=X[4],F=X[7],B=X[2],V=X[5],A=X[8];return N[0]=K*O+M*Z+J*B,N[3]=K*R+M*q+J*V,N[6]=K*Q+M*F+J*A,N[1]=L*O+E*Z+U*B,N[4]=L*R+E*q+U*V,N[7]=L*Q+E*F+U*A,N[2]=W*O+G*Z+C*B,N[5]=W*R+G*q+C*V,N[8]=W*Q+G*F+C*A,this}multiplyScalar(D){let $=this.elements;return $[0]*=D,$[3]*=D,$[6]*=D,$[1]*=D,$[4]*=D,$[7]*=D,$[2]*=D,$[5]*=D,$[8]*=D,this}determinant(){let D=this.elements,$=D[0],Y=D[1],X=D[2],N=D[3],K=D[4],M=D[5],J=D[6],L=D[7],E=D[8];return $*K*E-$*M*L-Y*N*E+Y*M*J+X*N*L-X*K*J}invert(){let D=this.elements,$=D[0],Y=D[1],X=D[2],N=D[3],K=D[4],M=D[5],J=D[6],L=D[7],E=D[8],U=E*K-M*L,W=M*J-E*N,G=L*N-K*J,C=$*U+Y*W+X*G;if(C===0)return this.set(0,0,0,0,0,0,0,0,0);let O=1/C;return D[0]=U*O,D[1]=(X*L-E*Y)*O,D[2]=(M*Y-X*K)*O,D[3]=W*O,D[4]=(E*$-X*J)*O,D[5]=(X*N-M*$)*O,D[6]=G*O,D[7]=(Y*J-L*$)*O,D[8]=(K*$-Y*N)*O,this}transpose(){let D,$=this.elements;return D=$[1],$[1]=$[3],$[3]=D,D=$[2],$[2]=$[6],$[6]=D,D=$[5],$[5]=$[7],$[7]=D,this}getNormalMatrix(D){return this.setFromMatrix4(D).invert().transpose()}transposeIntoArray(D){let $=this.elements;return D[0]=$[0],D[1]=$[3],D[2]=$[6],D[3]=$[1],D[4]=$[4],D[5]=$[7],D[6]=$[2],D[7]=$[5],D[8]=$[8],this}setUvTransform(D,$,Y,X,N,K,M){let J=Math.cos(N),L=Math.sin(N);return this.set(Y*J,Y*L,-Y*(J*K+L*M)+K+D,-X*L,X*J,-X*(-L*K+J*M)+M+$,0,0,1),this}scale(D,$){return j0("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(l4.makeScale(D,$)),this}rotate(D){return j0("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(l4.makeRotation(-D)),this}translate(D,$){return j0("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(l4.makeTranslation(D,$)),this}makeTranslation(D,$){if(D.isVector2)this.set(1,0,D.x,0,1,D.y,0,0,1);else this.set(1,0,D,0,1,$,0,0,1);return this}makeRotation(D){let $=Math.cos(D),Y=Math.sin(D);return this.set($,-Y,0,Y,$,0,0,0,1),this}makeScale(D,$){return this.set(D,0,0,0,$,0,0,0,1),this}equals(D){let $=this.elements,Y=D.elements;for(let X=0;X<9;X++)if($[X]!==Y[X])return!1;return!0}fromArray(D,$=0){for(let Y=0;Y<9;Y++)this.elements[Y]=D[Y+$];return this}toArray(D=[],$=0){let Y=this.elements;return D[$]=Y[0],D[$+1]=Y[1],D[$+2]=Y[2],D[$+3]=Y[3],D[$+4]=Y[4],D[$+5]=Y[5],D[$+6]=Y[6],D[$+7]=Y[7],D[$+8]=Y[8],D}clone(){return new this.constructor().fromArray(this.elements)}}var l4=new O7,QX=new O7().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),ZX=new O7().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function E1(){let D={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(N,K,M){if(this.enabled===!1||K===M||!K||!M)return N;if(this.spaces[K].transfer==="srgb")N.r=k5(N.r),N.g=k5(N.g),N.b=k5(N.b);if(this.spaces[K].primaries!==this.spaces[M].primaries)N.applyMatrix3(this.spaces[K].toXYZ),N.applyMatrix3(this.spaces[M].fromXYZ);if(this.spaces[M].transfer==="srgb")N.r=$0(N.r),N.g=$0(N.g),N.b=$0(N.b);return N},workingToColorSpace:function(N,K){return this.convert(N,this.workingColorSpace,K)},colorSpaceToWorking:function(N,K){return this.convert(N,K,this.workingColorSpace)},getPrimaries:function(N){return this.spaces[N].primaries},getTransfer:function(N){if(N==="")return"linear";return this.spaces[N].transfer},getToneMappingMode:function(N){return this.spaces[N].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(N,K=this.workingColorSpace){return N.fromArray(this.spaces[K].luminanceCoefficients)},define:function(N){Object.assign(this.spaces,N)},_getMatrix:function(N,K,M){return N.copy(this.spaces[M].fromXYZ).multiply(this.spaces[K].toXYZ)},_getDrawingBufferColorSpace:function(N){return this.spaces[N].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(N=this.workingColorSpace){return this.spaces[N].workingColorSpaceConfig.unpackColorSpace}},$=[0.64,0.33,0.3,0.6,0.15,0.06],Y=[0.2126,0.7152,0.0722],X=[0.3127,0.329];return D.define({["srgb-linear"]:{primaries:$,whitePoint:X,transfer:"linear",toXYZ:QX,fromXYZ:ZX,luminanceCoefficients:Y,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:$,whitePoint:X,transfer:"srgb",toXYZ:QX,fromXYZ:ZX,luminanceCoefficients:Y,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),D}var y7=E1();function k5(D){return D<0.04045?D*0.0773993808:Math.pow(D*0.9478672986+0.0521327014,2.4)}function $0(D){return D<0.0031308?D*12.92:1.055*Math.pow(D,0.41666)-0.055}var p2;class GY{static getDataURL(D,$="image/png"){if(/^data:/i.test(D.src))return D.src;if(typeof HTMLCanvasElement>"u")return D.src;let Y;if(D instanceof HTMLCanvasElement)Y=D;else{if(p2===void 0)p2=v0("canvas");p2.width=D.width,p2.height=D.height;let X=p2.getContext("2d");if(D instanceof ImageData)X.putImageData(D,0,0);else X.drawImage(D,0,0,D.width,D.height);Y=p2}return Y.toDataURL($)}static sRGBToLinear(D){if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap){let $=v0("canvas");$.width=D.width,$.height=D.height;let Y=$.getContext("2d");Y.drawImage(D,0,0,D.width,D.height);let X=Y.getImageData(0,0,D.width,D.height),N=X.data;for(let K=0;K<N.length;K++)N[K]=k5(N[K]/255)*255;return Y.putImageData(X,0,0),$}else if(D.data){let $=D.data.slice(0);for(let Y=0;Y<$.length;Y++)if($ instanceof Uint8Array||$ instanceof Uint8ClampedArray)$[Y]=Math.floor(k5($[Y]/255)*255);else $[Y]=k5($[Y]);return{data:$,width:D.width,height:D.height}}else return Q7("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),D}}var G1=0;class p0{constructor(D=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:G1++}),this.uuid=r5(),this.data=D,this.dataReady=!0,this.version=0}getSize(D){let $=this.data;if(typeof HTMLVideoElement<"u"&&$ instanceof HTMLVideoElement)D.set($.videoWidth,$.videoHeight,0);else if(typeof VideoFrame<"u"&&$ instanceof VideoFrame)D.set($.displayWidth,$.displayHeight,0);else if($!==null)D.set($.width||0,$.height||0,$.depth||0);else D.set(0,0,0);return D}set needsUpdate(D){if(D===!0)this.version++}toJSON(D){let $=D===void 0||typeof D==="string";if(!$&&D.images[this.uuid]!==void 0)return D.images[this.uuid];let Y={uuid:this.uuid,url:""},X=this.data;if(X!==null){let N;if(Array.isArray(X)){N=[];for(let K=0,M=X.length;K<M;K++)if(X[K].isDataTexture)N.push(d4(X[K].image));else N.push(d4(X[K]))}else N=d4(X);Y.url=N}if(!$)D.images[this.uuid]=Y;return Y}}function d4(D){if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap)return GY.getDataURL(D);else if(D.data)return{data:Array.from(D.data),width:D.width,height:D.height,type:D.data.constructor.name};else return Q7("Texture: Unable to serialize Texture."),{}}var W1=0,c4=new c;class P3 extends j5{constructor(D=P3.DEFAULT_IMAGE,$=P3.DEFAULT_MAPPING,Y=1001,X=1001,N=1006,K=1008,M=1023,J=1009,L=P3.DEFAULT_ANISOTROPY,E=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:W1++}),this.uuid=r5(),this.name="",this.source=new p0(D),this.mipmaps=[],this.mapping=$,this.channel=0,this.wrapS=Y,this.wrapT=X,this.magFilter=N,this.minFilter=K,this.anisotropy=L,this.format=M,this.internalFormat=null,this.type=J,this.offset=new C7(0,0),this.repeat=new C7(1,1),this.center=new C7(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new O7,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=E,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=D&&D.depth&&D.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(c4).x}get height(){return this.source.getSize(c4).y}get depth(){return this.source.getSize(c4).z}get image(){return this.source.data}set image(D){this.source.data=D}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(D,$){this.updateRanges.push({start:D,count:$})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(D){return this.name=D.name,this.source=D.source,this.mipmaps=D.mipmaps.slice(0),this.mapping=D.mapping,this.channel=D.channel,this.wrapS=D.wrapS,this.wrapT=D.wrapT,this.magFilter=D.magFilter,this.minFilter=D.minFilter,this.anisotropy=D.anisotropy,this.format=D.format,this.internalFormat=D.internalFormat,this.type=D.type,this.normalized=D.normalized,this.offset.copy(D.offset),this.repeat.copy(D.repeat),this.center.copy(D.center),this.rotation=D.rotation,this.matrixAutoUpdate=D.matrixAutoUpdate,this.matrix.copy(D.matrix),this.generateMipmaps=D.generateMipmaps,this.mipmapsAutoUpdate=D.mipmapsAutoUpdate,this.premultiplyAlpha=D.premultiplyAlpha,this.flipY=D.flipY,this.unpackAlignment=D.unpackAlignment,this.colorSpace=D.colorSpace,this.renderTarget=D.renderTarget,this.isRenderTargetTexture=D.isRenderTargetTexture,this.isPMREMTexture=D.isPMREMTexture,this.isArrayTexture=D.isArrayTexture,this.userData=JSON.parse(JSON.stringify(D.userData)),this.needsUpdate=!0,this}setValues(D){for(let $ in D){let Y=D[$];if(Y===void 0){Q7(`Texture.setValues(): parameter '${$}' has value of undefined.`);continue}let X=this[$];if(X===void 0){Q7(`Texture.setValues(): property '${$}' does not exist.`);continue}if(X&&Y&&(X.isVector2&&Y.isVector2))X.copy(Y);else if(X&&Y&&(X.isVector3&&Y.isVector3))X.copy(Y);else if(X&&Y&&(X.isMatrix3&&Y.isMatrix3))X.copy(Y);else this[$]=Y}}toJSON(D){let $=D===void 0||typeof D==="string";if(!$&&D.textures[this.uuid]!==void 0)return D.textures[this.uuid];let Y={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(D).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)Y.userData=this.userData;if(!$)D.textures[this.uuid]=Y;return Y}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(D){if(this.mapping!==300)return D;if(D.applyMatrix3(this.matrix),D.x<0||D.x>1)switch(this.wrapS){case 1000:D.x=D.x-Math.floor(D.x);break;case 1001:D.x=D.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(D.x)%2)===1)D.x=Math.ceil(D.x)-D.x;else D.x=D.x-Math.floor(D.x);break}if(D.y<0||D.y>1)switch(this.wrapT){case 1000:D.y=D.y-Math.floor(D.y);break;case 1001:D.y=D.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(D.y)%2)===1)D.y=Math.ceil(D.y)-D.y;else D.y=D.y-Math.floor(D.y);break}if(this.flipY)D.y=1-D.y;return D}set needsUpdate(D){if(D===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(D){if(D===!0)this.pmremVersion++}}P3.DEFAULT_IMAGE=null;P3.DEFAULT_MAPPING=300;P3.DEFAULT_ANISOTROPY=1;class d7{static{this.prototype.isVector4=!0}constructor(D=0,$=0,Y=0,X=1){this.x=D,this.y=$,this.z=Y,this.w=X}get width(){return this.z}set width(D){this.z=D}get height(){return this.w}set height(D){this.w=D}set(D,$,Y,X){return this.x=D,this.y=$,this.z=Y,this.w=X,this}setScalar(D){return this.x=D,this.y=D,this.z=D,this.w=D,this}setX(D){return this.x=D,this}setY(D){return this.y=D,this}setZ(D){return this.z=D,this}setW(D){return this.w=D,this}setComponent(D,$){switch(D){case 0:this.x=$;break;case 1:this.y=$;break;case 2:this.z=$;break;case 3:this.w=$;break;default:throw Error("THREE.Vector4: index is out of range: "+D)}return this}getComponent(D){switch(D){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+D)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(D){return this.x=D.x,this.y=D.y,this.z=D.z,this.w=D.w!==void 0?D.w:1,this}add(D){return this.x+=D.x,this.y+=D.y,this.z+=D.z,this.w+=D.w,this}addScalar(D){return this.x+=D,this.y+=D,this.z+=D,this.w+=D,this}addVectors(D,$){return this.x=D.x+$.x,this.y=D.y+$.y,this.z=D.z+$.z,this.w=D.w+$.w,this}addScaledVector(D,$){return this.x+=D.x*$,this.y+=D.y*$,this.z+=D.z*$,this.w+=D.w*$,this}sub(D){return this.x-=D.x,this.y-=D.y,this.z-=D.z,this.w-=D.w,this}subScalar(D){return this.x-=D,this.y-=D,this.z-=D,this.w-=D,this}subVectors(D,$){return this.x=D.x-$.x,this.y=D.y-$.y,this.z=D.z-$.z,this.w=D.w-$.w,this}multiply(D){return this.x*=D.x,this.y*=D.y,this.z*=D.z,this.w*=D.w,this}multiplyScalar(D){return this.x*=D,this.y*=D,this.z*=D,this.w*=D,this}applyMatrix4(D){let $=this.x,Y=this.y,X=this.z,N=this.w,K=D.elements;return this.x=K[0]*$+K[4]*Y+K[8]*X+K[12]*N,this.y=K[1]*$+K[5]*Y+K[9]*X+K[13]*N,this.z=K[2]*$+K[6]*Y+K[10]*X+K[14]*N,this.w=K[3]*$+K[7]*Y+K[11]*X+K[15]*N,this}divide(D){return this.x/=D.x,this.y/=D.y,this.z/=D.z,this.w/=D.w,this}divideScalar(D){return this.multiplyScalar(1/D)}setAxisAngleFromQuaternion(D){this.w=2*Math.acos(D.w);let $=Math.sqrt(1-D.w*D.w);if($<0.0001)this.x=1,this.y=0,this.z=0;else this.x=D.x/$,this.y=D.y/$,this.z=D.z/$;return this}setAxisAngleFromRotationMatrix(D){let $,Y,X,N,K=0.01,M=0.1,J=D.elements,L=J[0],E=J[4],U=J[8],W=J[1],G=J[5],C=J[9],O=J[2],R=J[6],Q=J[10];if(Math.abs(E-W)<0.01&&Math.abs(U-O)<0.01&&Math.abs(C-R)<0.01){if(Math.abs(E+W)<0.1&&Math.abs(U+O)<0.1&&Math.abs(C+R)<0.1&&Math.abs(L+G+Q-3)<0.1)return this.set(1,0,0,0),this;$=Math.PI;let q=(L+1)/2,F=(G+1)/2,B=(Q+1)/2,V=(E+W)/4,A=(U+O)/4,H=(C+R)/4;if(q>F&&q>B)if(q<0.01)Y=0,X=0.707106781,N=0.707106781;else Y=Math.sqrt(q),X=V/Y,N=A/Y;else if(F>B)if(F<0.01)Y=0.707106781,X=0,N=0.707106781;else X=Math.sqrt(F),Y=V/X,N=H/X;else if(B<0.01)Y=0.707106781,X=0.707106781,N=0;else N=Math.sqrt(B),Y=A/N,X=H/N;return this.set(Y,X,N,$),this}let Z=Math.sqrt((R-C)*(R-C)+(U-O)*(U-O)+(W-E)*(W-E));if(Math.abs(Z)<0.001)Z=1;return this.x=(R-C)/Z,this.y=(U-O)/Z,this.z=(W-E)/Z,this.w=Math.acos((L+G+Q-1)/2),this}setFromMatrixPosition(D){let $=D.elements;return this.x=$[12],this.y=$[13],this.z=$[14],this.w=$[15],this}min(D){return this.x=Math.min(this.x,D.x),this.y=Math.min(this.y,D.y),this.z=Math.min(this.z,D.z),this.w=Math.min(this.w,D.w),this}max(D){return this.x=Math.max(this.x,D.x),this.y=Math.max(this.y,D.y),this.z=Math.max(this.z,D.z),this.w=Math.max(this.w,D.w),this}clamp(D,$){return this.x=h7(this.x,D.x,$.x),this.y=h7(this.y,D.y,$.y),this.z=h7(this.z,D.z,$.z),this.w=h7(this.w,D.w,$.w),this}clampScalar(D,$){return this.x=h7(this.x,D,$),this.y=h7(this.y,D,$),this.z=h7(this.z,D,$),this.w=h7(this.w,D,$),this}clampLength(D,$){let Y=this.length();return this.divideScalar(Y||1).multiplyScalar(h7(Y,D,$))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(D){return this.x*D.x+this.y*D.y+this.z*D.z+this.w*D.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(D){return this.normalize().multiplyScalar(D)}lerp(D,$){return this.x+=(D.x-this.x)*$,this.y+=(D.y-this.y)*$,this.z+=(D.z-this.z)*$,this.w+=(D.w-this.w)*$,this}lerpVectors(D,$,Y){return this.x=D.x+($.x-D.x)*Y,this.y=D.y+($.y-D.y)*Y,this.z=D.z+($.z-D.z)*Y,this.w=D.w+($.w-D.w)*Y,this}equals(D){return D.x===this.x&&D.y===this.y&&D.z===this.z&&D.w===this.w}fromArray(D,$=0){return this.x=D[$],this.y=D[$+1],this.z=D[$+2],this.w=D[$+3],this}toArray(D=[],$=0){return D[$]=this.x,D[$+1]=this.y,D[$+2]=this.z,D[$+3]=this.w,D}fromBufferAttribute(D,$){return this.x=D.getX($),this.y=D.getY($),this.z=D.getZ($),this.w=D.getW($),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class WY extends j5{constructor(D=1,$=1,Y={}){super();Y=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},Y),this.isRenderTarget=!0,this.width=D,this.height=$,this.depth=Y.depth,this.scissor=new d7(0,0,D,$),this.scissorTest=!1,this.viewport=new d7(0,0,D,$),this.textures=[];let X=Y.count;for(let N=0;N<X;N++)this.textures[N]=new P3({width:D,height:$,depth:Y.depth}),this.textures[N].isRenderTargetTexture=!0,this.textures[N].renderTarget=this;this._setTextureOptions(Y),this.depthBuffer=Y.depthBuffer,this.stencilBuffer=Y.stencilBuffer,this.resolveColorBuffer=Y.resolveColorBuffer,this.resolveDepthBuffer=Y.resolveDepthBuffer,this.resolveStencilBuffer=Y.resolveStencilBuffer,this.storeMultisampledColorBuffer=Y.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=Y.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=Y.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=Y.depthTexture,this.samples=Y.samples,this.multiview=Y.multiview,this.useArrayDepthTexture=Y.useArrayDepthTexture}_setTextureOptions(D={}){let $={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(D.mapping!==void 0)$.mapping=D.mapping;if(D.wrapS!==void 0)$.wrapS=D.wrapS;if(D.wrapT!==void 0)$.wrapT=D.wrapT;if(D.wrapR!==void 0)$.wrapR=D.wrapR;if(D.magFilter!==void 0)$.magFilter=D.magFilter;if(D.minFilter!==void 0)$.minFilter=D.minFilter;if(D.format!==void 0)$.format=D.format;if(D.type!==void 0)$.type=D.type;if(D.anisotropy!==void 0)$.anisotropy=D.anisotropy;if(D.colorSpace!==void 0)$.colorSpace=D.colorSpace;if(D.flipY!==void 0)$.flipY=D.flipY;if(D.generateMipmaps!==void 0)$.generateMipmaps=D.generateMipmaps;if(D.mipmapsAutoUpdate!==void 0)$.mipmapsAutoUpdate=D.mipmapsAutoUpdate;if(D.internalFormat!==void 0)$.internalFormat=D.internalFormat;for(let Y=0;Y<this.textures.length;Y++)this.textures[Y].setValues($)}get texture(){return this.textures[0]}set texture(D){this.textures[0]=D}set depthTexture(D){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(D!==null&&D.renderTarget===null)D.renderTarget=this;this._depthTexture=D}get depthTexture(){return this._depthTexture}setSize(D,$,Y=1){if(this.width!==D||this.height!==$||this.depth!==Y){this.width=D,this.height=$,this.depth=Y;for(let X=0,N=this.textures.length;X<N;X++)if(this.textures[X].image.width=D,this.textures[X].image.height=$,this.textures[X].image.depth=Y,this.textures[X].isData3DTexture!==!0)this.textures[X].isArrayTexture=this.textures[X].image.depth>1;this.dispose()}this.viewport.set(0,0,D,$),this.scissor.set(0,0,D,$)}clone(){return new this.constructor().copy(this)}copy(D){this.width=D.width,this.height=D.height,this.depth=D.depth,this.scissor.copy(D.scissor),this.scissorTest=D.scissorTest,this.viewport.copy(D.viewport),this.textures.length=0;for(let $=0,Y=D.textures.length;$<Y;$++){this.textures[$]=D.textures[$].clone(),this.textures[$].isRenderTargetTexture=!0,this.textures[$].renderTarget=this;let X=Object.assign({},D.textures[$].image);this.textures[$].source=new p0(X)}if(this.depthBuffer=D.depthBuffer,this.stencilBuffer=D.stencilBuffer,this.resolveColorBuffer=D.resolveColorBuffer,this.resolveDepthBuffer=D.resolveDepthBuffer,this.resolveStencilBuffer=D.resolveStencilBuffer,this.storeMultisampledColorBuffer=D.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=D.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=D.storeMultisampledStencilBuffer,D.depthTexture!==null)if(D.depthTexture.renderTarget===D){let $=D.depthTexture.clone();$.renderTarget=null,this.depthTexture=$}else this.depthTexture=D.depthTexture;else this.depthTexture=null;return this.samples=D.samples,this.multiview=D.multiview,this.useArrayDepthTexture=D.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Y3 extends WY{constructor(D=1,$=1,Y={}){super(D,$,Y);this.isWebGLRenderTarget=!0}}class sD extends P3{constructor(D=null,$=1,Y=1,X=1){super(null);this.isDataArrayTexture=!0,this.image={data:D,width:$,height:Y,depth:X},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(D){return super.copy(D),this.wrapR=D.wrapR,this}addLayerUpdate(D){this.layerUpdates.add(D)}clearLayerUpdates(){this.layerUpdates.clear()}}class QY extends P3{constructor(D=null,$=1,Y=1,X=1){super(null);this.isData3DTexture=!0,this.image={data:D,width:$,height:Y,depth:X},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(D){return super.copy(D),this.wrapR=D.wrapR,this}}class Z7{static{this.prototype.isMatrix4=!0}constructor(D,$,Y,X,N,K,M,J,L,E,U,W,G,C,O,R){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],D!==void 0)this.set(D,$,Y,X,N,K,M,J,L,E,U,W,G,C,O,R)}set(D,$,Y,X,N,K,M,J,L,E,U,W,G,C,O,R){let Q=this.elements;return Q[0]=D,Q[4]=$,Q[8]=Y,Q[12]=X,Q[1]=N,Q[5]=K,Q[9]=M,Q[13]=J,Q[2]=L,Q[6]=E,Q[10]=U,Q[14]=W,Q[3]=G,Q[7]=C,Q[11]=O,Q[15]=R,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Z7().fromArray(this.elements)}copy(D){let $=this.elements,Y=D.elements;return $[0]=Y[0],$[1]=Y[1],$[2]=Y[2],$[3]=Y[3],$[4]=Y[4],$[5]=Y[5],$[6]=Y[6],$[7]=Y[7],$[8]=Y[8],$[9]=Y[9],$[10]=Y[10],$[11]=Y[11],$[12]=Y[12],$[13]=Y[13],$[14]=Y[14],$[15]=Y[15],this}copyPosition(D){let $=this.elements,Y=D.elements;return $[12]=Y[12],$[13]=Y[13],$[14]=Y[14],this}setFromMatrix3(D){let $=D.elements;return this.set($[0],$[3],$[6],0,$[1],$[4],$[7],0,$[2],$[5],$[8],0,0,0,0,1),this}extractBasis(D,$,Y){if(this.determinantAffine()===0)return D.set(1,0,0),$.set(0,1,0),Y.set(0,0,1),this;return D.setFromMatrixColumn(this,0),$.setFromMatrixColumn(this,1),Y.setFromMatrixColumn(this,2),this}makeBasis(D,$,Y){return this.set(D.x,$.x,Y.x,0,D.y,$.y,Y.y,0,D.z,$.z,Y.z,0,0,0,0,1),this}extractRotation(D){if(D.determinantAffine()===0)return this.identity();let $=this.elements,Y=D.elements,X=1/u2.setFromMatrixColumn(D,0).length(),N=1/u2.setFromMatrixColumn(D,1).length(),K=1/u2.setFromMatrixColumn(D,2).length();return $[0]=Y[0]*X,$[1]=Y[1]*X,$[2]=Y[2]*X,$[3]=0,$[4]=Y[4]*N,$[5]=Y[5]*N,$[6]=Y[6]*N,$[7]=0,$[8]=Y[8]*K,$[9]=Y[9]*K,$[10]=Y[10]*K,$[11]=0,$[12]=0,$[13]=0,$[14]=0,$[15]=1,this}makeRotationFromEuler(D){let $=this.elements,Y=D.x,X=D.y,N=D.z,K=Math.cos(Y),M=Math.sin(Y),J=Math.cos(X),L=Math.sin(X),E=Math.cos(N),U=Math.sin(N);if(D.order==="XYZ"){let W=K*E,G=K*U,C=M*E,O=M*U;$[0]=J*E,$[4]=-J*U,$[8]=L,$[1]=G+C*L,$[5]=W-O*L,$[9]=-M*J,$[2]=O-W*L,$[6]=C+G*L,$[10]=K*J}else if(D.order==="YXZ"){let W=J*E,G=J*U,C=L*E,O=L*U;$[0]=W+O*M,$[4]=C*M-G,$[8]=K*L,$[1]=K*U,$[5]=K*E,$[9]=-M,$[2]=G*M-C,$[6]=O+W*M,$[10]=K*J}else if(D.order==="ZXY"){let W=J*E,G=J*U,C=L*E,O=L*U;$[0]=W-O*M,$[4]=-K*U,$[8]=C+G*M,$[1]=G+C*M,$[5]=K*E,$[9]=O-W*M,$[2]=-K*L,$[6]=M,$[10]=K*J}else if(D.order==="ZYX"){let W=K*E,G=K*U,C=M*E,O=M*U;$[0]=J*E,$[4]=C*L-G,$[8]=W*L+O,$[1]=J*U,$[5]=O*L+W,$[9]=G*L-C,$[2]=-L,$[6]=M*J,$[10]=K*J}else if(D.order==="YZX"){let W=K*J,G=K*L,C=M*J,O=M*L;$[0]=J*E,$[4]=O-W*U,$[8]=C*U+G,$[1]=U,$[5]=K*E,$[9]=-M*E,$[2]=-L*E,$[6]=G*U+C,$[10]=W-O*U}else if(D.order==="XZY"){let W=K*J,G=K*L,C=M*J,O=M*L;$[0]=J*E,$[4]=-U,$[8]=L*E,$[1]=W*U+O,$[5]=K*E,$[9]=G*U-C,$[2]=C*U-G,$[6]=M*E,$[10]=O*U+W}return $[3]=0,$[7]=0,$[11]=0,$[12]=0,$[13]=0,$[14]=0,$[15]=1,this}makeRotationFromQuaternion(D){return this.compose(Q1,D,Z1)}lookAt(D,$,Y){let X=this.elements;if(s3.subVectors(D,$),s3.lengthSq()===0)s3.z=1;if(s3.normalize(),p5.crossVectors(Y,s3),p5.lengthSq()===0){if(Math.abs(Y.z)===1)s3.x+=0.0001;else s3.z+=0.0001;s3.normalize(),p5.crossVectors(Y,s3)}return p5.normalize(),BD.crossVectors(s3,p5),X[0]=p5.x,X[4]=BD.x,X[8]=s3.x,X[1]=p5.y,X[5]=BD.y,X[9]=s3.y,X[2]=p5.z,X[6]=BD.z,X[10]=s3.z,this}multiply(D){return this.multiplyMatrices(this,D)}premultiply(D){return this.multiplyMatrices(D,this)}multiplyMatrices(D,$){let Y=D.elements,X=$.elements,N=this.elements,K=Y[0],M=Y[4],J=Y[8],L=Y[12],E=Y[1],U=Y[5],W=Y[9],G=Y[13],C=Y[2],O=Y[6],R=Y[10],Q=Y[14],Z=Y[3],q=Y[7],F=Y[11],B=Y[15],V=X[0],A=X[4],H=X[8],P=X[12],w=X[1],j=X[5],I=X[9],T=X[13],_=X[2],k=X[6],z=X[10],f=X[14],p=X[3],a=X[7],g=X[11],i=X[15];return N[0]=K*V+M*w+J*_+L*p,N[4]=K*A+M*j+J*k+L*a,N[8]=K*H+M*I+J*z+L*g,N[12]=K*P+M*T+J*f+L*i,N[1]=E*V+U*w+W*_+G*p,N[5]=E*A+U*j+W*k+G*a,N[9]=E*H+U*I+W*z+G*g,N[13]=E*P+U*T+W*f+G*i,N[2]=C*V+O*w+R*_+Q*p,N[6]=C*A+O*j+R*k+Q*a,N[10]=C*H+O*I+R*z+Q*g,N[14]=C*P+O*T+R*f+Q*i,N[3]=Z*V+q*w+F*_+B*p,N[7]=Z*A+q*j+F*k+B*a,N[11]=Z*H+q*I+F*z+B*g,N[15]=Z*P+q*T+F*f+B*i,this}multiplyScalar(D){let $=this.elements;return $[0]*=D,$[4]*=D,$[8]*=D,$[12]*=D,$[1]*=D,$[5]*=D,$[9]*=D,$[13]*=D,$[2]*=D,$[6]*=D,$[10]*=D,$[14]*=D,$[3]*=D,$[7]*=D,$[11]*=D,$[15]*=D,this}determinant(){let D=this.elements,$=D[0],Y=D[4],X=D[8],N=D[12],K=D[1],M=D[5],J=D[9],L=D[13],E=D[2],U=D[6],W=D[10],G=D[14],C=D[3],O=D[7],R=D[11],Q=D[15],Z=J*G-L*W,q=M*G-L*U,F=M*W-J*U,B=K*G-L*E,V=K*W-J*E,A=K*U-M*E;return $*(O*Z-R*q+Q*F)-Y*(C*Z-R*B+Q*V)+X*(C*q-O*B+Q*A)-N*(C*F-O*V+R*A)}determinantAffine(){let D=this.elements,$=D[0],Y=D[4],X=D[8],N=D[1],K=D[5],M=D[9],J=D[2],L=D[6],E=D[10];return $*(K*E-M*L)-Y*(N*E-M*J)+X*(N*L-K*J)}transpose(){let D=this.elements,$;return $=D[1],D[1]=D[4],D[4]=$,$=D[2],D[2]=D[8],D[8]=$,$=D[6],D[6]=D[9],D[9]=$,$=D[3],D[3]=D[12],D[12]=$,$=D[7],D[7]=D[13],D[13]=$,$=D[11],D[11]=D[14],D[14]=$,this}setPosition(D,$,Y){let X=this.elements;if(D.isVector3)X[12]=D.x,X[13]=D.y,X[14]=D.z;else X[12]=D,X[13]=$,X[14]=Y;return this}invert(){let D=this.elements,$=D[0],Y=D[1],X=D[2],N=D[3],K=D[4],M=D[5],J=D[6],L=D[7],E=D[8],U=D[9],W=D[10],G=D[11],C=D[12],O=D[13],R=D[14],Q=D[15],Z=$*M-Y*K,q=$*J-X*K,F=$*L-N*K,B=Y*J-X*M,V=Y*L-N*M,A=X*L-N*J,H=E*O-U*C,P=E*R-W*C,w=E*Q-G*C,j=U*R-W*O,I=U*Q-G*O,T=W*Q-G*R,_=Z*T-q*I+F*j+B*w-V*P+A*H;if(_===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/_;return D[0]=(M*T-J*I+L*j)*k,D[1]=(X*I-Y*T-N*j)*k,D[2]=(O*A-R*V+Q*B)*k,D[3]=(W*V-U*A-G*B)*k,D[4]=(J*w-K*T-L*P)*k,D[5]=($*T-X*w+N*P)*k,D[6]=(R*F-C*A-Q*q)*k,D[7]=(E*A-W*F+G*q)*k,D[8]=(K*I-M*w+L*H)*k,D[9]=(Y*w-$*I-N*H)*k,D[10]=(C*V-O*F+Q*Z)*k,D[11]=(U*F-E*V-G*Z)*k,D[12]=(M*P-K*j-J*H)*k,D[13]=($*j-Y*P+X*H)*k,D[14]=(O*q-C*B-R*Z)*k,D[15]=(E*B-U*q+W*Z)*k,this}scale(D){let $=this.elements,Y=D.x,X=D.y,N=D.z;return $[0]*=Y,$[4]*=X,$[8]*=N,$[1]*=Y,$[5]*=X,$[9]*=N,$[2]*=Y,$[6]*=X,$[10]*=N,$[3]*=Y,$[7]*=X,$[11]*=N,this}getMaxScaleOnAxis(){let D=this.elements,$=D[0]*D[0]+D[1]*D[1]+D[2]*D[2],Y=D[4]*D[4]+D[5]*D[5]+D[6]*D[6],X=D[8]*D[8]+D[9]*D[9]+D[10]*D[10];return Math.sqrt(Math.max($,Y,X))}makeTranslation(D,$,Y){if(D.isVector3)this.set(1,0,0,D.x,0,1,0,D.y,0,0,1,D.z,0,0,0,1);else this.set(1,0,0,D,0,1,0,$,0,0,1,Y,0,0,0,1);return this}makeRotationX(D){let $=Math.cos(D),Y=Math.sin(D);return this.set(1,0,0,0,0,$,-Y,0,0,Y,$,0,0,0,0,1),this}makeRotationY(D){let $=Math.cos(D),Y=Math.sin(D);return this.set($,0,Y,0,0,1,0,0,-Y,0,$,0,0,0,0,1),this}makeRotationZ(D){let $=Math.cos(D),Y=Math.sin(D);return this.set($,-Y,0,0,Y,$,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(D,$){let Y=Math.cos($),X=Math.sin($),N=1-Y,K=D.x,M=D.y,J=D.z,L=N*K,E=N*M;return this.set(L*K+Y,L*M-X*J,L*J+X*M,0,L*M+X*J,E*M+Y,E*J-X*K,0,L*J-X*M,E*J+X*K,N*J*J+Y,0,0,0,0,1),this}makeScale(D,$,Y){return this.set(D,0,0,0,0,$,0,0,0,0,Y,0,0,0,0,1),this}makeShear(D,$,Y,X,N,K){return this.set(1,Y,N,0,D,1,K,0,$,X,1,0,0,0,0,1),this}compose(D,$,Y){let X=this.elements,N=$._x,K=$._y,M=$._z,J=$._w,L=N+N,E=K+K,U=M+M,W=N*L,G=N*E,C=N*U,O=K*E,R=K*U,Q=M*U,Z=J*L,q=J*E,F=J*U,B=Y.x,V=Y.y,A=Y.z;return X[0]=(1-(O+Q))*B,X[1]=(G+F)*B,X[2]=(C-q)*B,X[3]=0,X[4]=(G-F)*V,X[5]=(1-(W+Q))*V,X[6]=(R+Z)*V,X[7]=0,X[8]=(C+q)*A,X[9]=(R-Z)*A,X[10]=(1-(W+O))*A,X[11]=0,X[12]=D.x,X[13]=D.y,X[14]=D.z,X[15]=1,this}decompose(D,$,Y){let X=this.elements;D.x=X[12],D.y=X[13],D.z=X[14];let N=this.determinantAffine();if(N===0)return Y.set(1,1,1),$.identity(),this;let K=u2.set(X[0],X[1],X[2]).length(),M=u2.set(X[4],X[5],X[6]).length(),J=u2.set(X[8],X[9],X[10]).length();if(N<0)K=-K;J5.copy(this);let L=1/K,E=1/M,U=1/J;return J5.elements[0]*=L,J5.elements[1]*=L,J5.elements[2]*=L,J5.elements[4]*=E,J5.elements[5]*=E,J5.elements[6]*=E,J5.elements[8]*=U,J5.elements[9]*=U,J5.elements[10]*=U,$.setFromRotationMatrix(J5),Y.x=K,Y.y=M,Y.z=J,this}makePerspective(D,$,Y,X,N,K,M=2000,J=!1){let L=this.elements,E=2*N/($-D),U=2*N/(Y-X),W=($+D)/($-D),G=(Y+X)/(Y-X),C,O;if(J)C=N/(K-N),O=K*N/(K-N);else if(M===2000)C=-(K+N)/(K-N),O=-2*K*N/(K-N);else if(M===2001)C=-K/(K-N),O=-K*N/(K-N);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+M);return L[0]=E,L[4]=0,L[8]=W,L[12]=0,L[1]=0,L[5]=U,L[9]=G,L[13]=0,L[2]=0,L[6]=0,L[10]=C,L[14]=O,L[3]=0,L[7]=0,L[11]=-1,L[15]=0,this}makeOrthographic(D,$,Y,X,N,K,M=2000,J=!1){let L=this.elements,E=2/($-D),U=2/(Y-X),W=-($+D)/($-D),G=-(Y+X)/(Y-X),C,O;if(J)C=1/(K-N),O=K/(K-N);else if(M===2000)C=-2/(K-N),O=-(K+N)/(K-N);else if(M===2001)C=-1/(K-N),O=-N/(K-N);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+M);return L[0]=E,L[4]=0,L[8]=0,L[12]=W,L[1]=0,L[5]=U,L[9]=0,L[13]=G,L[2]=0,L[6]=0,L[10]=C,L[14]=O,L[3]=0,L[7]=0,L[11]=0,L[15]=1,this}equals(D){let $=this.elements,Y=D.elements;for(let X=0;X<16;X++)if($[X]!==Y[X])return!1;return!0}fromArray(D,$=0){for(let Y=0;Y<16;Y++)this.elements[Y]=D[Y+$];return this}toArray(D=[],$=0){let Y=this.elements;return D[$]=Y[0],D[$+1]=Y[1],D[$+2]=Y[2],D[$+3]=Y[3],D[$+4]=Y[4],D[$+5]=Y[5],D[$+6]=Y[6],D[$+7]=Y[7],D[$+8]=Y[8],D[$+9]=Y[9],D[$+10]=Y[10],D[$+11]=Y[11],D[$+12]=Y[12],D[$+13]=Y[13],D[$+14]=Y[14],D[$+15]=Y[15],D}}var u2=new c,J5=new Z7,Q1=new c(0,0,0),Z1=new c(1,1,1),p5=new c,BD=new c,s3=new c,HX=new Z7,BX=new c7;class G5{constructor(D=0,$=0,Y=0,X=G5.DEFAULT_ORDER){this.isEuler=!0,this._x=D,this._y=$,this._z=Y,this._order=X}get x(){return this._x}set x(D){this._x=D,this._onChangeCallback()}get y(){return this._y}set y(D){this._y=D,this._onChangeCallback()}get z(){return this._z}set z(D){this._z=D,this._onChangeCallback()}get order(){return this._order}set order(D){this._order=D,this._onChangeCallback()}set(D,$,Y,X=this._order){return this._x=D,this._y=$,this._z=Y,this._order=X,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(D){return this._x=D._x,this._y=D._y,this._z=D._z,this._order=D._order,this._onChangeCallback(),this}setFromRotationMatrix(D,$=this._order,Y=!0){let X=D.elements,N=X[0],K=X[4],M=X[8],J=X[1],L=X[5],E=X[9],U=X[2],W=X[6],G=X[10];switch($){case"XYZ":if(this._y=Math.asin(h7(M,-1,1)),Math.abs(M)<0.9999999)this._x=Math.atan2(-E,G),this._z=Math.atan2(-K,N);else this._x=Math.atan2(W,L),this._z=0;break;case"YXZ":if(this._x=Math.asin(-h7(E,-1,1)),Math.abs(E)<0.9999999)this._y=Math.atan2(M,G),this._z=Math.atan2(J,L);else this._y=Math.atan2(-U,N),this._z=0;break;case"ZXY":if(this._x=Math.asin(h7(W,-1,1)),Math.abs(W)<0.9999999)this._y=Math.atan2(-U,G),this._z=Math.atan2(-K,L);else this._y=0,this._z=Math.atan2(J,N);break;case"ZYX":if(this._y=Math.asin(-h7(U,-1,1)),Math.abs(U)<0.9999999)this._x=Math.atan2(W,G),this._z=Math.atan2(J,N);else this._x=0,this._z=Math.atan2(-K,L);break;case"YZX":if(this._z=Math.asin(h7(J,-1,1)),Math.abs(J)<0.9999999)this._x=Math.atan2(-E,L),this._y=Math.atan2(-U,N);else this._x=0,this._y=Math.atan2(M,G);break;case"XZY":if(this._z=Math.asin(-h7(K,-1,1)),Math.abs(K)<0.9999999)this._x=Math.atan2(W,L),this._y=Math.atan2(M,N);else this._x=Math.atan2(-E,G),this._y=0;break;default:Q7("Euler: .setFromRotationMatrix() encountered an unknown order: "+$)}if(this._order=$,Y===!0)this._onChangeCallback();return this}setFromQuaternion(D,$,Y){return HX.makeRotationFromQuaternion(D),this.setFromRotationMatrix(HX,$,Y)}setFromVector3(D,$=this._order){return this.set(D.x,D.y,D.z,$)}reorder(D){return BX.setFromEuler(this),this.setFromQuaternion(BX,D)}equals(D){return D._x===this._x&&D._y===this._y&&D._z===this._z&&D._order===this._order}fromArray(D){if(this._x=D[0],this._y=D[1],this._z=D[2],D[3]!==void 0)this._order=D[3];return this._onChangeCallback(),this}toArray(D=[],$=0){return D[$]=this._x,D[$+1]=this._y,D[$+2]=this._z,D[$+3]=this._order,D}_onChange(D){return this._onChangeCallback=D,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}G5.DEFAULT_ORDER="XYZ";class oD{constructor(){this.mask=1}set(D){this.mask=(1<<D|0)>>>0}enable(D){this.mask|=1<<D|0}enableAll(){this.mask=-1}toggle(D){this.mask^=1<<D|0}disable(D){this.mask&=~(1<<D|0)}disableAll(){this.mask=0}test(D){return(this.mask&D.mask)!==0}isEnabled(D){return(this.mask&(1<<D|0))!==0}}var H1=0,UX=new c,l2=new c7,P5=new Z7,UD=new c,V0=new c,B1=new c,U1=new c7,CX=new c(1,0,0),FX=new c(0,1,0),OX=new c(0,0,1),qX={type:"added"},C1={type:"removed"},d2={type:"childadded",child:null},n4={type:"childremoved",child:null};class G3 extends j5{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:H1++}),this.uuid=r5(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=G3.DEFAULT_UP.clone();let D=new c,$=new G5,Y=new c7,X=new c(1,1,1);function N(){Y.setFromEuler($,!1)}function K(){$.setFromQuaternion(Y,void 0,!1)}$._onChange(N),Y._onChange(K),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:D},rotation:{configurable:!0,enumerable:!0,value:$},quaternion:{configurable:!0,enumerable:!0,value:Y},scale:{configurable:!0,enumerable:!0,value:X},modelViewMatrix:{value:new Z7},normalMatrix:{value:new O7}}),this.matrix=new Z7,this.matrixWorld=new Z7,this.matrixAutoUpdate=G3.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=G3.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new oD,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(D){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(D),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(D){return this.quaternion.premultiply(D),this}setRotationFromAxisAngle(D,$){this.quaternion.setFromAxisAngle(D,$)}setRotationFromEuler(D){this.quaternion.setFromEuler(D,!0)}setRotationFromMatrix(D){this.quaternion.setFromRotationMatrix(D)}setRotationFromQuaternion(D){this.quaternion.copy(D)}rotateOnAxis(D,$){return l2.setFromAxisAngle(D,$),this.quaternion.multiply(l2),this}rotateOnWorldAxis(D,$){return l2.setFromAxisAngle(D,$),this.quaternion.premultiply(l2),this}rotateX(D){return this.rotateOnAxis(CX,D)}rotateY(D){return this.rotateOnAxis(FX,D)}rotateZ(D){return this.rotateOnAxis(OX,D)}translateOnAxis(D,$){return UX.copy(D).applyQuaternion(this.quaternion),this.position.add(UX.multiplyScalar($)),this}translateX(D){return this.translateOnAxis(CX,D)}translateY(D){return this.translateOnAxis(FX,D)}translateZ(D){return this.translateOnAxis(OX,D)}localToWorld(D){return this.updateWorldMatrix(!0,!1),D.applyMatrix4(this.matrixWorld)}worldToLocal(D){return this.updateWorldMatrix(!0,!1),D.applyMatrix4(P5.copy(this.matrixWorld).invert())}lookAt(D,$,Y){if(D.isVector3)UD.copy(D);else UD.set(D,$,Y);let X=this.parent;if(this.updateWorldMatrix(!0,!1),V0.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)P5.lookAt(V0,UD,this.up);else P5.lookAt(UD,V0,this.up);if(this.quaternion.setFromRotationMatrix(P5),X)P5.extractRotation(X.matrixWorld),l2.setFromRotationMatrix(P5),this.quaternion.premultiply(l2.invert())}add(D){if(arguments.length>1){for(let $=0;$<arguments.length;$++)this.add(arguments[$]);return this}if(D===this)return U7("Object3D.add: object can't be added as a child of itself.",D),this;if(D&&D.isObject3D)D.removeFromParent(),D.parent=this,this.children.push(D),D.dispatchEvent(qX),d2.child=D,this.dispatchEvent(d2),d2.child=null;else U7("Object3D.add: object not an instance of THREE.Object3D.",D);return this}remove(D){if(arguments.length>1){for(let Y=0;Y<arguments.length;Y++)this.remove(arguments[Y]);return this}let $=this.children.indexOf(D);if($!==-1)D.parent=null,this.children.splice($,1),D.dispatchEvent(C1),n4.child=D,this.dispatchEvent(n4),n4.child=null;return this}removeFromParent(){let D=this.parent;if(D!==null)D.remove(this);return this}clear(){return this.remove(...this.children)}attach(D){if(this.updateWorldMatrix(!0,!1),P5.copy(this.matrixWorld).invert(),D.parent!==null)D.parent.updateWorldMatrix(!0,!1),P5.multiply(D.parent.matrixWorld);return D.applyMatrix4(P5),D.removeFromParent(),D.parent=this,this.children.push(D),D.updateWorldMatrix(!1,!0),D.dispatchEvent(qX),d2.child=D,this.dispatchEvent(d2),d2.child=null,this}getObjectById(D){return this.getObjectByProperty("id",D)}getObjectByName(D){return this.getObjectByProperty("name",D)}getObjectByProperty(D,$){if(this[D]===$)return this;for(let Y=0,X=this.children.length;Y<X;Y++){let K=this.children[Y].getObjectByProperty(D,$);if(K!==void 0)return K}return}getObjectsByProperty(D,$,Y=[]){if(this[D]===$)Y.push(this);let X=this.children;for(let N=0,K=X.length;N<K;N++)X[N].getObjectsByProperty(D,$,Y);return Y}getWorldPosition(D){return this.updateWorldMatrix(!0,!1),D.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(D){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(V0,D,B1),D}getWorldScale(D){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(V0,U1,D),D}getWorldDirection(D){this.updateWorldMatrix(!0,!1);let $=this.matrixWorld.elements;return D.set($[8],$[9],$[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(D){D(this);let $=this.children;for(let Y=0,X=$.length;Y<X;Y++)$[Y].traverse(D)}traverseVisible(D){if(this.visible===!1)return;D(this);let $=this.children;for(let Y=0,X=$.length;Y<X;Y++)$[Y].traverseVisible(D)}traverseAncestors(D){let $=this.parent;if($!==null)D($),$.traverseAncestors(D)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let D=this.pivot;if(D!==null){let{x:$,y:Y,z:X}=D,N=this.matrix.elements;N[12]+=$-N[0]*$-N[4]*Y-N[8]*X,N[13]+=Y-N[1]*$-N[5]*Y-N[9]*X,N[14]+=X-N[2]*$-N[6]*Y-N[10]*X}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(D){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||D){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,D=!0}let $=this.children;for(let Y=0,X=$.length;Y<X;Y++)$[Y].updateMatrixWorld(D)}updateWorldMatrix(D,$,Y=!1){let X=this.parent;if(D===!0&&X!==null)X.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||Y){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,Y=!0}if($===!0){let N=this.children;for(let K=0,M=N.length;K<M;K++)N[K].updateWorldMatrix(!1,!0,Y)}}toJSON(D){let $=D===void 0||typeof D==="string",Y={};if($)D={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},Y.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let X={};if(X.uuid=this.uuid,X.type=this.type,X.name=this.name,X.castShadow=this.castShadow,X.receiveShadow=this.receiveShadow,X.visible=this.visible,X.frustumCulled=this.frustumCulled,X.renderOrder=this.renderOrder,X.static=this.static,X.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0)X.userData=this.userData;if(X.layers=this.layers.mask,X.matrix=this.matrix.toArray(),X.up=this.up.toArray(),this.pivot!==null)X.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)X.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)X.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isInstancedMesh){if(X.type="InstancedMesh",X.count=this.count,X.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)X.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(X.type="BatchedMesh",X.perObjectFrustumCulled=this.perObjectFrustumCulled,X.sortObjects=this.sortObjects,X.drawRanges=this._drawRanges,X.reservedRanges=this._reservedRanges,X.geometryInfo=this._geometryInfo.map((M)=>({...M,boundingBox:M.boundingBox?M.boundingBox.toJSON():void 0,boundingSphere:M.boundingSphere?M.boundingSphere.toJSON():void 0})),X.instanceInfo=this._instanceInfo.map((M)=>({...M})),X.availableInstanceIds=this._availableInstanceIds.slice(),X.availableGeometryIds=this._availableGeometryIds.slice(),X.nextIndexStart=this._nextIndexStart,X.nextVertexStart=this._nextVertexStart,X.geometryCount=this._geometryCount,X.maxInstanceCount=this._maxInstanceCount,X.maxVertexCount=this._maxVertexCount,X.maxIndexCount=this._maxIndexCount,X.geometryInitialized=this._geometryInitialized,X.matricesTexture=this._matricesTexture.toJSON(D),X.indirectTexture=this._indirectTexture.toJSON(D),this._colorsTexture!==null)X.colorsTexture=this._colorsTexture.toJSON(D);if(this.boundingSphere!==null)X.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)X.boundingBox=this.boundingBox.toJSON()}function N(M,J){if(M[J.uuid]===void 0)M[J.uuid]=J.toJSON(D);return J.uuid}if(this.isScene){if(this.background){if(this.background.isColor)X.background=this.background.toJSON();else if(this.background.isTexture)X.background=this.background.toJSON(D).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)X.environment=this.environment.toJSON(D).uuid}else if(this.isMesh||this.isLine||this.isPoints){X.geometry=N(D.geometries,this.geometry);let M=this.geometry.parameters;if(M!==void 0&&M.shapes!==void 0){let J=M.shapes;if(Array.isArray(J))for(let L=0,E=J.length;L<E;L++){let U=J[L];N(D.shapes,U)}else N(D.shapes,J)}}if(this.isSkinnedMesh){if(X.bindMode=this.bindMode,X.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)N(D.skeletons,this.skeleton),X.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let M=[];for(let J=0,L=this.material.length;J<L;J++)M.push(N(D.materials,this.material[J]));X.material=M}else X.material=N(D.materials,this.material);if(this.children.length>0){X.children=[];for(let M=0;M<this.children.length;M++)X.children.push(this.children[M].toJSON(D).object)}if(this.animations.length>0){X.animations=[];for(let M=0;M<this.animations.length;M++){let J=this.animations[M];X.animations.push(N(D.animations,J))}}if($){let M=K(D.geometries),J=K(D.materials),L=K(D.textures),E=K(D.images),U=K(D.shapes),W=K(D.skeletons),G=K(D.animations),C=K(D.nodes);if(M.length>0)Y.geometries=M;if(J.length>0)Y.materials=J;if(L.length>0)Y.textures=L;if(E.length>0)Y.images=E;if(U.length>0)Y.shapes=U;if(W.length>0)Y.skeletons=W;if(G.length>0)Y.animations=G;if(C.length>0)Y.nodes=C}return Y.object=X,Y;function K(M){let J=[];for(let L in M){let E=M[L];delete E.metadata,J.push(E)}return J}}clone(D){return new this.constructor().copy(this,D)}copy(D,$=!0){if(this.name=D.name,this.up.copy(D.up),this.position.copy(D.position),this.rotation.order=D.rotation.order,this.quaternion.copy(D.quaternion),this.scale.copy(D.scale),this.pivot=D.pivot!==null?D.pivot.clone():null,this.matrix.copy(D.matrix),this.matrixWorld.copy(D.matrixWorld),this.matrixAutoUpdate=D.matrixAutoUpdate,this.matrixWorldAutoUpdate=D.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=D.matrixWorldNeedsUpdate,this.layers.mask=D.layers.mask,this.visible=D.visible,this.castShadow=D.castShadow,this.receiveShadow=D.receiveShadow,this.frustumCulled=D.frustumCulled,this.renderOrder=D.renderOrder,this.static=D.static,this.animations=D.animations.slice(),this.userData=JSON.parse(JSON.stringify(D.userData)),$===!0)for(let Y=0;Y<D.children.length;Y++){let X=D.children[Y];this.add(X.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}G3.DEFAULT_UP=new c(0,1,0);G3.DEFAULT_MATRIX_AUTO_UPDATE=!0;G3.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class n5 extends G3{constructor(){super();this.isGroup=!0,this.type="Group"}}var F1={type:"move"};class u0{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new n5,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new n5,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new c,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new c;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new n5,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new c,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new c,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(D){if(this._targetRay!==null)this._targetRay.dispatchEvent(D);if(this._grip!==null)this._grip.dispatchEvent(D);if(this._hand!==null)this._hand.dispatchEvent(D);return this}connect(D){if(D&&D.hand){let $=this._hand;if($)for(let Y of D.hand.values())this._getHandJoint($,Y)}return this.dispatchEvent({type:"connected",data:D}),this}disconnect(D){if(this.dispatchEvent({type:"disconnected",data:D}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(D,$,Y){let X=null,N=null,K=null,M=this._targetRay,J=this._grip,L=this._hand;if(D&&$.session.visibilityState!=="visible-blurred"){if(L&&D.hand){K=!0;for(let O of D.hand.values()){let R=$.getJointPose(O,Y),Q=this._getHandJoint(L,O);if(R!==null)Q.matrix.fromArray(R.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldNeedsUpdate=!0,Q.jointRadius=R.radius;Q.visible=R!==null}let E=L.joints["index-finger-tip"],U=L.joints["thumb-tip"],W=E.position.distanceTo(U.position),G=0.02,C=0.005;if(L.inputState.pinching&&W>G+C)L.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:D.handedness,target:this});else if(!L.inputState.pinching&&W<=G-C)L.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:D.handedness,target:this})}else if(J!==null&&D.gripSpace){if(N=$.getPose(D.gripSpace,Y),N!==null){if(J.matrix.fromArray(N.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.matrixWorldNeedsUpdate=!0,N.linearVelocity)J.hasLinearVelocity=!0,J.linearVelocity.copy(N.linearVelocity);else J.hasLinearVelocity=!1;if(N.angularVelocity)J.hasAngularVelocity=!0,J.angularVelocity.copy(N.angularVelocity);else J.hasAngularVelocity=!1;if(J.eventsEnabled)J.dispatchEvent({type:"gripUpdated",data:D,target:this})}}if(M!==null){if(X=$.getPose(D.targetRaySpace,Y),X===null&&N!==null)X=N;if(X!==null){if(M.matrix.fromArray(X.transform.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale),M.matrixWorldNeedsUpdate=!0,X.linearVelocity)M.hasLinearVelocity=!0,M.linearVelocity.copy(X.linearVelocity);else M.hasLinearVelocity=!1;if(X.angularVelocity)M.hasAngularVelocity=!0,M.angularVelocity.copy(X.angularVelocity);else M.hasAngularVelocity=!1;this.dispatchEvent(F1)}}}if(M!==null)M.visible=X!==null;if(J!==null)J.visible=N!==null;if(L!==null)L.visible=K!==null;return this}_getHandJoint(D,$){if(D.joints[$.jointName]===void 0){let Y=new n5;Y.matrixAutoUpdate=!1,Y.visible=!1,D.joints[$.jointName]=Y,D.add(Y)}return D.joints[$.jointName]}}var mN={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},u5={h:0,s:0,l:0},CD={h:0,s:0,l:0};function i4(D,$,Y){if(Y<0)Y+=1;if(Y>1)Y-=1;if(Y<0.16666666666666666)return D+($-D)*6*Y;if(Y<0.5)return $;if(Y<0.6666666666666666)return D+($-D)*6*(0.6666666666666666-Y);return D}class E7{constructor(D,$,Y){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(D,$,Y)}set(D,$,Y){if($===void 0&&Y===void 0){let X=D;if(X&&X.isColor)this.copy(X);else if(typeof X==="number")this.setHex(X);else if(typeof X==="string")this.setStyle(X)}else this.setRGB(D,$,Y);return this}setScalar(D){return this.r=D,this.g=D,this.b=D,this}setHex(D,$="srgb"){return D=Math.floor(D),this.r=(D>>16&255)/255,this.g=(D>>8&255)/255,this.b=(D&255)/255,y7.colorSpaceToWorking(this,$),this}setRGB(D,$,Y,X=y7.workingColorSpace){return this.r=D,this.g=$,this.b=Y,y7.colorSpaceToWorking(this,X),this}setHSL(D,$,Y,X=y7.workingColorSpace){if(D=L1(D,1),$=h7($,0,1),Y=h7(Y,0,1),$===0)this.r=this.g=this.b=Y;else{let N=Y<=0.5?Y*(1+$):Y+$-Y*$,K=2*Y-N;this.r=i4(K,N,D+0.3333333333333333),this.g=i4(K,N,D),this.b=i4(K,N,D-0.3333333333333333)}return y7.colorSpaceToWorking(this,X),this}setStyle(D,$="srgb"){function Y(N){if(N===void 0)return;if(parseFloat(N)<1)Q7("Color: Alpha component of "+D+" will be ignored.")}let X;if(X=/^(\w+)\(([^\)]*)\)/.exec(D)){let N,K=X[1],M=X[2];switch(K){case"rgb":case"rgba":if(N=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(M))return Y(N[4]),this.setRGB(Math.min(255,parseInt(N[1],10))/255,Math.min(255,parseInt(N[2],10))/255,Math.min(255,parseInt(N[3],10))/255,$);if(N=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(M))return Y(N[4]),this.setRGB(Math.min(100,parseFloat(N[1]))/100,Math.min(100,parseFloat(N[2]))/100,Math.min(100,parseFloat(N[3]))/100,$);break;case"hsl":case"hsla":if(N=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(M))return Y(N[4]),this.setHSL(parseFloat(N[1])/360,parseFloat(N[2])/100,parseFloat(N[3])/100,$);break;default:Q7("Color: Unknown color model "+D)}}else if(X=/^\#([A-Fa-f\d]+)$/.exec(D)){let N=X[1],K=N.length;if(K===3)return this.setRGB(parseInt(N.charAt(0),16)/15,parseInt(N.charAt(1),16)/15,parseInt(N.charAt(2),16)/15,$);else if(K===6)return this.setHex(parseInt(N,16),$);else Q7("Color: Invalid hex color "+D)}else if(D&&D.length>0)return this.setColorName(D,$);return this}setColorName(D,$="srgb"){let Y=mN[D.toLowerCase()];if(Y!==void 0)this.setHex(Y,$);else Q7("Color: Unknown color "+D);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(D){return this.r=D.r,this.g=D.g,this.b=D.b,this}copySRGBToLinear(D){return this.r=k5(D.r),this.g=k5(D.g),this.b=k5(D.b),this}copyLinearToSRGB(D){return this.r=$0(D.r),this.g=$0(D.g),this.b=$0(D.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(D="srgb"){return y7.workingToColorSpace(S3.copy(this),D),Math.round(h7(S3.r*255,0,255))*65536+Math.round(h7(S3.g*255,0,255))*256+Math.round(h7(S3.b*255,0,255))}getHexString(D="srgb"){return("000000"+this.getHex(D).toString(16)).slice(-6)}getHSL(D,$=y7.workingColorSpace){y7.workingToColorSpace(S3.copy(this),$);let{r:Y,g:X,b:N}=S3,K=Math.max(Y,X,N),M=Math.min(Y,X,N),J,L,E=(M+K)/2;if(M===K)J=0,L=0;else{let U=K-M;switch(L=E<=0.5?U/(K+M):U/(2-K-M),K){case Y:J=(X-N)/U+(X<N?6:0);break;case X:J=(N-Y)/U+2;break;case N:J=(Y-X)/U+4;break}J/=6}return D.h=J,D.s=L,D.l=E,D}getRGB(D,$=y7.workingColorSpace){return y7.workingToColorSpace(S3.copy(this),$),D.r=S3.r,D.g=S3.g,D.b=S3.b,D}getStyle(D="srgb"){y7.workingToColorSpace(S3.copy(this),D);let{r:$,g:Y,b:X}=S3;if(D!=="srgb")return`color(${D} ${$.toFixed(3)} ${Y.toFixed(3)} ${X.toFixed(3)})`;return`rgb(${Math.round($*255)},${Math.round(Y*255)},${Math.round(X*255)})`}offsetHSL(D,$,Y){return this.getHSL(u5),this.setHSL(u5.h+D,u5.s+$,u5.l+Y)}add(D){return this.r+=D.r,this.g+=D.g,this.b+=D.b,this}addColors(D,$){return this.r=D.r+$.r,this.g=D.g+$.g,this.b=D.b+$.b,this}addScalar(D){return this.r+=D,this.g+=D,this.b+=D,this}sub(D){return this.r=Math.max(0,this.r-D.r),this.g=Math.max(0,this.g-D.g),this.b=Math.max(0,this.b-D.b),this}multiply(D){return this.r*=D.r,this.g*=D.g,this.b*=D.b,this}multiplyScalar(D){return this.r*=D,this.g*=D,this.b*=D,this}lerp(D,$){return this.r+=(D.r-this.r)*$,this.g+=(D.g-this.g)*$,this.b+=(D.b-this.b)*$,this}lerpColors(D,$,Y){return this.r=D.r+($.r-D.r)*Y,this.g=D.g+($.g-D.g)*Y,this.b=D.b+($.b-D.b)*Y,this}lerpHSL(D,$){this.getHSL(u5),D.getHSL(CD);let Y=p4(u5.h,CD.h,$),X=p4(u5.s,CD.s,$),N=p4(u5.l,CD.l,$);return this.setHSL(Y,X,N),this}setFromVector3(D){return this.r=D.x,this.g=D.y,this.b=D.z,this}applyMatrix3(D){let $=this.r,Y=this.g,X=this.b,N=D.elements;return this.r=N[0]*$+N[3]*Y+N[6]*X,this.g=N[1]*$+N[4]*Y+N[7]*X,this.b=N[2]*$+N[5]*Y+N[8]*X,this}equals(D){return D.r===this.r&&D.g===this.g&&D.b===this.b}fromArray(D,$=0){return this.r=D[$],this.g=D[$+1],this.b=D[$+2],this}toArray(D=[],$=0){return D[$]=this.r,D[$+1]=this.g,D[$+2]=this.b,D}fromBufferAttribute(D,$){return this.r=D.getX($),this.g=D.getY($),this.b=D.getZ($),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var S3=new E7;E7.NAMES=mN;class l0{constructor(D,$=0.00025){this.isFogExp2=!0,this.name="",this.color=new E7(D),this.density=$}clone(){return new l0(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class q2 extends G3{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new G5,this.environmentIntensity=1,this.environmentRotation=new G5,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(D,$){return super.copy(D,$),this.background=D.background!==null?D.background.clone():null,this.environment=D.environment!==null?D.environment.clone():null,this.fog=D.fog!==null?D.fog.clone():null,this.backgroundBlurriness=D.backgroundBlurriness,this.backgroundIntensity=D.backgroundIntensity,this.backgroundRotation.copy(D.backgroundRotation),this.environmentIntensity=D.environmentIntensity,this.environmentRotation.copy(D.environmentRotation),this.overrideMaterial=D.overrideMaterial!==null?D.overrideMaterial.clone():null,this.matrixAutoUpdate=D.matrixAutoUpdate,this}toJSON(D){let $=super.toJSON(D);if(this.fog!==null)$.object.fog=this.fog.toJSON();return $.object.backgroundBlurriness=this.backgroundBlurriness,$.object.backgroundIntensity=this.backgroundIntensity,$.object.backgroundRotation=this.backgroundRotation.toArray(),$.object.environmentIntensity=this.environmentIntensity,$.object.environmentRotation=this.environmentRotation.toArray(),$}}var L5=new c,_5=new c,s4=new c,A5=new c,c2=new c,n2=new c,RX=new c,o4=new c,a4=new c,r4=new c,t4=new d7,e4=new d7,D$=new d7;class e3{constructor(D=new c,$=new c,Y=new c){this.a=D,this.b=$,this.c=Y}static getNormal(D,$,Y,X){X.subVectors(Y,$),L5.subVectors(D,$),X.cross(L5);let N=X.lengthSq();if(N>0)return X.multiplyScalar(1/Math.sqrt(N));return X.set(0,0,0)}static getBarycoord(D,$,Y,X,N){L5.subVectors(X,$),_5.subVectors(Y,$),s4.subVectors(D,$);let K=L5.dot(L5),M=L5.dot(_5),J=L5.dot(s4),L=_5.dot(_5),E=_5.dot(s4),U=K*L-M*M;if(U===0)return N.set(0,0,0),null;let W=1/U,G=(L*J-M*E)*W,C=(K*E-M*J)*W;return N.set(1-G-C,C,G)}static containsPoint(D,$,Y,X){if(this.getBarycoord(D,$,Y,X,A5)===null)return!1;return A5.x>=0&&A5.y>=0&&A5.x+A5.y<=1}static getInterpolation(D,$,Y,X,N,K,M,J){if(this.getBarycoord(D,$,Y,X,A5)===null){if(J.x=0,J.y=0,"z"in J)J.z=0;if("w"in J)J.w=0;return null}return J.setScalar(0),J.addScaledVector(N,A5.x),J.addScaledVector(K,A5.y),J.addScaledVector(M,A5.z),J}static getInterpolatedAttribute(D,$,Y,X,N,K){return t4.setScalar(0),e4.setScalar(0),D$.setScalar(0),t4.fromBufferAttribute(D,$),e4.fromBufferAttribute(D,Y),D$.fromBufferAttribute(D,X),K.setScalar(0),K.addScaledVector(t4,N.x),K.addScaledVector(e4,N.y),K.addScaledVector(D$,N.z),K}static isFrontFacing(D,$,Y,X){return L5.subVectors(Y,$),_5.subVectors(D,$),L5.cross(_5).dot(X)<0}set(D,$,Y){return this.a.copy(D),this.b.copy($),this.c.copy(Y),this}setFromPointsAndIndices(D,$,Y,X){return this.a.copy(D[$]),this.b.copy(D[Y]),this.c.copy(D[X]),this}setFromAttributeAndIndices(D,$,Y,X){return this.a.fromBufferAttribute(D,$),this.b.fromBufferAttribute(D,Y),this.c.fromBufferAttribute(D,X),this}clone(){return new this.constructor().copy(this)}copy(D){return this.a.copy(D.a),this.b.copy(D.b),this.c.copy(D.c),this}getArea(){return L5.subVectors(this.c,this.b),_5.subVectors(this.a,this.b),L5.cross(_5).length()*0.5}getMidpoint(D){return D.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(D){return e3.getNormal(this.a,this.b,this.c,D)}getPlane(D){return D.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(D,$){return e3.getBarycoord(D,this.a,this.b,this.c,$)}getInterpolation(D,$,Y,X,N){return e3.getInterpolation(D,this.a,this.b,this.c,$,Y,X,N)}containsPoint(D){return e3.containsPoint(D,this.a,this.b,this.c)}isFrontFacing(D){return e3.isFrontFacing(this.a,this.b,this.c,D)}intersectsBox(D){return D.intersectsTriangle(this)}closestPointToPoint(D,$){let Y=this.a,X=this.b,N=this.c,K,M;c2.subVectors(X,Y),n2.subVectors(N,Y),o4.subVectors(D,Y);let J=c2.dot(o4),L=n2.dot(o4);if(J<=0&&L<=0)return $.copy(Y);a4.subVectors(D,X);let E=c2.dot(a4),U=n2.dot(a4);if(E>=0&&U<=E)return $.copy(X);let W=J*U-E*L;if(W<=0&&J>=0&&E<=0&&J-E>0)return K=J/(J-E),$.copy(Y).addScaledVector(c2,K);r4.subVectors(D,N);let G=c2.dot(r4),C=n2.dot(r4);if(C>=0&&G<=C)return $.copy(N);let O=G*L-J*C;if(O<=0&&L>=0&&C<=0)return M=L/(L-C),$.copy(Y).addScaledVector(n2,M);let R=E*C-G*U;if(R<=0&&U-E>=0&&G-C>=0)return RX.subVectors(N,X),M=(U-E)/(U-E+(G-C)),$.copy(X).addScaledVector(RX,M);let Q=1/(R+O+W);return K=O*Q,M=W*Q,$.copy(Y).addScaledVector(c2,K).addScaledVector(n2,M)}equals(D){return D.a.equals(this.a)&&D.b.equals(this.b)&&D.c.equals(this.c)}}class C5{constructor(D=new c(1/0,1/0,1/0),$=new c(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=D,this.max=$}set(D,$){return this.min.copy(D),this.max.copy($),this}setFromArray(D){this.makeEmpty();for(let $=0,Y=D.length;$<Y;$+=3)this.expandByPoint(E5.fromArray(D,$));return this}setFromBufferAttribute(D){this.makeEmpty();for(let $=0,Y=D.count;$<Y;$++)this.expandByPoint(E5.fromBufferAttribute(D,$));return this}setFromPoints(D){this.makeEmpty();for(let $=0,Y=D.length;$<Y;$++)this.expandByPoint(D[$]);return this}setFromCenterAndSize(D,$){let Y=E5.copy($).multiplyScalar(0.5);return this.min.copy(D).sub(Y),this.max.copy(D).add(Y),this}setFromObject(D,$=!1){return this.makeEmpty(),this.expandByObject(D,$)}clone(){return new this.constructor().copy(this)}copy(D){return this.min.copy(D.min),this.max.copy(D.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(D){return this.isEmpty()?D.set(0,0,0):D.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(D){return this.isEmpty()?D.set(0,0,0):D.subVectors(this.max,this.min)}expandByPoint(D){return this.min.min(D),this.max.max(D),this}expandByVector(D){return this.min.sub(D),this.max.add(D),this}expandByScalar(D){return this.min.addScalar(-D),this.max.addScalar(D),this}expandByObject(D,$=!1){D.updateWorldMatrix(!1,!1);let Y=D.geometry;if(Y!==void 0){let N=Y.getAttribute("position");if($===!0&&N!==void 0&&D.isInstancedMesh!==!0&&D.isBatchedMesh!==!0)for(let K=0,M=N.count;K<M;K++){if(D.isMesh===!0)D.getVertexPosition(K,E5);else E5.fromBufferAttribute(N,K);E5.applyMatrix4(D.matrixWorld),this.expandByPoint(E5)}else{if(D.boundingBox!==void 0){if(D.boundingBox===null)D.computeBoundingBox();FD.copy(D.boundingBox)}else{if(Y.boundingBox===null)Y.computeBoundingBox();FD.copy(Y.boundingBox)}FD.applyMatrix4(D.matrixWorld),this.union(FD)}}let X=D.children;for(let N=0,K=X.length;N<K;N++)this.expandByObject(X[N],$);return this}containsPoint(D){return D.x>=this.min.x&&D.x<=this.max.x&&D.y>=this.min.y&&D.y<=this.max.y&&D.z>=this.min.z&&D.z<=this.max.z}containsBox(D){return this.min.x<=D.min.x&&D.max.x<=this.max.x&&this.min.y<=D.min.y&&D.max.y<=this.max.y&&this.min.z<=D.min.z&&D.max.z<=this.max.z}getParameter(D,$){return $.set((D.x-this.min.x)/(this.max.x-this.min.x),(D.y-this.min.y)/(this.max.y-this.min.y),(D.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(D){return D.max.x>=this.min.x&&D.min.x<=this.max.x&&D.max.y>=this.min.y&&D.min.y<=this.max.y&&D.max.z>=this.min.z&&D.min.z<=this.max.z}intersectsSphere(D){return this.clampPoint(D.center,E5),E5.distanceToSquared(D.center)<=D.radius*D.radius}intersectsPlane(D){let $,Y;if(D.normal.x>0)$=D.normal.x*this.min.x,Y=D.normal.x*this.max.x;else $=D.normal.x*this.max.x,Y=D.normal.x*this.min.x;if(D.normal.y>0)$+=D.normal.y*this.min.y,Y+=D.normal.y*this.max.y;else $+=D.normal.y*this.max.y,Y+=D.normal.y*this.min.y;if(D.normal.z>0)$+=D.normal.z*this.min.z,Y+=D.normal.z*this.max.z;else $+=D.normal.z*this.max.z,Y+=D.normal.z*this.min.z;return $<=-D.constant&&Y>=-D.constant}intersectsTriangle(D){if(this.isEmpty())return!1;this.getCenter(I0),OD.subVectors(this.max,I0),i2.subVectors(D.a,I0),s2.subVectors(D.b,I0),o2.subVectors(D.c,I0),l5.subVectors(s2,i2),d5.subVectors(o2,s2),W2.subVectors(i2,o2);let $=[0,-l5.z,l5.y,0,-d5.z,d5.y,0,-W2.z,W2.y,l5.z,0,-l5.x,d5.z,0,-d5.x,W2.z,0,-W2.x,-l5.y,l5.x,0,-d5.y,d5.x,0,-W2.y,W2.x,0];if(!$$($,i2,s2,o2,OD))return!1;if($=[1,0,0,0,1,0,0,0,1],!$$($,i2,s2,o2,OD))return!1;return qD.crossVectors(l5,d5),$=[qD.x,qD.y,qD.z],$$($,i2,s2,o2,OD)}clampPoint(D,$){return $.copy(D).clamp(this.min,this.max)}distanceToPoint(D){return this.clampPoint(D,E5).distanceTo(D)}getBoundingSphere(D){if(this.isEmpty())D.makeEmpty();else this.getCenter(D.center),D.radius=this.getSize(E5).length()*0.5;return D}intersect(D){if(this.min.max(D.min),this.max.min(D.max),this.isEmpty())this.makeEmpty();return this}union(D){return this.min.min(D.min),this.max.max(D.max),this}applyMatrix4(D){if(this.isEmpty())return this;return V5[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(D),V5[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(D),V5[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(D),V5[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(D),V5[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(D),V5[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(D),V5[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(D),V5[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(D),this.setFromPoints(V5),this}translate(D){return this.min.add(D),this.max.add(D),this}equals(D){return D.min.equals(this.min)&&D.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(D){return this.min.fromArray(D.min),this.max.fromArray(D.max),this}}var V5=[new c,new c,new c,new c,new c,new c,new c,new c],E5=new c,FD=new C5,i2=new c,s2=new c,o2=new c,l5=new c,d5=new c,W2=new c,I0=new c,OD=new c,qD=new c,Q2=new c;function $$(D,$,Y,X,N){for(let K=0,M=D.length-3;K<=M;K+=3){Q2.fromArray(D,K);let J=N.x*Math.abs(Q2.x)+N.y*Math.abs(Q2.y)+N.z*Math.abs(Q2.z),L=$.dot(Q2),E=Y.dot(Q2),U=X.dot(Q2);if(Math.max(-Math.max(L,E,U),Math.min(L,E,U))>J)return!1}return!0}var K3=new c,RD=new C7,O1=0;class M3 extends j5{constructor(D,$,Y=!1){super();if(Array.isArray(D))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:O1++}),this.name="",this.array=D,this.itemSize=$,this.count=D!==void 0?D.length/$:0,this.normalized=Y,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=D!==void 0?iD(D):void 0}onUploadCallback(){}set needsUpdate(D){if(D===!0)this.version++}setUsage(D){return this.usage=D,this}addUpdateRange(D,$){this.updateRanges.push({start:D,count:$})}clearUpdateRanges(){this.updateRanges.length=0}copy(D){return this.name=D.name,this.array=new D.array.constructor(D.array),this.itemSize=D.itemSize,this.count=D.count,this.normalized=D.normalized,this.usage=D.usage,this.gpuType=D.gpuType,this._normalizationScale=D._normalizationScale,this}copyAt(D,$,Y){D*=this.itemSize,Y*=$.itemSize;for(let X=0,N=this.itemSize;X<N;X++)this.array[D+X]=$.array[Y+X];return this}copyArray(D){return this.array.set(D),this}applyMatrix3(D){if(this.itemSize===2)for(let $=0,Y=this.count;$<Y;$++)RD.fromBufferAttribute(this,$),RD.applyMatrix3(D),this.setXY($,RD.x,RD.y);else if(this.itemSize===3)for(let $=0,Y=this.count;$<Y;$++)K3.fromBufferAttribute(this,$),K3.applyMatrix3(D),this.setXYZ($,K3.x,K3.y,K3.z);return this}applyMatrix4(D){for(let $=0,Y=this.count;$<Y;$++)K3.fromBufferAttribute(this,$),K3.applyMatrix4(D),this.setXYZ($,K3.x,K3.y,K3.z);return this}applyNormalMatrix(D){for(let $=0,Y=this.count;$<Y;$++)K3.fromBufferAttribute(this,$),K3.applyNormalMatrix(D),this.setXYZ($,K3.x,K3.y,K3.z);return this}transformDirection(D){for(let $=0,Y=this.count;$<Y;$++)K3.fromBufferAttribute(this,$),K3.transformDirection(D),this.setXYZ($,K3.x,K3.y,K3.z);return this}set(D,$=0){return this.array.set(D,$),this}getComponent(D,$){let Y=this.array[D*this.itemSize+$];if(this.normalized)Y=this._denormalize(Y);return Y}setComponent(D,$,Y){if(this.normalized)Y=this._normalize(Y);return this.array[D*this.itemSize+$]=Y,this}getX(D){let $=this.array[D*this.itemSize];if(this.normalized)$=this._denormalize($);return $}setX(D,$){if(this.normalized)$=this._normalize($);return this.array[D*this.itemSize]=$,this}getY(D){let $=this.array[D*this.itemSize+1];if(this.normalized)$=this._denormalize($);return $}setY(D,$){if(this.normalized)$=this._normalize($);return this.array[D*this.itemSize+1]=$,this}getZ(D){let $=this.array[D*this.itemSize+2];if(this.normalized)$=this._denormalize($);return $}setZ(D,$){if(this.normalized)$=this._normalize($);return this.array[D*this.itemSize+2]=$,this}getW(D){let $=this.array[D*this.itemSize+3];if(this.normalized)$=this._denormalize($);return $}setW(D,$){if(this.normalized)$=this._normalize($);return this.array[D*this.itemSize+3]=$,this}setXY(D,$,Y){if(D*=this.itemSize,this.normalized)$=this._normalize($),Y=this._normalize(Y);return this.array[D+0]=$,this.array[D+1]=Y,this}setXYZ(D,$,Y,X){if(D*=this.itemSize,this.normalized)$=this._normalize($),Y=this._normalize(Y),X=this._normalize(X);return this.array[D+0]=$,this.array[D+1]=Y,this.array[D+2]=X,this}setXYZW(D,$,Y,X,N){if(D*=this.itemSize,this.normalized)$=this._normalize($),Y=this._normalize(Y),X=this._normalize(X),N=this._normalize(N);return this.array[D+0]=$,this.array[D+1]=Y,this.array[D+2]=X,this.array[D+3]=N,this}onUpload(D){return this.onUploadCallback=D,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let D={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return D.name=this.name,D.usage=this.usage,D.gpuType=this.gpuType,D}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(D){let $=this._normalizationScale;return $!==void 0?Math.max(D/$,-1):xN(D,this.array)}_normalize(D){let $=this._normalizationScale;return $!==void 0?Math.round(D*$):gN(D,this.array)}}class E0 extends M3{constructor(D,$,Y){super(new Uint16Array(D),$,Y)}}class aD extends M3{constructor(D,$,Y){super(new Uint32Array(D),$,Y)}}class S7 extends M3{constructor(D,$,Y){super(new Float32Array(D),$,Y)}}var q1=new C5,k0=new c,Y$=new c;class v5{constructor(D=new c,$=-1){this.isSphere=!0,this.center=D,this.radius=$}set(D,$){return this.center.copy(D),this.radius=$,this}setFromPoints(D,$){let Y=this.center;if($!==void 0)Y.copy($);else q1.setFromPoints(D).getCenter(Y);let X=0;for(let N=0,K=D.length;N<K;N++)X=Math.max(X,Y.distanceToSquared(D[N]));return this.radius=Math.sqrt(X),this}copy(D){return this.center.copy(D.center),this.radius=D.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(D){return D.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(D){return D.distanceTo(this.center)-this.radius}intersectsSphere(D){let $=this.radius+D.radius;return D.center.distanceToSquared(this.center)<=$*$}intersectsBox(D){return D.intersectsSphere(this)}intersectsPlane(D){return Math.abs(D.distanceToPoint(this.center))<=this.radius}clampPoint(D,$){let Y=this.center.distanceToSquared(D);if($.copy(D),Y>this.radius*this.radius)$.sub(this.center).normalize(),$.multiplyScalar(this.radius).add(this.center);return $}getBoundingBox(D){if(this.isEmpty())return D.makeEmpty(),D;return D.set(this.center,this.center),D.expandByScalar(this.radius),D}applyMatrix4(D){return this.center.applyMatrix4(D),this.radius=this.radius*D.getMaxScaleOnAxis(),this}translate(D){return this.center.add(D),this}expandByPoint(D){if(this.isEmpty())return this.center.copy(D),this.radius=0,this;k0.subVectors(D,this.center);let $=k0.lengthSq();if($>this.radius*this.radius){let Y=Math.sqrt($),X=(Y-this.radius)*0.5;this.center.addScaledVector(k0,X/Y),this.radius+=X}return this}union(D){if(D.isEmpty())return this;if(this.isEmpty())return this.copy(D),this;if(this.center.equals(D.center)===!0)this.radius=Math.max(this.radius,D.radius);else Y$.subVectors(D.center,this.center).setLength(D.radius),this.expandByPoint(k0.copy(D.center).add(Y$)),this.expandByPoint(k0.copy(D.center).sub(Y$));return this}equals(D){return D.center.equals(this.center)&&D.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(D){return this.radius=D.radius,this.center.fromArray(D.center),this}}var R1=0,t3=new Z7,X$=new G3,a2=new c,o3=new C5,T0=new C5,U3=new c;class l7 extends j5{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:R1++}),this.uuid=r5(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(D){if(Array.isArray(D))this.index=new((M1(D))?aD:E0)(D,1);else this.index=D;return this}setIndirect(D,$=0){return this.indirect=D,this.indirectOffset=$,this}getIndirect(){return this.indirect}getAttribute(D){return this.attributes[D]}setAttribute(D,$){return this.attributes[D]=$,this}deleteAttribute(D){return delete this.attributes[D],this}hasAttribute(D){return this.attributes[D]!==void 0}addGroup(D,$,Y=0){this.groups.push({start:D,count:$,materialIndex:Y})}clearGroups(){this.groups=[]}setDrawRange(D,$){this.drawRange.start=D,this.drawRange.count=$}applyMatrix4(D){let $=this.attributes.position;if($!==void 0)$.applyMatrix4(D),$.needsUpdate=!0;let Y=this.attributes.normal;if(Y!==void 0){let N=new O7().getNormalMatrix(D);Y.applyNormalMatrix(N),Y.needsUpdate=!0}let X=this.attributes.tangent;if(X!==void 0)X.transformDirection(D),X.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(D){return t3.makeRotationFromQuaternion(D),this.applyMatrix4(t3),this}rotateX(D){return t3.makeRotationX(D),this.applyMatrix4(t3),this}rotateY(D){return t3.makeRotationY(D),this.applyMatrix4(t3),this}rotateZ(D){return t3.makeRotationZ(D),this.applyMatrix4(t3),this}translate(D,$,Y){return t3.makeTranslation(D,$,Y),this.applyMatrix4(t3),this}scale(D,$,Y){return t3.makeScale(D,$,Y),this.applyMatrix4(t3),this}lookAt(D){return X$.lookAt(D),X$.updateMatrix(),this.applyMatrix4(X$.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(a2).negate(),this.translate(a2.x,a2.y,a2.z),this}setFromPoints(D){let $=this.getAttribute("position");if($===void 0){let Y=[];for(let X=0,N=D.length;X<N;X++){let K=D[X];Y.push(K.x,K.y,K.z||0)}this.setAttribute("position",new S7(Y,3))}else{let Y=Math.min(D.length,$.count);for(let X=0;X<Y;X++){let N=D[X];$.setXYZ(X,N.x,N.y,N.z||0)}if(D.length>$.count)Q7("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");$.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new C5;let D=this.attributes.position,$=this.morphAttributes.position;if(D&&D.isGLBufferAttribute){U7("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new c(-1/0,-1/0,-1/0),new c(1/0,1/0,1/0));return}if(D!==void 0){if(this.boundingBox.setFromBufferAttribute(D),$)for(let Y=0,X=$.length;Y<X;Y++){let N=$[Y];if(o3.setFromBufferAttribute(N),this.morphTargetsRelative)U3.addVectors(this.boundingBox.min,o3.min),this.boundingBox.expandByPoint(U3),U3.addVectors(this.boundingBox.max,o3.max),this.boundingBox.expandByPoint(U3);else this.boundingBox.expandByPoint(o3.min),this.boundingBox.expandByPoint(o3.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))U7('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new v5;let D=this.attributes.position,$=this.morphAttributes.position;if(D&&D.isGLBufferAttribute){U7("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new c,1/0);return}if(D){let Y=this.boundingSphere.center;if(o3.setFromBufferAttribute(D),$)for(let N=0,K=$.length;N<K;N++){let M=$[N];if(T0.setFromBufferAttribute(M),this.morphTargetsRelative)U3.addVectors(o3.min,T0.min),o3.expandByPoint(U3),U3.addVectors(o3.max,T0.max),o3.expandByPoint(U3);else o3.expandByPoint(T0.min),o3.expandByPoint(T0.max)}o3.getCenter(Y);let X=0;for(let N=0,K=D.count;N<K;N++)U3.fromBufferAttribute(D,N),X=Math.max(X,Y.distanceToSquared(U3));if($)for(let N=0,K=$.length;N<K;N++){let M=$[N],J=this.morphTargetsRelative;for(let L=0,E=M.count;L<E;L++){if(U3.fromBufferAttribute(M,L),J)a2.fromBufferAttribute(D,L),U3.add(a2);X=Math.max(X,Y.distanceToSquared(U3))}}if(this.boundingSphere.radius=Math.sqrt(X),isNaN(this.boundingSphere.radius))U7('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let D=this.index,$=this.attributes;if(D===null||$.position===void 0||$.normal===void 0||$.uv===void 0){U7("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:Y,normal:X,uv:N}=$,K=this.getAttribute("tangent");if(K===void 0||K.count!==Y.count)K=new M3(new Float32Array(4*Y.count),4),this.setAttribute("tangent",K);let M=[],J=[],L=new Uint8Array(Y.count);for(let P=0;P<Y.count;P++)M[P]=new c,J[P]=new c;let E=new c,U=new c,W=new c,G=new C7,C=new C7,O=new C7,R=new c,Q=new c;function Z(P,w,j){L[P]=L[w]=L[j]=1,E.fromBufferAttribute(Y,P),U.fromBufferAttribute(Y,w),W.fromBufferAttribute(Y,j),G.fromBufferAttribute(N,P),C.fromBufferAttribute(N,w),O.fromBufferAttribute(N,j),U.sub(E),W.sub(E),C.sub(G),O.sub(G);let I=1/(C.x*O.y-O.x*C.y);if(!isFinite(I))return;R.copy(U).multiplyScalar(O.y).addScaledVector(W,-C.y).multiplyScalar(I),Q.copy(W).multiplyScalar(C.x).addScaledVector(U,-O.x).multiplyScalar(I),M[P].add(R),M[w].add(R),M[j].add(R),J[P].add(Q),J[w].add(Q),J[j].add(Q)}let q=this.groups;if(q.length===0)q=[{start:0,count:D.count}];for(let P=0,w=q.length;P<w;++P){let j=q[P],I=j.start,T=j.count;for(let _=I,k=I+T;_<k;_+=3)Z(D.getX(_+0),D.getX(_+1),D.getX(_+2))}let F=new c,B=new c,V=new c,A=new c;function H(P){V.fromBufferAttribute(X,P),A.copy(V);let w=M[P];F.copy(w),F.sub(V.multiplyScalar(V.dot(w))).normalize(),B.crossVectors(A,w);let I=B.dot(J[P])<0?-1:1;K.setXYZW(P,F.x,F.y,F.z,I)}for(let P=0,w=Y.count;P<w;++P)if(L[P])H(P);this._transformed=!0}computeVertexNormals(){let D=this.index,$=this.getAttribute("position");if($!==void 0){let Y=this.getAttribute("normal");if(Y===void 0||Y.count!==$.count)Y=new M3(new Float32Array($.count*3),3),this.setAttribute("normal",Y);else for(let W=0,G=Y.count;W<G;W++)Y.setXYZ(W,0,0,0);let X=new c,N=new c,K=new c,M=new c,J=new c,L=new c,E=new c,U=new c;if(D)for(let W=0,G=D.count;W<G;W+=3){let C=D.getX(W+0),O=D.getX(W+1),R=D.getX(W+2);X.fromBufferAttribute($,C),N.fromBufferAttribute($,O),K.fromBufferAttribute($,R),E.subVectors(K,N),U.subVectors(X,N),E.cross(U),M.fromBufferAttribute(Y,C),J.fromBufferAttribute(Y,O),L.fromBufferAttribute(Y,R),M.add(E),J.add(E),L.add(E),Y.setXYZ(C,M.x,M.y,M.z),Y.setXYZ(O,J.x,J.y,J.z),Y.setXYZ(R,L.x,L.y,L.z)}else for(let W=0,G=$.count;W<G;W+=3)X.fromBufferAttribute($,W+0),N.fromBufferAttribute($,W+1),K.fromBufferAttribute($,W+2),E.subVectors(K,N),U.subVectors(X,N),E.cross(U),Y.setXYZ(W+0,E.x,E.y,E.z),Y.setXYZ(W+1,E.x,E.y,E.z),Y.setXYZ(W+2,E.x,E.y,E.z);this.normalizeNormals(),Y.needsUpdate=!0}}normalizeNormals(){let D=this.attributes.normal;for(let $=0,Y=D.count;$<Y;$++)U3.fromBufferAttribute(D,$),U3.normalize(),D.setXYZ($,U3.x,U3.y,U3.z)}toNonIndexed(){function D(M,J){let{array:L,itemSize:E,normalized:U}=M,W=new L.constructor(J.length*E),G=0,C=0;for(let O=0,R=J.length;O<R;O++){if(M.isInterleavedBufferAttribute)G=J[O]*M.data.stride+M.offset;else G=J[O]*E;for(let Q=0;Q<E;Q++)W[C++]=L[G++]}return new M3(W,E,U)}if(this.index===null)return Q7("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let $=new l7,Y=this.index.array,X=this.attributes;for(let M in X){let J=X[M],L=D(J,Y);$.setAttribute(M,L)}let N=this.morphAttributes;for(let M in N){let J=[],L=N[M];for(let E=0,U=L.length;E<U;E++){let W=L[E],G=D(W,Y);J.push(G)}$.morphAttributes[M]=J}$.morphTargetsRelative=this.morphTargetsRelative;let K=this.groups;for(let M=0,J=K.length;M<J;M++){let L=K[M];$.addGroup(L.start,L.count,L.materialIndex)}return $}toJSON(){let D={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(D.uuid=this.uuid,D.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,D.name=this.name,Object.keys(this.userData).length>0)D.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let J=this.parameters;for(let L in J)if(J[L]!==void 0)D[L]=J[L];return D}D.data={attributes:{}};let $=this.index;if($!==null)D.data.index={type:$.array.constructor.name,array:Array.prototype.slice.call($.array)};let Y=this.attributes;for(let J in Y){let L=Y[J];D.data.attributes[J]=L.toJSON(D.data)}let X={},N=!1;for(let J in this.morphAttributes){let L=this.morphAttributes[J],E=[];for(let U=0,W=L.length;U<W;U++){let G=L[U];E.push(G.toJSON(D.data))}if(E.length>0)X[J]=E,N=!0}if(N)D.data.morphAttributes=X,D.data.morphTargetsRelative=this.morphTargetsRelative;let K=this.groups;if(K.length>0)D.data.groups=JSON.parse(JSON.stringify(K));let M=this.boundingSphere;if(M!==null)D.data.boundingSphere=M.toJSON();return D}clone(){return new this.constructor().copy(this)}copy(D){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let $={};this.name=D.name;let Y=D.index;if(Y!==null)this.setIndex(Y.clone());let X=D.attributes;for(let L in X){let E=X[L];this.setAttribute(L,E.clone($))}let N=D.morphAttributes;for(let L in N){let E=[],U=N[L];for(let W=0,G=U.length;W<G;W++)E.push(U[W].clone($));this.morphAttributes[L]=E}this.morphTargetsRelative=D.morphTargetsRelative;let K=D.groups;for(let L=0,E=K.length;L<E;L++){let U=K[L];this.addGroup(U.start,U.count,U.materialIndex)}let M=D.boundingBox;if(M!==null)this.boundingBox=M.clone();let J=D.boundingSphere;if(J!==null)this.boundingSphere=J.clone();return this.drawRange.start=D.drawRange.start,this.drawRange.count=D.drawRange.count,this.userData=D.userData,this._transformed=D._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ZY{constructor(D,$){this.isInterleavedBuffer=!0,this.array=D,this.stride=$,this.count=D!==void 0?D.length/$:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=r5()}onUploadCallback(){}set needsUpdate(D){if(D===!0)this.version++}setUsage(D){return this.usage=D,this}addUpdateRange(D,$){this.updateRanges.push({start:D,count:$})}clearUpdateRanges(){this.updateRanges.length=0}copy(D){return this.array=new D.array.constructor(D.array),this.count=D.count,this.stride=D.stride,this.usage=D.usage,this}copyAt(D,$,Y){D*=this.stride,Y*=$.stride;for(let X=0,N=this.stride;X<N;X++)this.array[D+X]=$.array[Y+X];return this}set(D,$=0){return this.array.set(D,$),this}clone(D){if(D.arrayBuffers===void 0)D.arrayBuffers={};let $=PX(this.array);if(D.arrayBuffers[$]===void 0)D.arrayBuffers[$]=this.array.slice(0).buffer;let Y=new this.array.constructor(D.arrayBuffers[$]),X=new this.constructor(Y,this.stride);return X.setUsage(this.usage),X}onUpload(D){return this.onUploadCallback=D,this}toJSON(D){if(D.arrayBuffers===void 0)D.arrayBuffers={};let $=PX(this.array);if(D.arrayBuffers[$]===void 0)D.arrayBuffers[$]=Array.from(new Uint32Array(this.array.slice(0).buffer));let Y={uuid:this.uuid,buffer:$,type:this.array.constructor.name,stride:this.stride};return Y.usage=this.usage,Y}}function PX(D){if(D.buffer._uuid===void 0)D.buffer._uuid=r5();if(D.byteOffset===0&&D.byteLength===D.buffer.byteLength)return D.buffer._uuid;return D.buffer._uuid+":"+D.byteOffset+":"+D.byteLength}var x3=new c;class t5{constructor(D,$,Y,X=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=D,this.itemSize=$,this.offset=Y,this.normalized=X,this._normalizationScale=D!==void 0?iD(D.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(D){this.data.needsUpdate=D}applyMatrix4(D){for(let $=0,Y=this.data.count;$<Y;$++)x3.fromBufferAttribute(this,$),x3.applyMatrix4(D),this.setXYZ($,x3.x,x3.y,x3.z);return this}applyNormalMatrix(D){for(let $=0,Y=this.count;$<Y;$++)x3.fromBufferAttribute(this,$),x3.applyNormalMatrix(D),this.setXYZ($,x3.x,x3.y,x3.z);return this}transformDirection(D){for(let $=0,Y=this.count;$<Y;$++)x3.fromBufferAttribute(this,$),x3.transformDirection(D),this.setXYZ($,x3.x,x3.y,x3.z);return this}getComponent(D,$){let Y=this.array[D*this.data.stride+this.offset+$];if(this.normalized)Y=this._denormalize(Y);return Y}setComponent(D,$,Y){if(this.normalized)Y=this._normalize(Y);return this.data.array[D*this.data.stride+this.offset+$]=Y,this}setX(D,$){if(this.normalized)$=this._normalize($);return this.data.array[D*this.data.stride+this.offset]=$,this}setY(D,$){if(this.normalized)$=this._normalize($);return this.data.array[D*this.data.stride+this.offset+1]=$,this}setZ(D,$){if(this.normalized)$=this._normalize($);return this.data.array[D*this.data.stride+this.offset+2]=$,this}setW(D,$){if(this.normalized)$=this._normalize($);return this.data.array[D*this.data.stride+this.offset+3]=$,this}getX(D){let $=this.data.array[D*this.data.stride+this.offset];if(this.normalized)$=this._denormalize($);return $}getY(D){let $=this.data.array[D*this.data.stride+this.offset+1];if(this.normalized)$=this._denormalize($);return $}getZ(D){let $=this.data.array[D*this.data.stride+this.offset+2];if(this.normalized)$=this._denormalize($);return $}getW(D){let $=this.data.array[D*this.data.stride+this.offset+3];if(this.normalized)$=this._denormalize($);return $}setXY(D,$,Y){if(D=D*this.data.stride+this.offset,this.normalized)$=this._normalize($),Y=this._normalize(Y);return this.data.array[D+0]=$,this.data.array[D+1]=Y,this}setXYZ(D,$,Y,X){if(D=D*this.data.stride+this.offset,this.normalized)$=this._normalize($),Y=this._normalize(Y),X=this._normalize(X);return this.data.array[D+0]=$,this.data.array[D+1]=Y,this.data.array[D+2]=X,this}setXYZW(D,$,Y,X,N){if(D=D*this.data.stride+this.offset,this.normalized)$=this._normalize($),Y=this._normalize(Y),X=this._normalize(X),N=this._normalize(N);return this.data.array[D+0]=$,this.data.array[D+1]=Y,this.data.array[D+2]=X,this.data.array[D+3]=N,this}clone(D){if(D===void 0){f0("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let $=[];for(let Y=0;Y<this.count;Y++){let X=Y*this.data.stride+this.offset;for(let N=0;N<this.itemSize;N++)$.push(this.data.array[X+N])}return new M3(new this.array.constructor($),this.itemSize,this.normalized)}else{if(D.interleavedBuffers===void 0)D.interleavedBuffers={};if(D.interleavedBuffers[this.data.uuid]===void 0)D.interleavedBuffers[this.data.uuid]=this.data.clone(D);return new t5(D.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}}toJSON(D){if(D===void 0){f0("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let $=[];for(let Y=0;Y<this.count;Y++){let X=Y*this.data.stride+this.offset;for(let N=0;N<this.itemSize;N++)$.push(this.data.array[X+N])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:$,normalized:this.normalized}}else{if(D.interleavedBuffers===void 0)D.interleavedBuffers={};if(D.interleavedBuffers[this.data.uuid]===void 0)D.interleavedBuffers[this.data.uuid]=this.data.toJSON(D);return{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}_denormalize(D){let $=this._normalizationScale;return $!==void 0?Math.max(D/$,-1):xN(D,this.data.array)}_normalize(D){let $=this._normalizationScale;return $!==void 0?Math.round(D*$):gN(D,this.data.array)}}var N$=new c,P1=new c,_1=new O7;class B5{constructor(D=new c(1,0,0),$=0){this.isPlane=!0,this.normal=D,this.constant=$}set(D,$){return this.normal.copy(D),this.constant=$,this}setComponents(D,$,Y,X){return this.normal.set(D,$,Y),this.constant=X,this}setFromNormalAndCoplanarPoint(D,$){return this.normal.copy(D),this.constant=-$.dot(this.normal),this}setFromCoplanarPoints(D,$,Y){let X=N$.subVectors(Y,$).cross(P1.subVectors(D,$)).normalize();return this.setFromNormalAndCoplanarPoint(X,D),this}copy(D){return this.normal.copy(D.normal),this.constant=D.constant,this}normalize(){let D=1/this.normal.length();return this.normal.multiplyScalar(D),this.constant*=D,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(D){return this.normal.dot(D)+this.constant}distanceToSphere(D){return this.distanceToPoint(D.center)-D.radius}projectPoint(D,$){return $.copy(D).addScaledVector(this.normal,-this.distanceToPoint(D))}intersectLine(D,$,Y=!0){let X=D.delta(N$),N=this.normal.dot(X);if(N===0){if(this.distanceToPoint(D.start)===0)return $.copy(D.start);return null}let K=-(D.start.dot(this.normal)+this.constant)/N;if(Y===!0&&(K<0||K>1))return null;return $.copy(D.start).addScaledVector(X,K)}intersectsLine(D){let $=this.distanceToPoint(D.start),Y=this.distanceToPoint(D.end);return $<0&&Y>0||Y<0&&$>0}intersectsBox(D){return D.intersectsPlane(this)}intersectsSphere(D){return D.intersectsPlane(this)}coplanarPoint(D){return D.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(D,$){let Y=$||_1.getNormalMatrix(D),X=this.coplanarPoint(N$).applyMatrix4(D),N=this.normal.applyMatrix3(Y).normalize();return this.constant=-X.dot(N),this}translate(D){return this.constant-=D.dot(this.normal),this}equals(D){return D.normal.equals(this.normal)&&D.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(D){return this.normal.fromArray(D.normal),this.constant=D.constant,this}}var A1=0;class R2 extends j5{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:A1++}),this.uuid=r5(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new E7(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(D){if(this._alphaTest>0!==D>0)this.version++;this._alphaTest=D}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(D){if(D===void 0)return;for(let $ in D){let Y=D[$];if(Y===void 0){Q7(`Material: parameter '${$}' has value of undefined.`);continue}let X=this[$];if(X===void 0){Q7(`Material: '${$}' is not a property of THREE.${this.type}.`);continue}if(X&&X.isColor)X.set(Y);else if(X&&X.isVector2&&(Y&&Y.isVector2)||X&&X.isEuler&&(Y&&Y.isEuler)||X&&X.isVector3&&(Y&&Y.isVector3))X.copy(Y);else this[$]=Y}}toJSON(D){let $=D===void 0||typeof D==="string";if($)D={textures:{},images:{}};let Y={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(Y.uuid=this.uuid,Y.type=this.type,Y.blending=this.blending,Y.side=this.side,Y.shadowSide=this.shadowSide,Y.vertexColors=this.vertexColors,Y.opacity=this.opacity,Y.transparent=this.transparent,Y.blendSrc=this.blendSrc,Y.blendDst=this.blendDst,Y.blendEquation=this.blendEquation,Y.blendSrcAlpha=this.blendSrcAlpha,Y.blendDstAlpha=this.blendDstAlpha,Y.blendEquationAlpha=this.blendEquationAlpha,Y.blendColor=this.blendColor.getHex(),Y.blendAlpha=this.blendAlpha,Y.depthFunc=this.depthFunc,Y.depthTest=this.depthTest,Y.depthWrite=this.depthWrite,Y.colorWrite=this.colorWrite,Y.clipIntersection=this.clipIntersection,Y.clipShadows=this.clipShadows,Y.stencilWriteMask=this.stencilWriteMask,Y.stencilFunc=this.stencilFunc,Y.stencilRef=this.stencilRef,Y.stencilFuncMask=this.stencilFuncMask,Y.stencilFail=this.stencilFail,Y.stencilZFail=this.stencilZFail,Y.stencilZPass=this.stencilZPass,Y.stencilWrite=this.stencilWrite,Y.polygonOffset=this.polygonOffset,Y.polygonOffsetFactor=this.polygonOffsetFactor,Y.polygonOffsetUnits=this.polygonOffsetUnits,Y.dithering=this.dithering,Y.alphaTest=this.alphaTest,Y.alphaHash=this.alphaHash,Y.alphaToCoverage=this.alphaToCoverage,Y.premultipliedAlpha=this.premultipliedAlpha,Y.forceSinglePass=this.forceSinglePass,Y.allowOverride=this.allowOverride,Y.visible=this.visible,Y.toneMapped=this.toneMapped,Y.name=this.name,this.color&&this.color.isColor)Y.color=this.color.getHex();if(this.roughness!==void 0)Y.roughness=this.roughness;if(this.metalness!==void 0)Y.metalness=this.metalness;if(this.sheen!==void 0)Y.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)Y.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)Y.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)Y.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)Y.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)Y.specular=this.specular.getHex();if(this.specularIntensity!==void 0)Y.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)Y.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)Y.shininess=this.shininess;if(this.clearcoat!==void 0)Y.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)Y.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)Y.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)Y.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(D).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)Y.clearcoatMap=this.clearcoatMap.toJSON(D).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)Y.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(D).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)Y.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(D).uuid,Y.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)Y.sheenColorMap=this.sheenColorMap.toJSON(D).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)Y.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(D).uuid;if(this.dispersion!==void 0)Y.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)Y.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)Y.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)Y.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)Y.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)Y.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)Y.iridescenceMap=this.iridescenceMap.toJSON(D).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)Y.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(D).uuid;if(this.anisotropy!==void 0)Y.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)Y.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)Y.anisotropyMap=this.anisotropyMap.toJSON(D).uuid;if(this.map&&this.map.isTexture)Y.map=this.map.toJSON(D).uuid;if(this.matcap&&this.matcap.isTexture)Y.matcap=this.matcap.toJSON(D).uuid;if(this.alphaMap&&this.alphaMap.isTexture)Y.alphaMap=this.alphaMap.toJSON(D).uuid;if(this.lightMap&&this.lightMap.isTexture)Y.lightMap=this.lightMap.toJSON(D).uuid,Y.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)Y.aoMap=this.aoMap.toJSON(D).uuid,Y.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)Y.bumpMap=this.bumpMap.toJSON(D).uuid,Y.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)Y.normalMap=this.normalMap.toJSON(D).uuid,Y.normalMapType=this.normalMapType,Y.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)Y.displacementMap=this.displacementMap.toJSON(D).uuid,Y.displacementScale=this.displacementScale,Y.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)Y.roughnessMap=this.roughnessMap.toJSON(D).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)Y.metalnessMap=this.metalnessMap.toJSON(D).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)Y.emissiveMap=this.emissiveMap.toJSON(D).uuid;if(this.specularMap&&this.specularMap.isTexture)Y.specularMap=this.specularMap.toJSON(D).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)Y.specularIntensityMap=this.specularIntensityMap.toJSON(D).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)Y.specularColorMap=this.specularColorMap.toJSON(D).uuid;if(this.envMap&&this.envMap.isTexture){if(Y.envMap=this.envMap.toJSON(D).uuid,this.combine!==void 0)Y.combine=this.combine}if(this.envMapRotation!==void 0)Y.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)Y.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)Y.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)Y.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)Y.gradientMap=this.gradientMap.toJSON(D).uuid;if(this.transmission!==void 0)Y.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)Y.transmissionMap=this.transmissionMap.toJSON(D).uuid;if(this.thickness!==void 0)Y.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)Y.thicknessMap=this.thicknessMap.toJSON(D).uuid;if(this.attenuationDistance!==void 0)Y.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)Y.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)Y.size=this.size;if(this.sizeAttenuation!==void 0)Y.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)Y.clippingPlanes=this.clippingPlanes.map((N)=>N.toJSON());if(this.rotation!==void 0)Y.rotation=this.rotation;if(this.depthPacking!==void 0)Y.depthPacking=this.depthPacking;if(this.linewidth!==void 0)Y.linewidth=this.linewidth;if(this.linecap!==void 0)Y.linecap=this.linecap;if(this.linejoin!==void 0)Y.linejoin=this.linejoin;if(this.dashSize!==void 0)Y.dashSize=this.dashSize;if(this.gapSize!==void 0)Y.gapSize=this.gapSize;if(this.scale!==void 0)Y.scale=this.scale;if(this.wireframe!==void 0)Y.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)Y.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)Y.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)Y.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)Y.flatShading=this.flatShading;if(this.fog!==void 0)Y.fog=this.fog;if(Object.keys(this.userData).length>0)Y.userData=this.userData;function X(N){let K=[];for(let M in N){let J=N[M];delete J.metadata,K.push(J)}return K}if($){let N=X(D.textures),K=X(D.images);if(N.length>0)Y.textures=N;if(K.length>0)Y.images=K}return Y}fromJSON(D,$){if(D.uuid!==void 0)this.uuid=D.uuid;if(D.name!==void 0)this.name=D.name;if(D.color!==void 0&&this.color!==void 0)this.color.setHex(D.color);if(D.roughness!==void 0)this.roughness=D.roughness;if(D.metalness!==void 0)this.metalness=D.metalness;if(D.sheen!==void 0)this.sheen=D.sheen;if(D.sheenColor!==void 0)this.sheenColor=new E7().setHex(D.sheenColor);if(D.sheenRoughness!==void 0)this.sheenRoughness=D.sheenRoughness;if(D.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(D.emissive);if(D.specular!==void 0&&this.specular!==void 0)this.specular.setHex(D.specular);if(D.specularIntensity!==void 0)this.specularIntensity=D.specularIntensity;if(D.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(D.specularColor);if(D.shininess!==void 0)this.shininess=D.shininess;if(D.clearcoat!==void 0)this.clearcoat=D.clearcoat;if(D.clearcoatRoughness!==void 0)this.clearcoatRoughness=D.clearcoatRoughness;if(D.diffuseRoughness!==void 0)this.diffuseRoughness=D.diffuseRoughness;if(D.dispersion!==void 0)this.dispersion=D.dispersion;if(D.retroreflectivity!==void 0)this.retroreflectivity=D.retroreflectivity;if(D.iridescence!==void 0)this.iridescence=D.iridescence;if(D.iridescenceIOR!==void 0)this.iridescenceIOR=D.iridescenceIOR;if(D.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=D.iridescenceThicknessMinimum;if(D.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=D.iridescenceThicknessMaximum;if(D.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=D.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=D.iridescenceThicknessRange[1];if(D.transmission!==void 0)this.transmission=D.transmission;if(D.thickness!==void 0)this.thickness=D.thickness;if(D.attenuationDistance!==void 0)this.attenuationDistance=D.attenuationDistance;if(D.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(D.attenuationColor);if(D.anisotropy!==void 0)this.anisotropy=D.anisotropy;if(D.anisotropyRotation!==void 0)this.anisotropyRotation=D.anisotropyRotation;if(D.fog!==void 0)this.fog=D.fog;if(D.flatShading!==void 0)this.flatShading=D.flatShading;if(D.blending!==void 0)this.blending=D.blending;if(D.combine!==void 0)this.combine=D.combine;if(D.side!==void 0)this.side=D.side;if(D.shadowSide!==void 0)this.shadowSide=D.shadowSide;if(D.opacity!==void 0)this.opacity=D.opacity;if(D.transparent!==void 0)this.transparent=D.transparent;if(D.alphaTest!==void 0)this.alphaTest=D.alphaTest;if(D.alphaHash!==void 0)this.alphaHash=D.alphaHash;if(D.depthFunc!==void 0)this.depthFunc=D.depthFunc;if(D.depthTest!==void 0)this.depthTest=D.depthTest;if(D.depthWrite!==void 0)this.depthWrite=D.depthWrite;if(D.colorWrite!==void 0)this.colorWrite=D.colorWrite;if(D.clippingPlanes!==void 0)this.clippingPlanes=D.clippingPlanes.map((Y)=>new B5().fromJSON(Y));if(D.clipIntersection!==void 0)this.clipIntersection=D.clipIntersection;if(D.clipShadows!==void 0)this.clipShadows=D.clipShadows;if(D.depthPacking!==void 0)this.depthPacking=D.depthPacking;if(D.blendSrc!==void 0)this.blendSrc=D.blendSrc;if(D.blendDst!==void 0)this.blendDst=D.blendDst;if(D.blendEquation!==void 0)this.blendEquation=D.blendEquation;if(D.blendSrcAlpha!==void 0)this.blendSrcAlpha=D.blendSrcAlpha;if(D.blendDstAlpha!==void 0)this.blendDstAlpha=D.blendDstAlpha;if(D.blendEquationAlpha!==void 0)this.blendEquationAlpha=D.blendEquationAlpha;if(D.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(D.blendColor);if(D.blendAlpha!==void 0)this.blendAlpha=D.blendAlpha;if(D.stencilWriteMask!==void 0)this.stencilWriteMask=D.stencilWriteMask;if(D.stencilFunc!==void 0)this.stencilFunc=D.stencilFunc;if(D.stencilRef!==void 0)this.stencilRef=D.stencilRef;if(D.stencilFuncMask!==void 0)this.stencilFuncMask=D.stencilFuncMask;if(D.stencilFail!==void 0)this.stencilFail=D.stencilFail;if(D.stencilZFail!==void 0)this.stencilZFail=D.stencilZFail;if(D.stencilZPass!==void 0)this.stencilZPass=D.stencilZPass;if(D.stencilWrite!==void 0)this.stencilWrite=D.stencilWrite;if(D.wireframe!==void 0)this.wireframe=D.wireframe;if(D.wireframeLinewidth!==void 0)this.wireframeLinewidth=D.wireframeLinewidth;if(D.wireframeLinecap!==void 0)this.wireframeLinecap=D.wireframeLinecap;if(D.wireframeLinejoin!==void 0)this.wireframeLinejoin=D.wireframeLinejoin;if(D.rotation!==void 0)this.rotation=D.rotation;if(D.linewidth!==void 0)this.linewidth=D.linewidth;if(D.linecap!==void 0)this.linecap=D.linecap;if(D.linejoin!==void 0)this.linejoin=D.linejoin;if(D.dashSize!==void 0)this.dashSize=D.dashSize;if(D.gapSize!==void 0)this.gapSize=D.gapSize;if(D.scale!==void 0)this.scale=D.scale;if(D.polygonOffset!==void 0)this.polygonOffset=D.polygonOffset;if(D.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=D.polygonOffsetFactor;if(D.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=D.polygonOffsetUnits;if(D.dithering!==void 0)this.dithering=D.dithering;if(D.alphaToCoverage!==void 0)this.alphaToCoverage=D.alphaToCoverage;if(D.premultipliedAlpha!==void 0)this.premultipliedAlpha=D.premultipliedAlpha;if(D.forceSinglePass!==void 0)this.forceSinglePass=D.forceSinglePass;if(D.allowOverride!==void 0)this.allowOverride=D.allowOverride;if(D.visible!==void 0)this.visible=D.visible;if(D.toneMapped!==void 0)this.toneMapped=D.toneMapped;if(D.userData!==void 0)this.userData=D.userData;if(D.vertexColors!==void 0)if(typeof D.vertexColors==="number")this.vertexColors=D.vertexColors>0;else this.vertexColors=D.vertexColors;if(D.size!==void 0)this.size=D.size;if(D.sizeAttenuation!==void 0)this.sizeAttenuation=D.sizeAttenuation;if(D.map!==void 0)this.map=$[D.map]||null;if(D.matcap!==void 0)this.matcap=$[D.matcap]||null;if(D.alphaMap!==void 0)this.alphaMap=$[D.alphaMap]||null;if(D.bumpMap!==void 0)this.bumpMap=$[D.bumpMap]||null;if(D.bumpScale!==void 0)this.bumpScale=D.bumpScale;if(D.normalMap!==void 0)this.normalMap=$[D.normalMap]||null;if(D.normalMapType!==void 0)this.normalMapType=D.normalMapType;if(D.normalScale!==void 0){let Y=D.normalScale;if(Array.isArray(Y)===!1)Y=[Y,Y];this.normalScale=new C7().fromArray(Y)}if(D.displacementMap!==void 0)this.displacementMap=$[D.displacementMap]||null;if(D.displacementScale!==void 0)this.displacementScale=D.displacementScale;if(D.displacementBias!==void 0)this.displacementBias=D.displacementBias;if(D.roughnessMap!==void 0)this.roughnessMap=$[D.roughnessMap]||null;if(D.metalnessMap!==void 0)this.metalnessMap=$[D.metalnessMap]||null;if(D.emissiveMap!==void 0)this.emissiveMap=$[D.emissiveMap]||null;if(D.emissiveIntensity!==void 0)this.emissiveIntensity=D.emissiveIntensity;if(D.specularMap!==void 0)this.specularMap=$[D.specularMap]||null;if(D.specularIntensityMap!==void 0)this.specularIntensityMap=$[D.specularIntensityMap]||null;if(D.specularColorMap!==void 0)this.specularColorMap=$[D.specularColorMap]||null;if(D.envMap!==void 0)this.envMap=$[D.envMap]||null;if(D.envMapRotation!==void 0)this.envMapRotation.fromArray(D.envMapRotation);if(D.envMapIntensity!==void 0)this.envMapIntensity=D.envMapIntensity;if(D.reflectivity!==void 0)this.reflectivity=D.reflectivity;if(D.refractionRatio!==void 0)this.refractionRatio=D.refractionRatio;if(D.lightMap!==void 0)this.lightMap=$[D.lightMap]||null;if(D.lightMapIntensity!==void 0)this.lightMapIntensity=D.lightMapIntensity;if(D.aoMap!==void 0)this.aoMap=$[D.aoMap]||null;if(D.aoMapIntensity!==void 0)this.aoMapIntensity=D.aoMapIntensity;if(D.gradientMap!==void 0)this.gradientMap=$[D.gradientMap]||null;if(D.clearcoatMap!==void 0)this.clearcoatMap=$[D.clearcoatMap]||null;if(D.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=$[D.clearcoatRoughnessMap]||null;if(D.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=$[D.clearcoatNormalMap]||null;if(D.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new C7().fromArray(D.clearcoatNormalScale);if(D.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=$[D.diffuseRoughnessMap]||null;if(D.iridescenceMap!==void 0)this.iridescenceMap=$[D.iridescenceMap]||null;if(D.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=$[D.iridescenceThicknessMap]||null;if(D.transmissionMap!==void 0)this.transmissionMap=$[D.transmissionMap]||null;if(D.thicknessMap!==void 0)this.thicknessMap=$[D.thicknessMap]||null;if(D.anisotropyMap!==void 0)this.anisotropyMap=$[D.anisotropyMap]||null;if(D.sheenColorMap!==void 0)this.sheenColorMap=$[D.sheenColorMap]||null;if(D.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=$[D.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(D){this.name=D.name,this.blending=D.blending,this.side=D.side,this.vertexColors=D.vertexColors,this.opacity=D.opacity,this.transparent=D.transparent,this.blendSrc=D.blendSrc,this.blendDst=D.blendDst,this.blendEquation=D.blendEquation,this.blendSrcAlpha=D.blendSrcAlpha,this.blendDstAlpha=D.blendDstAlpha,this.blendEquationAlpha=D.blendEquationAlpha,this.blendColor.copy(D.blendColor),this.blendAlpha=D.blendAlpha,this.depthFunc=D.depthFunc,this.depthTest=D.depthTest,this.depthWrite=D.depthWrite,this.stencilWriteMask=D.stencilWriteMask,this.stencilFunc=D.stencilFunc,this.stencilRef=D.stencilRef,this.stencilFuncMask=D.stencilFuncMask,this.stencilFail=D.stencilFail,this.stencilZFail=D.stencilZFail,this.stencilZPass=D.stencilZPass,this.stencilWrite=D.stencilWrite;let $=D.clippingPlanes,Y=null;if($!==null){let X=$.length;Y=Array(X);for(let N=0;N!==X;++N)Y[N]=$[N].clone()}return this.clippingPlanes=Y,this.clipIntersection=D.clipIntersection,this.clipShadows=D.clipShadows,this.shadowSide=D.shadowSide,this.colorWrite=D.colorWrite,this.precision=D.precision,this.polygonOffset=D.polygonOffset,this.polygonOffsetFactor=D.polygonOffsetFactor,this.polygonOffsetUnits=D.polygonOffsetUnits,this.dithering=D.dithering,this.alphaTest=D.alphaTest,this.alphaHash=D.alphaHash,this.alphaToCoverage=D.alphaToCoverage,this.premultipliedAlpha=D.premultipliedAlpha,this.forceSinglePass=D.forceSinglePass,this.allowOverride=D.allowOverride,this.visible=D.visible,this.toneMapped=D.toneMapped,this.userData=JSON.parse(JSON.stringify(D.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(D){if(D===!0)this.version++}}var I5=new c,K$=new c,PD=new c,_D=new c;class rD{constructor(D=new c,$=new c(0,0,-1)){this.origin=D,this.direction=$}set(D,$){return this.origin.copy(D),this.direction.copy($),this}copy(D){return this.origin.copy(D.origin),this.direction.copy(D.direction),this}at(D,$){return $.copy(this.origin).addScaledVector(this.direction,D)}lookAt(D){return this.direction.copy(D).sub(this.origin).normalize(),this}recast(D){return this.origin.copy(this.at(D,I5)),this}closestPointToPoint(D,$){$.subVectors(D,this.origin);let Y=$.dot(this.direction);if(Y<0)return $.copy(this.origin);return $.copy(this.origin).addScaledVector(this.direction,Y)}distanceToPoint(D){return Math.sqrt(this.distanceSqToPoint(D))}distanceSqToPoint(D){let $=I5.subVectors(D,this.origin).dot(this.direction);if($<0)return this.origin.distanceToSquared(D);return I5.copy(this.origin).addScaledVector(this.direction,$),I5.distanceToSquared(D)}distanceSqToSegment(D,$,Y,X){K$.copy(D).add($).multiplyScalar(0.5),PD.copy($).sub(D).normalize(),_D.copy(this.origin).sub(K$);let N=D.distanceTo($)*0.5,K=-this.direction.dot(PD),M=_D.dot(this.direction),J=-_D.dot(PD),L=_D.lengthSq(),E=Math.abs(1-K*K),U,W,G,C;if(E>0)if(U=K*J-M,W=K*M-J,C=N*E,U>=0)if(W>=-C)if(W<=C){let O=1/E;U*=O,W*=O,G=U*(U+K*W+2*M)+W*(K*U+W+2*J)+L}else W=N,U=Math.max(0,-(K*W+M)),G=-U*U+W*(W+2*J)+L;else W=-N,U=Math.max(0,-(K*W+M)),G=-U*U+W*(W+2*J)+L;else if(W<=-C)U=Math.max(0,-(-K*N+M)),W=U>0?-N:Math.min(Math.max(-N,-J),N),G=-U*U+W*(W+2*J)+L;else if(W<=C)U=0,W=Math.min(Math.max(-N,-J),N),G=W*(W+2*J)+L;else U=Math.max(0,-(K*N+M)),W=U>0?N:Math.min(Math.max(-N,-J),N),G=-U*U+W*(W+2*J)+L;else W=K>0?-N:N,U=Math.max(0,-(K*W+M)),G=-U*U+W*(W+2*J)+L;if(Y)Y.copy(this.origin).addScaledVector(this.direction,U);if(X)X.copy(K$).addScaledVector(PD,W);return G}intersectSphere(D,$){if(D.radius<0)return null;I5.subVectors(D.center,this.origin);let Y=I5.dot(this.direction),X=I5.dot(I5)-Y*Y,N=D.radius*D.radius;if(X>N)return null;let K=Math.sqrt(N-X),M=Y-K,J=Y+K;if(J<0)return null;if(M<0)return this.at(J,$);return this.at(M,$)}intersectsSphere(D){if(D.radius<0)return!1;return this.distanceSqToPoint(D.center)<=D.radius*D.radius}distanceToPlane(D){let $=D.normal.dot(this.direction);if($===0){if(D.distanceToPoint(this.origin)===0)return 0;return null}let Y=-(this.origin.dot(D.normal)+D.constant)/$;return Y>=0?Y:null}intersectPlane(D,$){let Y=this.distanceToPlane(D);if(Y===null)return null;return this.at(Y,$)}intersectsPlane(D){let $=D.distanceToPoint(this.origin);if($===0)return!0;if(D.normal.dot(this.direction)*$<0)return!0;return!1}intersectBox(D,$){let Y,X,N,K,M,J,L=1/this.direction.x,E=1/this.direction.y,U=1/this.direction.z,W=this.origin;if(L>=0)Y=(D.min.x-W.x)*L,X=(D.max.x-W.x)*L;else Y=(D.max.x-W.x)*L,X=(D.min.x-W.x)*L;if(E>=0)N=(D.min.y-W.y)*E,K=(D.max.y-W.y)*E;else N=(D.max.y-W.y)*E,K=(D.min.y-W.y)*E;if(Y>K||N>X)return null;if(N>Y||isNaN(Y))Y=N;if(K<X||isNaN(X))X=K;if(U>=0)M=(D.min.z-W.z)*U,J=(D.max.z-W.z)*U;else M=(D.max.z-W.z)*U,J=(D.min.z-W.z)*U;if(Y>J||M>X)return null;if(M>Y||Y!==Y)Y=M;if(J<X||X!==X)X=J;if(X<0)return null;return this.at(Y>=0?Y:X,$)}intersectsBox(D){return this.intersectBox(D,I5)!==null}intersectTriangle(D,$,Y,X,N){let K=this.origin,M=this.direction,J=M.x,L=M.y,E=M.z,U=D.x-K.x,W=D.y-K.y,G=D.z-K.z,C=$.x-K.x,O=$.y-K.y,R=$.z-K.z,Q=Y.x-K.x,Z=Y.y-K.y,q=Y.z-K.z,F=Math.abs(J),B=Math.abs(L),V=Math.abs(E),A,H,P,w,j,I,T,_,k,z,f,p;if(F>=B&&F>=V)if(P=J,I=U,k=C,p=Q,J>=0)A=L,H=E,w=W,j=G,T=O,_=R,z=Z,f=q;else A=E,H=L,w=G,j=W,T=R,_=O,z=q,f=Z;else if(B>=V)if(P=L,I=W,k=O,p=Z,L>=0)A=E,H=J,w=G,j=U,T=R,_=C,z=q,f=Q;else A=J,H=E,w=U,j=G,T=C,_=R,z=Q,f=q;else if(P=E,I=G,k=R,p=q,E>=0)A=J,H=L,w=U,j=W,T=C,_=O,z=Q,f=Z;else A=L,H=J,w=W,j=U,T=O,_=C,z=Z,f=Q;if(P===0)return null;let a=A/P,g=H/P,i=1/P,d=w-a*I,u=j-g*I,b=T-a*k,n=_-g*k,x=z-a*p,G6=f-g*p,A6=x*n-G6*b,O6=d*G6-u*x,b6=b*u-n*d;if(X){if(A6<0||O6<0||b6<0)return null}else if((A6<0||O6<0||b6<0)&&(A6>0||O6>0||b6>0))return null;let _6=A6+O6+b6;if(_6===0)return null;let c6=i*(A6*I+O6*k+b6*p);if(_6>0?c6<0:c6>0)return null;return this.at(c6/_6,N)}applyMatrix4(D){return this.origin.applyMatrix4(D),this.direction.transformDirection(D),this}equals(D){return D.origin.equals(this.origin)&&D.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class d0 extends R2{constructor(D){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new E7(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new G5,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(D)}copy(D){return super.copy(D),this.color.copy(D.color),this.map=D.map,this.lightMap=D.lightMap,this.lightMapIntensity=D.lightMapIntensity,this.aoMap=D.aoMap,this.aoMapIntensity=D.aoMapIntensity,this.specularMap=D.specularMap,this.alphaMap=D.alphaMap,this.envMap=D.envMap,this.envMapRotation.copy(D.envMapRotation),this.combine=D.combine,this.reflectivity=D.reflectivity,this.refractionRatio=D.refractionRatio,this.wireframe=D.wireframe,this.wireframeLinewidth=D.wireframeLinewidth,this.wireframeLinecap=D.wireframeLinecap,this.wireframeLinejoin=D.wireframeLinejoin,this.fog=D.fog,this}}var _X=new Z7,Z2=new rD,AD=new v5,AX=new c,VD=new c,ID=new c,kD=new c,M$=new c,TD=new c,VX=new c,zD=new c;class g7 extends G3{constructor(D=new l7,$=new d0){super();this.isMesh=!0,this.type="Mesh",this.geometry=D,this.material=$,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(D,$){if(super.copy(D,$),D.morphTargetInfluences!==void 0)this.morphTargetInfluences=D.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(D.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},D.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(D.material)?D.material.slice():D.material,this.geometry=D.geometry,this}updateMorphTargets(){let $=this.geometry.morphAttributes,Y=Object.keys($);if(Y.length>0){let X=$[Y[0]];if(X!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let N=0,K=X.length;N<K;N++){let M=X[N].name||String(N);this.morphTargetInfluences.push(0),this.morphTargetDictionary[M]=N}}}}getVertexPosition(D,$){let Y=this.geometry,X=Y.attributes.position,N=Y.morphAttributes.position,K=Y.morphTargetsRelative;$.fromBufferAttribute(X,D);let M=this.morphTargetInfluences;if(N&&M){TD.set(0,0,0);for(let J=0,L=N.length;J<L;J++){let E=M[J],U=N[J];if(E===0)continue;if(M$.fromBufferAttribute(U,D),K)TD.addScaledVector(M$,E);else TD.addScaledVector(M$.sub($),E)}$.add(TD)}return $}intersectsFrustum(D){return D.intersectsObject(this)}raycast(D,$){let Y=this.geometry,X=this.material,N=this.matrixWorld;if(X===void 0)return;if(Y.boundingSphere===null)Y.computeBoundingSphere();if(AD.copy(Y.boundingSphere),AD.applyMatrix4(N),Z2.copy(D.ray).recast(D.near),AD.containsPoint(Z2.origin)===!1){if(Z2.intersectSphere(AD,AX)===null)return;if(Z2.origin.distanceToSquared(AX)>(D.far-D.near)**2)return}if(_X.copy(N).invert(),Z2.copy(D.ray).applyMatrix4(_X),Y.boundingBox!==null){if(Z2.intersectsBox(Y.boundingBox)===!1)return}this._computeIntersections(D,$,Z2)}_computeIntersections(D,$,Y){let X,N=this.geometry,K=this.material,M=N.index,J=N.attributes.position,L=N.attributes.uv,E=N.attributes.uv1,U=N.attributes.normal,W=N.groups,G=N.drawRange;if(M!==null)if(Array.isArray(K))for(let C=0,O=W.length;C<O;C++){let R=W[C],Q=K[R.materialIndex],Z=Math.max(R.start,G.start),q=Math.min(M.count,Math.min(R.start+R.count,G.start+G.count));for(let F=Z,B=q;F<B;F+=3){let V=M.getX(F),A=M.getX(F+1),H=M.getX(F+2);if(X=SD(this,Q,D,Y,L,E,U,V,A,H),X)X.faceIndex=Math.floor(F/3),X.face.materialIndex=R.materialIndex,$.push(X)}}else{let C=Math.max(0,G.start),O=Math.min(M.count,G.start+G.count);for(let R=C,Q=O;R<Q;R+=3){let Z=M.getX(R),q=M.getX(R+1),F=M.getX(R+2);if(X=SD(this,K,D,Y,L,E,U,Z,q,F),X)X.faceIndex=Math.floor(R/3),$.push(X)}}else if(J!==void 0)if(Array.isArray(K))for(let C=0,O=W.length;C<O;C++){let R=W[C],Q=K[R.materialIndex],Z=Math.max(R.start,G.start),q=Math.min(J.count,Math.min(R.start+R.count,G.start+G.count));for(let F=Z,B=q;F<B;F+=3){let V=F,A=F+1,H=F+2;if(X=SD(this,Q,D,Y,L,E,U,V,A,H),X)X.faceIndex=Math.floor(F/3),X.face.materialIndex=R.materialIndex,$.push(X)}}else{let C=Math.max(0,G.start),O=Math.min(J.count,G.start+G.count);for(let R=C,Q=O;R<Q;R+=3){let Z=R,q=R+1,F=R+2;if(X=SD(this,K,D,Y,L,E,U,Z,q,F),X)X.faceIndex=Math.floor(R/3),$.push(X)}}}}function V1(D,$,Y,X,N,K,M,J){let L;if($.side===1)L=X.intersectTriangle(M,K,N,!0,J);else L=X.intersectTriangle(N,K,M,$.side===0,J);if(L===null)return null;zD.copy(J),zD.applyMatrix4(D.matrixWorld);let E=Y.ray.origin.distanceTo(zD);if(E<Y.near||E>Y.far)return null;return{distance:E,point:zD.clone(),object:D}}function SD(D,$,Y,X,N,K,M,J,L,E){D.getVertexPosition(J,VD),D.getVertexPosition(L,ID),D.getVertexPosition(E,kD);let U=V1(D,$,Y,X,VD,ID,kD,VX);if(U){let W=new c;if(e3.getBarycoord(VX,VD,ID,kD,W),N)U.uv=e3.getInterpolatedAttribute(N,J,L,E,W,new C7);if(K)U.uv1=e3.getInterpolatedAttribute(K,J,L,E,W,new C7);if(M){if(U.normal=e3.getInterpolatedAttribute(M,J,L,E,W,new c),U.normal.dot(X.direction)>0)U.normal.multiplyScalar(-1)}let G={a:J,b:L,c:E,normal:new c,materialIndex:0};e3.getNormal(VD,ID,kD,G.normal),U.face=G,U.barycoord=W}return U}var z0=new d7,IX=new d7,kX=new d7,I1=new d7,TX=new Z7,wD=new c,J$=new v5,zX=new Z7,L$=new rD;class tD extends g7{constructor(D,$){super(D,$);this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode="attached",this.bindMatrix=new Z7,this.bindMatrixInverse=new Z7,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let D=this.geometry;if(this.boundingBox===null)this.boundingBox=new C5;this.boundingBox.makeEmpty();let $=D.getAttribute("position");for(let Y=0;Y<$.count;Y++)this.getVertexPosition(Y,wD),this.boundingBox.expandByPoint(wD)}computeBoundingSphere(){let D=this.geometry;if(this.boundingSphere===null)this.boundingSphere=new v5;this.boundingSphere.makeEmpty();let $=D.getAttribute("position");for(let Y=0;Y<$.count;Y++)this.getVertexPosition(Y,wD),this.boundingSphere.expandByPoint(wD)}copy(D,$){return super.copy(D,$),this.bindMode=D.bindMode,this.bindMatrix.copy(D.bindMatrix),this.bindMatrixInverse.copy(D.bindMatrixInverse),this.skeleton=D.skeleton,this.boundingBox=D.boundingBox!==null?D.boundingBox.clone():null,this.boundingSphere=D.boundingSphere!==null?D.boundingSphere.clone():null,this}raycast(D,$){let Y=this.material,X=this.matrixWorld;if(Y===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(J$.copy(this.boundingSphere),J$.applyMatrix4(X),D.ray.intersectsSphere(J$)===!1)return;if(zX.copy(X).invert(),L$.copy(D.ray).applyMatrix4(zX),this.boundingBox!==null){if(L$.intersectsBox(this.boundingBox)===!1)return}this._computeIntersections(D,$,L$)}getVertexPosition(D,$){return super.getVertexPosition(D,$),this.applyBoneTransform(D,$),$}bind(D,$){if(this.skeleton=D,$===void 0)this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),$=this.matrixWorld;this.bindMatrix.copy($),this.bindMatrixInverse.copy($).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let D=new d7,$=this.geometry.attributes.skinWeight;for(let Y=0,X=$.count;Y<X;Y++){D.fromBufferAttribute($,Y);let N=1/D.manhattanLength();if(N!==1/0)D.multiplyScalar(N);else D.set(1,0,0,0);$.setXYZW(Y,D.x,D.y,D.z,D.w)}}updateMatrixWorld(D){if(super.updateMatrixWorld(D),this.bindMode==="attached")this.bindMatrixInverse.copy(this.matrixWorld).invert();else if(this.bindMode==="detached")this.bindMatrixInverse.copy(this.bindMatrix).invert();else Q7("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(D,$){let Y=this.skeleton,X=this.geometry;if(IX.fromBufferAttribute(X.attributes.skinIndex,D),kX.fromBufferAttribute(X.attributes.skinWeight,D),$.isVector4)z0.copy($),$.set(0,0,0,0);else z0.set($.x,$.y,$.z,1),$.set(0,0,0);z0.applyMatrix4(this.bindMatrix);for(let N=0;N<4;N++){let K=kX.getComponent(N);if(K!==0){let M=IX.getComponent(N);TX.multiplyMatrices(Y.bones[M].matrixWorld,Y.boneInverses[M]),$.addScaledVector(I1.copy(z0).applyMatrix4(TX),K)}}if($.isVector4)$.w=z0.w;return $.applyMatrix4(this.bindMatrixInverse)}}class c0 extends G3{constructor(){super();this.isBone=!0,this.type="Bone"}}class a3 extends P3{constructor(D=null,$=1,Y=1,X,N,K,M,J,L=1003,E=1003,U,W){super(null,K,M,J,L,E,X,N,U,W);this.isDataTexture=!0,this.image={data:D,width:$,height:Y},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}var SX=new Z7,k1=new Z7;class n0{constructor(D=[],$=[]){this.uuid=r5(),this.bones=D.slice(0),this.boneInverses=$,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let D=this.bones,$=this.boneInverses;if(this.boneMatrices=new Float32Array(D.length*16),$.length===0)this.calculateInverses();else if(D.length!==$.length){Q7("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let Y=0,X=this.bones.length;Y<X;Y++)this.boneInverses.push(new Z7)}}calculateInverses(){this.boneInverses.length=0;for(let D=0,$=this.bones.length;D<$;D++){let Y=new Z7;if(this.bones[D])Y.copy(this.bones[D].matrixWorld).invert();this.boneInverses.push(Y)}}pose(){for(let D=0,$=this.bones.length;D<$;D++){let Y=this.bones[D];if(Y)Y.matrixWorld.copy(this.boneInverses[D]).invert()}for(let D=0,$=this.bones.length;D<$;D++){let Y=this.bones[D];if(Y){if(Y.parent&&Y.parent.isBone)Y.matrix.copy(Y.parent.matrixWorld).invert(),Y.matrix.multiply(Y.matrixWorld);else Y.matrix.copy(Y.matrixWorld);Y.matrix.decompose(Y.position,Y.quaternion,Y.scale)}}}update(){let D=this.bones,$=this.boneInverses,Y=this.boneMatrices,X=this.boneTexture;for(let N=0,K=D.length;N<K;N++){let M=D[N]?D[N].matrixWorld:k1;SX.multiplyMatrices(M,$[N]),SX.toArray(Y,N*16)}if(X!==null)X.needsUpdate=!0}clone(){return new n0(this.bones,this.boneInverses)}computeBoneTexture(){let D=Math.sqrt(this.bones.length*4);D=Math.ceil(D/4)*4,D=Math.max(D,4);let $=new Float32Array(D*D*4);$.set(this.boneMatrices);let Y=new a3($,D,D,1023,1015);return Y.needsUpdate=!0,this.boneMatrices=$,this.boneTexture=Y,this}getBoneByName(D){for(let $=0,Y=this.bones.length;$<Y;$++){let X=this.bones[$];if(X.name===D)return X}return}dispose(){if(this.boneTexture!==null)this.boneTexture.dispose(),this.boneTexture=null;if(this.previousBoneTexture!==null)this.previousBoneTexture.dispose(),this.previousBoneTexture=null}fromJSON(D,$){this.uuid=D.uuid;for(let Y=0,X=D.bones.length;Y<X;Y++){let N=D.bones[Y],K=$[N];if(K===void 0)Q7("Skeleton: No bone found with UUID:",N),K=new c0;this.bones.push(K),this.boneInverses.push(new Z7().fromArray(D.boneInverses[Y]))}return this.init(),this}toJSON(){let D={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};D.uuid=this.uuid;let $=this.bones,Y=this.boneInverses;for(let X=0,N=$.length;X<N;X++){let K=$[X];D.bones.push(K.uuid);let M=Y[X];D.boneInverses.push(M.toArray())}return D}}class X0 extends M3{constructor(D,$,Y,X=1){super(D,$,Y);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=X}copy(D){return super.copy(D),this.meshPerAttribute=D.meshPerAttribute,this}toJSON(){let D=super.toJSON();return D.meshPerAttribute=this.meshPerAttribute,D.isInstancedBufferAttribute=!0,D}}var r2=new Z7,wX=new Z7,jD=[],jX=new C5,T1=new Z7,S0=new g7,w0=new v5;class eD extends g7{constructor(D,$,Y){super(D,$);this.isInstancedMesh=!0,this.instanceMatrix=new X0(new Float32Array(Y*16),16),this.instanceColor=null,this.morphTexture=null,this.count=Y,this.boundingBox=null,this.boundingSphere=null;for(let X=0;X<Y;X++)this.setMatrixAt(X,T1)}computeBoundingBox(){let D=this.geometry,$=this.count;if(this.boundingBox===null)this.boundingBox=new C5;if(D.boundingBox===null)D.computeBoundingBox();this.boundingBox.makeEmpty();for(let Y=0;Y<$;Y++)this.getMatrixAt(Y,r2),jX.copy(D.boundingBox).applyMatrix4(r2),this.boundingBox.union(jX)}computeBoundingSphere(){let D=this.geometry,$=this.count;if(this.boundingSphere===null)this.boundingSphere=new v5;if(D.boundingSphere===null)D.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let Y=0;Y<$;Y++)this.getMatrixAt(Y,r2),w0.copy(D.boundingSphere).applyMatrix4(r2),this.boundingSphere.union(w0)}copy(D,$){return super.copy(D,$),this.instanceMatrix.copy(D.instanceMatrix),this.morphTexture=D.morphTexture!==null?D.morphTexture.clone():null,this.instanceColor=D.instanceColor!==null?D.instanceColor.clone():null,this.count=D.count,this.boundingBox=D.boundingBox!==null?D.boundingBox.clone():null,this.boundingSphere=D.boundingSphere!==null?D.boundingSphere.clone():null,this}getColorAt(D,$){if(this.instanceColor===null)return $.setRGB(1,1,1);else return $.fromArray(this.instanceColor.array,D*3)}getMatrixAt(D,$){return $.fromArray(this.instanceMatrix.array,D*16)}getMorphAt(D,$){let Y=$.morphTargetInfluences,X=this.morphTexture.source.data.data,N=Y.length+1,K=D*N+1;for(let M=0;M<Y.length;M++)Y[M]=X[K+M]}raycast(D,$){let Y=this.matrixWorld,X=this.count;if(S0.geometry=this.geometry,S0.material=this.material,S0.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(w0.copy(this.boundingSphere),w0.applyMatrix4(Y),D.ray.intersectsSphere(w0)===!1)return;for(let N=0;N<X;N++){this.getMatrixAt(N,r2),wX.multiplyMatrices(Y,r2),S0.matrixWorld=wX,S0.raycast(D,jD);for(let K=0,M=jD.length;K<M;K++){let J=jD[K];J.instanceId=N,J.object=this,$.push(J)}jD.length=0}}setColorAt(D,$){if(this.instanceColor===null)this.instanceColor=new X0(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return $.toArray(this.instanceColor.array,D*3),this}setMatrixAt(D,$){return $.toArray(this.instanceMatrix.array,D*16),this}setMorphAt(D,$){let Y=$.morphTargetInfluences,X=Y.length+1;if(this.morphTexture===null)this.morphTexture=new a3(new Float32Array(X*this.count),X,this.count,1028,1015);let N=this.morphTexture.source.data.data,K=0;for(let L=0;L<Y.length;L++)K+=Y[L];let M=this.geometry.morphTargetsRelative?1:1-K,J=X*D;return N[J]=M,N.set(Y,J+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null)this.instanceColor.dispose();if(this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null}}var H2=new v5,z1=new C7(0.5,0.5),vD=new c;class T5{constructor(D=new B5,$=new B5,Y=new B5,X=new B5,N=new B5,K=new B5){this.planes=[D,$,Y,X,N,K]}set(D,$,Y,X,N,K){let M=this.planes;return M[0].copy(D),M[1].copy($),M[2].copy(Y),M[3].copy(X),M[4].copy(N),M[5].copy(K),this}copy(D){let $=this.planes;for(let Y=0;Y<6;Y++)$[Y].copy(D.planes[Y]);return this}setFromProjectionMatrix(D,$=2000,Y=!1){let X=this.planes,N=D.elements,K=N[0],M=N[1],J=N[2],L=N[3],E=N[4],U=N[5],W=N[6],G=N[7],C=N[8],O=N[9],R=N[10],Q=N[11],Z=N[12],q=N[13],F=N[14],B=N[15];if(X[0].setComponents(L-K,G-E,Q-C,B-Z).normalize(),X[1].setComponents(L+K,G+E,Q+C,B+Z).normalize(),X[2].setComponents(L+M,G+U,Q+O,B+q).normalize(),X[3].setComponents(L-M,G-U,Q-O,B-q).normalize(),Y)X[4].setComponents(J,W,R,F).normalize(),X[5].setComponents(L-J,G-W,Q-R,B-F).normalize();else if(X[4].setComponents(L-J,G-W,Q-R,B-F).normalize(),$===2000)X[5].setComponents(L+J,G+W,Q+R,B+F).normalize();else if($===2001)X[5].setComponents(J,W,R,F).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+$);return this}intersectsObject(D){if(D.boundingSphere!==void 0){if(D.boundingSphere===null)D.computeBoundingSphere();H2.copy(D.boundingSphere).applyMatrix4(D.matrixWorld)}else{let $=D.geometry;if($.boundingSphere===null)$.computeBoundingSphere();H2.copy($.boundingSphere).applyMatrix4(D.matrixWorld)}return this.intersectsSphere(H2)}intersectsSprite(D){H2.center.set(0,0,0);let $=z1.distanceTo(D.center);return H2.radius=0.7071067811865476+$,H2.applyMatrix4(D.matrixWorld),this.intersectsSphere(H2)}intersectsSphere(D){let $=this.planes,Y=D.center,X=-D.radius;for(let N=0;N<6;N++)if($[N].distanceToPoint(Y)<X)return!1;return!0}intersectsBox(D){let $=this.planes;for(let Y=0;Y<6;Y++){let X=$[Y];if(vD.x=X.normal.x>0?D.max.x:D.min.x,vD.y=X.normal.y>0?D.max.y:D.min.y,vD.z=X.normal.z>0?D.max.z:D.min.z,X.distanceToPoint(vD)<0)return!1}return!0}containsPoint(D){let $=this.planes;for(let Y=0;Y<6;Y++)if($[Y].distanceToPoint(D)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var vX=new Z7;class D4{constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(D){let $=D.cameras,Y=this._frustums;for(let X=0;X<$.length;X++){let N=$[X];if(vX.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),Y[X]===void 0)Y[X]=new T5;Y[X].setFromProjectionMatrix(vX,N.coordinateSystem,N.reversedDepth)}return this._count=$.length,this}getFrustum(D){return this._frustums[D]}intersectsObject(D){let $=this._frustums;for(let Y=0;Y<this._count;Y++)if($[Y].intersectsObject(D))return!0;return!1}intersectsSprite(D){let $=this._frustums;for(let Y=0;Y<this._count;Y++)if($[Y].intersectsSprite(D))return!0;return!1}intersectsSphere(D){let $=this._frustums;for(let Y=0;Y<this._count;Y++)if($[Y].intersectsSphere(D))return!0;return!1}intersectsBox(D){let $=this._frustums;for(let Y=0;Y<this._count;Y++)if($[Y].intersectsBox(D))return!0;return!1}containsPoint(D){let $=this._frustums;for(let Y=0;Y<this._count;Y++)if($[Y].containsPoint(D))return!0;return!1}copy(D){this.coordinateSystem=D.coordinateSystem;let $=this._frustums,Y=D._frustums;for(let X=0;X<D._count;X++){if($[X]===void 0)$[X]=new T5;$[X].copy(Y[X])}return this._count=D._count,this}clone(){return new D4().copy(this)}}class $4 extends P3{constructor(D=[],$=301,Y,X,N,K,M,J,L,E){super(D,$,Y,X,N,K,M,J,L,E);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(D){this.image=D}}class i0 extends P3{constructor(D,$,Y,X,N,K,M,J,L){super(D,$,Y,X,N,K,M,J,L);this.isCanvasTexture=!0,this.needsUpdate=!0}}class e5 extends P3{constructor(D,$,Y=1014,X,N,K,M=1003,J=1003,L,E=1026,U=1){if(E!==1026&&E!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let W={width:D,height:$,depth:U};super(W,X,N,K,M,J,E,Y,L);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(D){return super.copy(D),this.source=new p0(Object.assign({},D.image)),this.compareFunction=D.compareFunction,this}toJSON(D){let $=super.toJSON(D);return $.compareFunction=this.compareFunction,$}}class Y4 extends e5{constructor(D,$=1014,Y=301,X,N,K=1003,M=1003,J,L=1026){let E={width:D,height:D,depth:1},U=[E,E,E,E,E,E];super(D,D,$,Y,X,N,K,M,J,L);this.image=U,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(D){this.image=D}}class X4 extends P3{constructor(D=null){super();this.sourceTexture=D,this.isExternalTexture=!0}copy(D){return super.copy(D),this.sourceTexture=D.sourceTexture,this}}class G0 extends l7{constructor(D=1,$=1,Y=1,X=1,N=1,K=1){super();this.type="BoxGeometry",this.parameters={width:D,height:$,depth:Y,widthSegments:X,heightSegments:N,depthSegments:K};let M=this;X=Math.floor(X),N=Math.floor(N),K=Math.floor(K);let J=[],L=[],E=[],U=[],W=0,G=0;C("z","y","x",-1,-1,Y,$,D,K,N,0),C("z","y","x",1,-1,Y,$,-D,K,N,1),C("x","z","y",1,1,D,Y,$,X,K,2),C("x","z","y",1,-1,D,Y,-$,X,K,3),C("x","y","z",1,-1,D,$,Y,X,N,4),C("x","y","z",-1,-1,D,$,-Y,X,N,5),this.setIndex(J),this.setAttribute("position",new S7(L,3)),this.setAttribute("normal",new S7(E,3)),this.setAttribute("uv",new S7(U,2));function C(O,R,Q,Z,q,F,B,V,A,H,P){let w=F/A,j=B/H,I=F/2,T=B/2,_=V/2,k=A+1,z=H+1,f=0,p=0,a=new c;for(let g=0;g<z;g++){let i=g*j-T;for(let d=0;d<k;d++){let u=d*w-I;a[O]=u*Z,a[R]=i*q,a[Q]=_,L.push(a.x,a.y,a.z),a[O]=0,a[R]=0,a[Q]=V>0?1:-1,E.push(a.x,a.y,a.z),U.push(d/A),U.push(1-g/H),f+=1}}for(let g=0;g<H;g++)for(let i=0;i<A;i++){let d=W+i+k*g,u=W+i+k*(g+1),b=W+(i+1)+k*(g+1),n=W+(i+1)+k*g;J.push(d,u,n),J.push(u,b,n),p+=6}M.addGroup(G,p,P),G+=p,W+=f}}copy(D){return super.copy(D),this.parameters=Object.assign({},D.parameters),this}static fromJSON(D){return new G0(D.width,D.height,D.depth,D.widthSegments,D.heightSegments,D.depthSegments)}}class P2 extends l7{constructor(D=1,$=1,Y=1,X=1){super();this.type="PlaneGeometry",this.parameters={width:D,height:$,widthSegments:Y,heightSegments:X};let N=D/2,K=$/2,M=Math.floor(Y),J=Math.floor(X),L=M+1,E=J+1,U=D/M,W=$/J,G=[],C=[],O=[],R=[];for(let Q=0;Q<E;Q++){let Z=Q*W-K;for(let q=0;q<L;q++){let F=q*U-N;C.push(F,-Z,0),O.push(0,0,1),R.push(q/M),R.push(1-Q/J)}}for(let Q=0;Q<J;Q++)for(let Z=0;Z<M;Z++){let q=Z+L*Q,F=Z+L*(Q+1),B=Z+1+L*(Q+1),V=Z+1+L*Q;G.push(q,F,V),G.push(F,B,V)}this.setIndex(G),this.setAttribute("position",new S7(C,3)),this.setAttribute("normal",new S7(O,3)),this.setAttribute("uv",new S7(R,2))}copy(D){return super.copy(D),this.parameters=Object.assign({},D.parameters),this}static fromJSON(D){return new P2(D.width,D.height,D.widthSegments,D.heightSegments)}}class s0 extends l7{constructor(D=1,$=32,Y=16,X=0,N=Math.PI*2,K=0,M=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:D,widthSegments:$,heightSegments:Y,phiStart:X,phiLength:N,thetaStart:K,thetaLength:M},$=Math.max(3,Math.floor($)),Y=Math.max(2,Math.floor(Y));let J=Math.min(K+M,Math.PI),L=0,E=[],U=new c,W=new c,G=[],C=[],O=[],R=[];for(let Q=0;Q<=Y;Q++){let Z=[],q=Q/Y,F=K+q*M,B=D*Math.cos(F),V=Math.sqrt(D*D-B*B),A=0;if(Q===0&&K===0)A=0.5/$;else if(Q===Y&&J===Math.PI)A=-0.5/$;for(let H=0;H<=$;H++){let P=H/$,w=X+P*N;U.x=-V*Math.cos(w),U.y=B,U.z=V*Math.sin(w),C.push(U.x,U.y,U.z),W.copy(U).normalize(),O.push(W.x,W.y,W.z),R.push(P+A,1-q),Z.push(L++)}E.push(Z)}for(let Q=0;Q<Y;Q++)for(let Z=0;Z<$;Z++){let q=E[Q][Z+1],F=E[Q][Z],B=E[Q+1][Z],V=E[Q+1][Z+1];if(Q!==0||K>0)G.push(q,F,V);if(Q!==Y-1||J<Math.PI)G.push(F,B,V)}this.setIndex(G),this.setAttribute("position",new S7(C,3)),this.setAttribute("normal",new S7(O,3)),this.setAttribute("uv",new S7(R,2))}copy(D){return super.copy(D),this.parameters=Object.assign({},D.parameters),this}static fromJSON(D){return new s0(D.radius,D.widthSegments,D.heightSegments,D.phiStart,D.phiLength,D.thetaStart,D.thetaLength)}}function _2(D){let $={};for(let Y in D){$[Y]={};for(let X in D[Y]){let N=D[Y][X];if(fX(N))if(N.isRenderTargetTexture)Q7("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),$[Y][X]=null;else $[Y][X]=N.clone();else if(Array.isArray(N))if(fX(N[0])){let K=[];for(let M=0,J=N.length;M<J;M++)K[M]=N[M].clone();$[Y][X]=K}else $[Y][X]=N.slice();else $[Y][X]=N}}return $}function v3(D){let $={};for(let Y=0;Y<D.length;Y++){let X=_2(D[Y]);for(let N in X)$[N]=X[N]}return $}function fX(D){return D&&(D.isColor||D.isMatrix3||D.isMatrix4||D.isVector2||D.isVector3||D.isVector4||D.isTexture||D.isQuaternion)}function S1(D){let $=[];for(let Y=0;Y<D.length;Y++)$.push(D[Y].clone());return $}function HY(D){let $=D.getRenderTarget();if($===null)return D.outputColorSpace;if($.isXRRenderTarget===!0)return $.texture.colorSpace;return y7.workingColorSpace}var pN={clone:_2,merge:v3},w1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,j1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class D3 extends R2{constructor(D){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=w1,this.fragmentShader=j1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,D!==void 0)this.setValues(D)}copy(D){return super.copy(D),this.fragmentShader=D.fragmentShader,this.vertexShader=D.vertexShader,this.uniforms=_2(D.uniforms),this.uniformsGroups=S1(D.uniformsGroups),this.defines=Object.assign({},D.defines),this.wireframe=D.wireframe,this.wireframeLinewidth=D.wireframeLinewidth,this.fog=D.fog,this.lights=D.lights,this.clipping=D.clipping,this.extensions=Object.assign({},D.extensions),this.glslVersion=D.glslVersion,this.defaultAttributeValues=Object.assign({},D.defaultAttributeValues),this.index0AttributeName=D.index0AttributeName,this.uniformsNeedUpdate=D.uniformsNeedUpdate,this}toJSON(D){let $=super.toJSON(D);$.glslVersion=this.glslVersion,$.uniforms={};for(let X in this.uniforms){let K=this.uniforms[X].value;if(K&&K.isTexture)$.uniforms[X]={type:"t",value:K.toJSON(D).uuid};else if(K&&K.isColor)$.uniforms[X]={type:"c",value:K.getHex()};else if(K&&K.isVector2)$.uniforms[X]={type:"v2",value:K.toArray()};else if(K&&K.isVector3)$.uniforms[X]={type:"v3",value:K.toArray()};else if(K&&K.isVector4)$.uniforms[X]={type:"v4",value:K.toArray()};else if(K&&K.isMatrix3)$.uniforms[X]={type:"m3",value:K.toArray()};else if(K&&K.isMatrix4)$.uniforms[X]={type:"m4",value:K.toArray()};else $.uniforms[X]={value:K}}if(Object.keys(this.defines).length>0)$.defines=this.defines;$.vertexShader=this.vertexShader,$.fragmentShader=this.fragmentShader,$.lights=this.lights,$.clipping=this.clipping;let Y={};for(let X in this.extensions)if(this.extensions[X]===!0)Y[X]=!0;if(Object.keys(Y).length>0)$.extensions=Y;return $}fromJSON(D,$){if(super.fromJSON(D,$),D.uniforms!==void 0)for(let Y in D.uniforms){let X=D.uniforms[Y];switch(this.uniforms[Y]={},X.type){case"t":this.uniforms[Y].value=$[X.value]||null;break;case"c":this.uniforms[Y].value=new E7().setHex(X.value);break;case"v2":this.uniforms[Y].value=new C7().fromArray(X.value);break;case"v3":this.uniforms[Y].value=new c().fromArray(X.value);break;case"v4":this.uniforms[Y].value=new d7().fromArray(X.value);break;case"m3":this.uniforms[Y].value=new O7().fromArray(X.value);break;case"m4":this.uniforms[Y].value=new Z7().fromArray(X.value);break;default:this.uniforms[Y].value=X.value}}if(D.defines!==void 0)this.defines=D.defines;if(D.vertexShader!==void 0)this.vertexShader=D.vertexShader;if(D.fragmentShader!==void 0)this.fragmentShader=D.fragmentShader;if(D.glslVersion!==void 0)this.glslVersion=D.glslVersion;if(D.extensions!==void 0)for(let Y in D.extensions)this.extensions[Y]=D.extensions[Y];if(D.lights!==void 0)this.lights=D.lights;if(D.clipping!==void 0)this.clipping=D.clipping;return this}}class BY extends D3{constructor(D){super(D);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class $5 extends R2{constructor(D){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new E7(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new E7(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new C7(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new G5,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(D)}copy(D){return super.copy(D),this.defines={STANDARD:""},this.color.copy(D.color),this.roughness=D.roughness,this.metalness=D.metalness,this.map=D.map,this.lightMap=D.lightMap,this.lightMapIntensity=D.lightMapIntensity,this.aoMap=D.aoMap,this.aoMapIntensity=D.aoMapIntensity,this.emissive.copy(D.emissive),this.emissiveMap=D.emissiveMap,this.emissiveIntensity=D.emissiveIntensity,this.bumpMap=D.bumpMap,this.bumpScale=D.bumpScale,this.normalMap=D.normalMap,this.normalMapType=D.normalMapType,this.normalScale.copy(D.normalScale),this.displacementMap=D.displacementMap,this.displacementScale=D.displacementScale,this.displacementBias=D.displacementBias,this.roughnessMap=D.roughnessMap,this.metalnessMap=D.metalnessMap,this.alphaMap=D.alphaMap,this.envMap=D.envMap,this.envMapRotation.copy(D.envMapRotation),this.envMapIntensity=D.envMapIntensity,this.wireframe=D.wireframe,this.wireframeLinewidth=D.wireframeLinewidth,this.wireframeLinecap=D.wireframeLinecap,this.wireframeLinejoin=D.wireframeLinejoin,this.flatShading=D.flatShading,this.fog=D.fog,this}}class UY extends R2{constructor(D){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(D)}copy(D){return super.copy(D),this.depthPacking=D.depthPacking,this.map=D.map,this.alphaMap=D.alphaMap,this.displacementMap=D.displacementMap,this.displacementScale=D.displacementScale,this.displacementBias=D.displacementBias,this.wireframe=D.wireframe,this.wireframeLinewidth=D.wireframeLinewidth,this}}class CY extends R2{constructor(D){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(D)}copy(D){return super.copy(D),this.map=D.map,this.alphaMap=D.alphaMap,this.displacementMap=D.displacementMap,this.displacementScale=D.displacementScale,this.displacementBias=D.displacementBias,this}}function t2(D,$){if(!D||D.constructor===$)return D;if(typeof $.BYTES_PER_ELEMENT==="number")return new $(D);return Array.prototype.slice.call(D)}function fD(D){return D!==void 0&&D.inTangents!==void 0&&D.outTangents!==void 0}class A2{constructor(D,$,Y,X){this.parameterPositions=D,this._cachedIndex=0,this.resultBuffer=X!==void 0?X:new $.constructor(Y),this.sampleValues=$,this.valueSize=Y,this.settings=null,this.DefaultSettings_={}}evaluate(D){let $=this.parameterPositions,Y=this._cachedIndex,X=$[Y],N=$[Y-1];Y:{D:{let K;$:{X:if(!(D<X)){for(let M=Y+2;;){if(X===void 0){if(D<N)break X;return Y=$.length,this._cachedIndex=Y,this.copySampleValue_(Y-1)}if(Y===M)break;if(N=X,X=$[++Y],D<X)break D}K=$.length;break $}if(!(D>=N)){let M=$[1];if(D<M)Y=2,N=M;for(let J=Y-2;;){if(N===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(Y===J)break;if(X=N,N=$[--Y-1],D>=N)break D}K=Y,Y=0;break $}break Y}while(Y<K){let M=Y+K>>>1;if(D<$[M])K=M;else Y=M+1}if(X=$[Y],N=$[Y-1],N===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(X===void 0)return Y=$.length,this._cachedIndex=Y,this.copySampleValue_(Y-1)}this._cachedIndex=Y,this.intervalChanged_(Y,N,X)}return this.interpolate_(Y,N,D,X)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(D){let $=this.resultBuffer,Y=this.sampleValues,X=this.valueSize,N=D*X;for(let K=0;K!==X;++K)$[K]=Y[N+K];return $}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class FY extends A2{constructor(D,$,Y,X){super(D,$,Y,X);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(D,$,Y){let X=this.parameterPositions,N=D-2,K=D+1,M=X[N],J=X[K];if(M===void 0)switch(this.getSettings_().endingStart){case 2401:N=D,M=2*$-Y;break;case 2402:N=X.length-2,M=$+X[N]-X[N+1];break;default:N=D,M=Y}if(J===void 0)switch(this.getSettings_().endingEnd){case 2401:K=D,J=2*Y-$;break;case 2402:K=1,J=Y+X[1]-X[0];break;default:K=D-1,J=$}let L=(Y-$)*0.5,E=this.valueSize;this._weightPrev=L/($-M),this._weightNext=L/(J-Y),this._offsetPrev=N*E,this._offsetNext=K*E}interpolate_(D,$,Y,X){let N=this.resultBuffer,K=this.sampleValues,M=this.valueSize,J=D*M,L=J-M,E=this._offsetPrev,U=this._offsetNext,W=this._weightPrev,G=this._weightNext,C=(Y-$)/(X-$),O=C*C,R=O*C,Q=-W*R+2*W*O-W*C,Z=(1+W)*R+(-1.5-2*W)*O+(-0.5+W)*C+1,q=(-1-G)*R+(1.5+G)*O+0.5*C,F=G*R-G*O;for(let B=0;B!==M;++B)N[B]=Q*K[E+B]+Z*K[L+B]+q*K[J+B]+F*K[U+B];return N}}class OY extends A2{constructor(D,$,Y,X){super(D,$,Y,X)}interpolate_(D,$,Y,X){let N=this.resultBuffer,K=this.sampleValues,M=this.valueSize,J=D*M,L=J-M,E=(Y-$)/(X-$),U=1-E;for(let W=0;W!==M;++W)N[W]=K[L+W]*U+K[J+W]*E;return N}}class qY extends A2{constructor(D,$,Y,X){super(D,$,Y,X)}interpolate_(D){return this.copySampleValue_(D-1)}}class RY extends A2{interpolate_(D,$,Y,X){let N=this.resultBuffer,K=this.sampleValues,M=this.valueSize,J=D*M,L=J-M,E=this.inTangents,U=this.outTangents;if(!E||!U){let C=(Y-$)/(X-$),O=1-C;for(let R=0;R!==M;++R)N[R]=K[L+R]*O+K[J+R]*C;return N}let W=M*2,G=D-1;for(let C=0;C!==M;++C){let O=K[L+C],R=K[J+C],Q=G*W+C*2,Z=U[Q],q=U[Q+1],F=D*W+C*2,B=E[F],V=E[F+1],A=f1(Y,$,Z,B,X);N[C]=uN(A,O,q,V,R)}return N}}function uN(D,$,Y,X,N){let K=1-D;return K*K*K*$+3*K*K*D*Y+3*K*D*D*X+D*D*D*N}function v1(D,$,Y,X,N){let K=1-D;return 3*K*K*(Y-$)+6*K*D*(X-Y)+3*D*D*(N-X)}function f1(D,$,Y,X,N){let K=(D-$)/(N-$);for(let M=0;M<8;M++){let J=uN(K,$,Y,X,N)-D;if(Math.abs(J)<0.0000000001)break;let L=v1(K,$,Y,X,N);if(Math.abs(L)<0.0000000001)break;K=Math.max(0,Math.min(1,K-J/L))}return K}class Y5{constructor(D,$,Y,X){if(D===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if($===void 0||$.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+D);this.name=D,this.times=t2($,this.TimeBufferType),this.values=t2(Y,this.ValueBufferType),this.setInterpolation(X||this.DefaultInterpolation)}static toJSON(D){let $=D.constructor,Y;if($.toJSON!==this.toJSON)Y=$.toJSON(D);else{Y={name:D.name,times:t2(D.times,Array),values:t2(D.values,Array)};let X=D.getInterpolation();if(X!==D.DefaultInterpolation)Y.interpolation=X;if(fD(D.settings))Y.settings={inTangents:t2(D.settings.inTangents,Array),outTangents:t2(D.settings.outTangents,Array)}}return Y.type=D.ValueTypeName,Y}InterpolantFactoryMethodDiscrete(D){return new qY(this.times,this.values,this.getValueSize(),D)}InterpolantFactoryMethodLinear(D){return new OY(this.times,this.values,this.getValueSize(),D)}InterpolantFactoryMethodSmooth(D){return new FY(this.times,this.values,this.getValueSize(),D)}InterpolantFactoryMethodBezier(D){let $=new RY(this.times,this.values,this.getValueSize(),D);if(this.settings)$.inTangents=this.settings.inTangents,$.outTangents=this.settings.outTangents;return $}setInterpolation(D){let $;switch(D){case 2300:$=this.InterpolantFactoryMethodDiscrete;break;case 2301:$=this.InterpolantFactoryMethodLinear;break;case 2302:$=this.InterpolantFactoryMethodSmooth;break;case 2303:$=this.InterpolantFactoryMethodBezier;break}if($===void 0){let Y="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(D!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(Y);return Q7("KeyframeTrack:",Y),this}return this.createInterpolant=$,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(D){if(D!==0){let $=this.times;for(let Y=0,X=$.length;Y!==X;++Y)$[Y]+=D;if(fD(this.settings))yX(this.settings.inTangents,D),yX(this.settings.outTangents,D)}return this}scale(D){if(D!==1){let $=this.times;for(let Y=0,X=$.length;Y!==X;++Y)$[Y]*=D;if(fD(this.settings))bX(this.settings.inTangents,D),bX(this.settings.outTangents,D)}return this}trim(D,$){let Y=this.times,X=Y.length,N=0,K=X-1;while(N!==X&&Y[N]<D)++N;while(K!==-1&&Y[K]>$)--K;if(++K,N!==0||K!==X){if(N>=K)K=Math.max(K,1),N=K-1;let M=this.getValueSize();this.times=Y.slice(N,K),this.values=this.values.slice(N*M,K*M)}return this}validate(){let D=!0,$=this.getValueSize();if($-Math.floor($)!==0)U7("KeyframeTrack: Invalid value size in track.",this),D=!1;let Y=this.times,X=this.values,N=Y.length;if(N===0)U7("KeyframeTrack: Track is empty.",this),D=!1;let K=null;for(let M=0;M!==N;M++){let J=Y[M];if(typeof J==="number"&&isNaN(J)){U7("KeyframeTrack: Time is not a valid number.",this,M,J),D=!1;break}if(K!==null&&K>J){U7("KeyframeTrack: Out of order keys.",this,M,J,K),D=!1;break}K=J}if(X!==void 0){if(J1(X))for(let M=0,J=X.length;M!==J;++M){let L=X[M];if(isNaN(L)){U7("KeyframeTrack: Value is not a valid number.",this,M,L),D=!1;break}}}return D}optimize(){let D=this.times.slice(),$=this.values.slice(),Y=this.getValueSize(),X=this.getInterpolation()===2302,N=D.length-1,K=1;for(let M=1;M<N;++M){let J=!1,L=D[M],E=D[M+1];if(L!==E&&(M!==1||L!==D[0]))if(!X){let U=M*Y,W=U-Y,G=U+Y;for(let C=0;C!==Y;++C){let O=$[U+C];if(O!==$[W+C]||O!==$[G+C]){J=!0;break}}}else J=!0;if(J){if(M!==K){D[K]=D[M];let U=M*Y,W=K*Y;for(let G=0;G!==Y;++G)$[W+G]=$[U+G]}++K}}if(N>0){D[K]=D[N];for(let M=N*Y,J=K*Y,L=0;L!==Y;++L)$[J+L]=$[M+L];++K}if(K!==D.length)this.times=D.slice(0,K),this.values=$.slice(0,K*Y);else this.times=D,this.values=$;return this}clone(){let D=this.times.slice(),$=this.values.slice(),X=new this.constructor(this.name,D,$);if(X.createInterpolant=this.createInterpolant,fD(this.settings))X.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return X}}function yX(D,$){for(let Y=0,X=D.length;Y!==X;Y+=2)D[Y]+=$}function bX(D,$){for(let Y=0,X=D.length;Y!==X;Y+=2)D[Y]*=$}Y5.prototype.ValueTypeName="";Y5.prototype.TimeBufferType=Float32Array;Y5.prototype.ValueBufferType=Float32Array;Y5.prototype.DefaultInterpolation=2301;class V2 extends Y5{constructor(D,$,Y){super(D,$,Y)}}V2.prototype.ValueTypeName="bool";V2.prototype.ValueBufferType=Array;V2.prototype.DefaultInterpolation=2300;V2.prototype.InterpolantFactoryMethodLinear=void 0;V2.prototype.InterpolantFactoryMethodSmooth=void 0;class PY extends Y5{constructor(D,$,Y,X){super(D,$,Y,X)}}PY.prototype.ValueTypeName="color";class _Y extends Y5{constructor(D,$,Y,X){super(D,$,Y,X)}}_Y.prototype.ValueTypeName="number";class AY extends A2{constructor(D,$,Y,X){super(D,$,Y,X)}interpolate_(D,$,Y,X){let N=this.resultBuffer,K=this.sampleValues,M=this.valueSize,J=(Y-$)/(X-$),L=D*M;for(let E=L+M;L!==E;L+=4)c7.slerpFlat(N,0,K,L-M,K,L,J);return N}}class N4 extends Y5{constructor(D,$,Y,X){super(D,$,Y,X)}InterpolantFactoryMethodLinear(D){return new AY(this.times,this.values,this.getValueSize(),D)}}N4.prototype.ValueTypeName="quaternion";N4.prototype.InterpolantFactoryMethodSmooth=void 0;class I2 extends Y5{constructor(D,$,Y){super(D,$,Y)}}I2.prototype.ValueTypeName="string";I2.prototype.ValueBufferType=Array;I2.prototype.DefaultInterpolation=2300;I2.prototype.InterpolantFactoryMethodLinear=void 0;I2.prototype.InterpolantFactoryMethodSmooth=void 0;class VY extends Y5{constructor(D,$,Y,X){super(D,$,Y,X)}}VY.prototype.ValueTypeName="vector";class IY{constructor(D,$,Y){let X=this,N=!1,K=0,M=0,J=void 0,L=[];this.onStart=void 0,this.onLoad=D,this.onProgress=$,this.onError=Y,this._abortController=null,this.itemStart=function(E){if(M++,N===!1){if(X.onStart!==void 0)X.onStart(E,K,M)}N=!0},this.itemEnd=function(E){if(K++,X.onProgress!==void 0)X.onProgress(E,K,M);if(K===M){if(N=!1,X.onLoad!==void 0)X.onLoad()}},this.itemError=function(E){if(X.onError!==void 0)X.onError(E)},this.resolveURL=function(E){if(E=E.normalize("NFC"),J)return J(E);return E},this.setURLModifier=function(E){return J=E,this},this.addHandler=function(E,U){return L.push(E,U),this},this.removeHandler=function(E){let U=L.indexOf(E);if(U!==-1)L.splice(U,2);return this},this.getHandler=function(E){for(let U=0,W=L.length;U<W;U+=2){let G=L[U],C=L[U+1];if(G.global)G.lastIndex=0;if(G.test(E))return C}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var lN=new IY;class kY{constructor(D){if(this.manager=D!==void 0?D:lN,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(D,$){let Y=this;return new Promise(function(X,N){Y.load(D,X,$,N)})}parse(){}setCrossOrigin(D){return this.crossOrigin=D,this}setWithCredentials(D){return this.withCredentials=D,this}setPath(D){return this.path=D,this}setResourcePath(D){return this.resourcePath=D,this}setRequestHeader(D){return this.requestHeader=D,this}setPriority(D){return this.priority=D,this}setCache(D){return this.cache=D,this}abort(){return this}}kY.DEFAULT_MATERIAL_NAME="__DEFAULT";class K4 extends G3{static registerNode(D){this.prototype._lightNode=D}constructor(D,$=1){super();this.isLight=!0,this.type="Light",this.color=new E7(D),this.intensity=$}copy(D,$){return super.copy(D,$),this.color.copy(D.color),this.intensity=D.intensity,this}toJSON(D){let $=super.toJSON(D);return $.object.color=this.color.getHex(),$.object.intensity=this.intensity,$}}class M4 extends K4{constructor(D,$,Y){super(D,Y);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(G3.DEFAULT_UP),this.updateMatrix(),this.groundColor=new E7($)}copy(D,$){return super.copy(D,$),this.groundColor.copy(D.groundColor),this}toJSON(D){let $=super.toJSON(D);return $.object.groundColor=this.groundColor.getHex(),$}}var E$=new Z7,hX=new c,xX=new c;class TY{constructor(D){this.camera=D,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new C7(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new Z7,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new T5,this._frameExtents=new C7(1,1),this._viewportCount=1,this._viewports=[new d7(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(D){let $=this.camera;hX.setFromMatrixPosition(D.matrixWorld),$.position.copy(hX),xX.setFromMatrixPosition(D.target.matrixWorld),$.lookAt(xX),$.updateMatrixWorld(),this._updateMatrix($,this.matrix,this._frustum)}_updateMatrix(D,$,Y,X){E$.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),Y.setFromProjectionMatrix(E$,D.coordinateSystem,D.reversedDepth);let N=this._frameExtents,K=X?X.z/N.x:1,M=X?X.w/N.y:1,J=X?X.x/N.x:0,L=X?X.y/N.y:0;if(D.coordinateSystem===2001||D.reversedDepth)$.set(0.5*K,0,0,0.5*K+J,0,0.5*M,0,0.5*M+L,0,0,1,0,0,0,0,1);else $.set(0.5*K,0,0,0.5*K+J,0,0.5*M,0,0.5*M+L,0,0,0.5,0.5,0,0,0,1);$.multiply(E$)}getViewport(D){return this._viewports[D]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(D){return this.camera=D.camera.clone(),this.intensity=D.intensity,this.bias=D.bias,this.radius=D.radius,this.autoUpdate=D.autoUpdate,this.needsUpdate=D.needsUpdate,this.normalBias=D.normalBias,this.blurSamples=D.blurSamples,this.mapSize.copy(D.mapSize),this.mapType=D.mapType,this.biasNode=D.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let D={};return D.intensity=this.intensity,D.bias=this.bias,D.normalBias=this.normalBias,D.radius=this.radius,D.blurSamples=this.blurSamples,D.mapSize=this.mapSize.toArray(),D.mapType=this.mapType,D.camera=this.camera.toJSON(!1).object,delete D.camera.matrix,D}}var yD=new c,bD=new c7,H5=new c;class J4 extends G3{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Z7,this.projectionMatrix=new Z7,this.projectionMatrixInverse=new Z7,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(D,$){return super.copy(D,$),this.matrixWorldInverse.copy(D.matrixWorldInverse),this.projectionMatrix.copy(D.projectionMatrix),this.projectionMatrixInverse.copy(D.projectionMatrixInverse),this.coordinateSystem=D.coordinateSystem,this}getWorldDirection(D){return super.getWorldDirection(D).negate()}updateMatrixWorld(D){if(super.updateMatrixWorld(D),this.matrixWorld.decompose(yD,bD,H5),H5.x===1&&H5.y===1&&H5.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(yD,bD,H5.set(1,1,1)).invert()}updateWorldMatrix(D,$,Y=!1){if(super.updateWorldMatrix(D,$,Y),this.matrixWorld.decompose(yD,bD,H5),H5.x===1&&H5.y===1&&H5.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(yD,bD,H5.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}var c5=new c,gX=new C7,mX=new C7;class d3 extends J4{constructor(D=50,$=1,Y=0.1,X=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=D,this.zoom=1,this.near=Y,this.far=X,this.focus=10,this.aspect=$,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(D,$){return super.copy(D,$),this.fov=D.fov,this.zoom=D.zoom,this.near=D.near,this.far=D.far,this.focus=D.focus,this.aspect=D.aspect,this.view=D.view===null?null:Object.assign({},D.view),this.filmGauge=D.filmGauge,this.filmOffset=D.filmOffset,this}setFocalLength(D){let $=0.5*this.getFilmHeight()/D;this.fov=hD*2*Math.atan($),this.updateProjectionMatrix()}getFocalLength(){let D=Math.tan(m4*0.5*this.fov);return 0.5*this.getFilmHeight()/D}getEffectiveFOV(){return hD*2*Math.atan(Math.tan(m4*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(D,$,Y){c5.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),$.set(c5.x,c5.y).multiplyScalar(-D/c5.z),c5.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),Y.set(c5.x,c5.y).multiplyScalar(-D/c5.z)}getViewSize(D,$){return this.getViewBounds(D,gX,mX),$.subVectors(mX,gX)}setViewOffset(D,$,Y,X,N,K){if(this.aspect=D/$,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=D,this.view.fullHeight=$,this.view.offsetX=Y,this.view.offsetY=X,this.view.width=N,this.view.height=K,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let D=this.near,$=D*Math.tan(m4*0.5*this.fov)/this.zoom,Y=2*$,X=this.aspect*Y,N=-0.5*X,K=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:J,fullHeight:L}=K;N+=K.offsetX*X/J,$-=K.offsetY*Y/L,X*=K.width/J,Y*=K.height/L}let M=this.filmOffset;if(M!==0)N+=D*M/this.getFilmWidth();this.projectionMatrix.makePerspective(N,N+X,$,$-Y,D,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(D){let $=super.toJSON(D);if($.object.fov=this.fov,$.object.zoom=this.zoom,$.object.near=this.near,$.object.far=this.far,$.object.focus=this.focus,$.object.aspect=this.aspect,this.view!==null)$.object.view=Object.assign({},this.view);return $.object.filmGauge=this.filmGauge,$.object.filmOffset=this.filmOffset,$}}class D2 extends J4{constructor(D=-1,$=1,Y=1,X=-1,N=0.1,K=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=D,this.right=$,this.top=Y,this.bottom=X,this.near=N,this.far=K,this.updateProjectionMatrix()}copy(D,$){return super.copy(D,$),this.left=D.left,this.right=D.right,this.top=D.top,this.bottom=D.bottom,this.near=D.near,this.far=D.far,this.zoom=D.zoom,this.view=D.view===null?null:Object.assign({},D.view),this}setViewOffset(D,$,Y,X,N,K){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=D,this.view.fullHeight=$,this.view.offsetX=Y,this.view.offsetY=X,this.view.width=N,this.view.height=K,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let D=(this.right-this.left)/(2*this.zoom),$=(this.top-this.bottom)/(2*this.zoom),Y=(this.right+this.left)/2,X=(this.top+this.bottom)/2,N=Y-D,K=Y+D,M=X+$,J=X-$;if(this.view!==null&&this.view.enabled){let L=(this.right-this.left)/this.view.fullWidth/this.zoom,E=(this.top-this.bottom)/this.view.fullHeight/this.zoom;N+=L*this.view.offsetX,K=N+L*this.view.width,M-=E*this.view.offsetY,J=M-E*this.view.height}this.projectionMatrix.makeOrthographic(N,K,M,J,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(D){let $=super.toJSON(D);if($.object.zoom=this.zoom,$.object.left=this.left,$.object.right=this.right,$.object.top=this.top,$.object.bottom=this.bottom,$.object.near=this.near,$.object.far=this.far,this.view!==null)$.object.view=Object.assign({},this.view);return $}}class dN extends TY{constructor(){super(new D2(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class L4 extends K4{constructor(D,$){super(D,$);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(G3.DEFAULT_UP),this.updateMatrix(),this.target=new G3,this.shadow=new dN}dispose(){super.dispose(),this.shadow.dispose()}copy(D){return super.copy(D),this.target=D.target.clone(),this.shadow=D.shadow.clone(),this}toJSON(D){let $=super.toJSON(D);return $.object.shadow=this.shadow.toJSON(),$.object.target=this.target.uuid,$}}class E4 extends l7{constructor(){super();this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(D){return super.copy(D),this.instanceCount=D.instanceCount,this}toJSON(){let D=super.toJSON();return D.instanceCount=this.instanceCount,D.isInstancedBufferGeometry=!0,D}}var e2=-90,D0=1;class o0 extends G3{constructor(D,$,Y){super();this.type="CubeCamera",this.renderTarget=Y,this.coordinateSystem=null,this.activeMipmapLevel=0;let X=new d3(e2,D0,D,$);X.layers=this.layers,this.add(X);let N=new d3(e2,D0,D,$);N.layers=this.layers,this.add(N);let K=new d3(e2,D0,D,$);K.layers=this.layers,this.add(K);let M=new d3(e2,D0,D,$);M.layers=this.layers,this.add(M);let J=new d3(e2,D0,D,$);J.layers=this.layers,this.add(J);let L=new d3(e2,D0,D,$);L.layers=this.layers,this.add(L)}updateCoordinateSystem(){let D=this.coordinateSystem,$=this.children.concat(),[Y,X,N,K,M,J]=$;for(let L of $)this.remove(L);if(D===2000)Y.up.set(0,1,0),Y.lookAt(1,0,0),X.up.set(0,1,0),X.lookAt(-1,0,0),N.up.set(0,0,-1),N.lookAt(0,1,0),K.up.set(0,0,1),K.lookAt(0,-1,0),M.up.set(0,1,0),M.lookAt(0,0,1),J.up.set(0,1,0),J.lookAt(0,0,-1);else if(D===2001)Y.up.set(0,-1,0),Y.lookAt(-1,0,0),X.up.set(0,-1,0),X.lookAt(1,0,0),N.up.set(0,0,1),N.lookAt(0,1,0),K.up.set(0,0,-1),K.lookAt(0,-1,0),M.up.set(0,-1,0),M.lookAt(0,0,1),J.up.set(0,-1,0),J.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+D);for(let L of $)this.add(L),L.updateMatrixWorld()}update(D,$){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:Y,activeMipmapLevel:X}=this;if(this.coordinateSystem!==D.coordinateSystem)this.coordinateSystem=D.coordinateSystem,this.updateCoordinateSystem();let[N,K,M,J,L,E]=this.children,U=D.getRenderTarget(),W=D.getActiveCubeFace(),G=D.getActiveMipmapLevel(),C=D.xr.enabled;D.xr.enabled=!1;let O=Y.texture.mipmapsAutoUpdate;Y.texture.mipmapsAutoUpdate=!1;let R=!1;if(D.isWebGLRenderer===!0)R=D.state.buffers.depth.getReversed();else R=D.reversedDepthBuffer;if(D.setRenderTarget(Y,0,X),R&&D.autoClear===!1)D.clearDepth();if(D.render($,N),D.setRenderTarget(Y,1,X),R&&D.autoClear===!1)D.clearDepth();if(D.render($,K),D.setRenderTarget(Y,2,X),R&&D.autoClear===!1)D.clearDepth();if(D.render($,M),D.setRenderTarget(Y,3,X),R&&D.autoClear===!1)D.clearDepth();if(D.render($,J),D.setRenderTarget(Y,4,X),R&&D.autoClear===!1)D.clearDepth();if(D.render($,L),Y.texture.mipmapsAutoUpdate=O,D.setRenderTarget(Y,5,X),R&&D.autoClear===!1)D.clearDepth();D.render($,E),D.setRenderTarget(U,W,G),D.xr.enabled=C,Y.texture.needsPMREMUpdate=!0}}class zY extends d3{constructor(D=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=D,this.perCameraFrustumCulled=!1}}var SY="\\[\\]\\.:\\/",y1=new RegExp("["+SY+"]","g"),wY="[^"+SY+"]",b1="[^"+SY.replace("\\.","")+"]",h1=/((?:WC+[\/:])*)/.source.replace("WC",wY),x1=/(WCOD+)?/.source.replace("WCOD",b1),g1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",wY),m1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",wY),p1=new RegExp("^"+h1+x1+g1+m1+"$"),u1=["material","materials","bones","map"];class cN{constructor(D,$,Y){let X=Y||u7.parseTrackName($);this._targetGroup=D,this._bindings=D.subscribe_($,X)}getValue(D,$){this.bind();let Y=this._targetGroup.nCachedObjects_,X=this._bindings[Y];if(X!==void 0)X.getValue(D,$)}setValue(D,$){let Y=this._bindings;for(let X=this._targetGroup.nCachedObjects_,N=Y.length;X!==N;++X)Y[X].setValue(D,$)}bind(){let D=this._bindings;for(let $=this._targetGroup.nCachedObjects_,Y=D.length;$!==Y;++$)D[$].bind()}unbind(){let D=this._bindings;for(let $=this._targetGroup.nCachedObjects_,Y=D.length;$!==Y;++$)D[$].unbind()}}class u7{constructor(D,$,Y){this.path=$,this.parsedPath=Y||u7.parseTrackName($),this.node=u7.findNode(D,this.parsedPath.nodeName),this.rootNode=D,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(D,$,Y){if(!(D&&D.isAnimationObjectGroup))return new u7(D,$,Y);else return new u7.Composite(D,$,Y)}static sanitizeNodeName(D){return D.replace(/\s/g,"_").replace(y1,"")}static parseTrackName(D){let $=p1.exec(D);if($===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+D);let Y={nodeName:$[2],objectName:$[3],objectIndex:$[4],propertyName:$[5],propertyIndex:$[6]},X=Y.nodeName&&Y.nodeName.lastIndexOf(".");if(X!==void 0&&X!==-1){let N=Y.nodeName.substring(X+1);if(u1.indexOf(N)!==-1)Y.nodeName=Y.nodeName.substring(0,X),Y.objectName=N}if(Y.propertyName===null||Y.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+D);return Y}static findNode(D,$){if($===void 0||$===""||$==="."||$===-1||$===D.name||$===D.uuid)return D;if(D.skeleton){let Y=D.skeleton.getBoneByName($);if(Y!==void 0)return Y}if(D.children){let Y=function(N){for(let K=0;K<N.length;K++){let M=N[K];if(M.name===$||M.uuid===$)return M;let J=Y(M.children);if(J)return J}return null},X=Y(D.children);if(X)return X}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(D,$){D[$]=this.targetObject[this.propertyName]}_getValue_array(D,$){let Y=this.resolvedProperty;for(let X=0,N=Y.length;X!==N;++X)D[$++]=Y[X]}_getValue_arrayElement(D,$){D[$]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(D,$){this.resolvedProperty.toArray(D,$)}_setValue_direct(D,$){this.targetObject[this.propertyName]=D[$]}_setValue_direct_setNeedsUpdate(D,$){this.targetObject[this.propertyName]=D[$],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(D,$){this.targetObject[this.propertyName]=D[$],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(D,$){let Y=this.resolvedProperty;for(let X=0,N=Y.length;X!==N;++X)Y[X]=D[$++]}_setValue_array_setNeedsUpdate(D,$){let Y=this.resolvedProperty;for(let X=0,N=Y.length;X!==N;++X)Y[X]=D[$++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(D,$){let Y=this.resolvedProperty;for(let X=0,N=Y.length;X!==N;++X)Y[X]=D[$++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(D,$){this.resolvedProperty[this.propertyIndex]=D[$]}_setValue_arrayElement_setNeedsUpdate(D,$){this.resolvedProperty[this.propertyIndex]=D[$],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(D,$){this.resolvedProperty[this.propertyIndex]=D[$],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(D,$){this.resolvedProperty.fromArray(D,$)}_setValue_fromArray_setNeedsUpdate(D,$){this.resolvedProperty.fromArray(D,$),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(D,$){this.resolvedProperty.fromArray(D,$),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(D,$){this.bind(),this.getValue(D,$)}_setValue_unbound(D,$){this.bind(),this.setValue(D,$)}bind(){let D=this.node,$=this.parsedPath,Y=$.objectName,X=$.propertyName,N=$.propertyIndex;if(!D)D=u7.findNode(this.rootNode,$.nodeName),this.node=D;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!D){Q7("PropertyBinding: No target node found for track: "+this.path+".");return}if(Y){let L=$.objectIndex;switch(Y){case"materials":if(!D.material){U7("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!D.material.materials){U7("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}D=D.material.materials;break;case"bones":if(!D.skeleton){U7("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}D=D.skeleton.bones;for(let E=0;E<D.length;E++)if(D[E].name===L){L=E;break}break;case"map":if("map"in D){D=D.map;break}if(!D.material){U7("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!D.material.map){U7("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}D=D.material.map;break;default:if(D[Y]===void 0){U7("PropertyBinding: Can not bind to objectName of node undefined.",this);return}D=D[Y]}if(L!==void 0){if(D[L]===void 0){U7("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,D);return}D=D[L]}}let K=D[X];if(K===void 0){let L=$.nodeName;U7("PropertyBinding: Trying to update property for track: "+L+"."+X+" but it wasn't found.",D);return}let M=this.Versioning.None;if(this.targetObject=D,D.isMaterial===!0)M=this.Versioning.NeedsUpdate;else if(D.isObject3D===!0)M=this.Versioning.MatrixWorldNeedsUpdate;let J=this.BindingType.Direct;if(N!==void 0){if(X==="morphTargetInfluences"){if(!D.geometry){U7("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!D.geometry.morphAttributes){U7("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(D.morphTargetDictionary[N]!==void 0)N=D.morphTargetDictionary[N]}J=this.BindingType.ArrayElement,this.resolvedProperty=K,this.propertyIndex=N}else if(K.fromArray!==void 0&&K.toArray!==void 0)J=this.BindingType.HasFromToArray,this.resolvedProperty=K;else if(Array.isArray(K))J=this.BindingType.EntireArray,this.resolvedProperty=K;else this.propertyName=X;this.getValue=this.GetterByBindingType[J],this.setValue=this.SetterByBindingTypeAndVersioning[J][M]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}u7.Composite=cN;u7.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};u7.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};u7.prototype.GetterByBindingType=[u7.prototype._getValue_direct,u7.prototype._getValue_array,u7.prototype._getValue_arrayElement,u7.prototype._getValue_toArray];u7.prototype.SetterByBindingTypeAndVersioning=[[u7.prototype._setValue_direct,u7.prototype._setValue_direct_setNeedsUpdate,u7.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[u7.prototype._setValue_array,u7.prototype._setValue_array_setNeedsUpdate,u7.prototype._setValue_array_setMatrixWorldNeedsUpdate],[u7.prototype._setValue_arrayElement,u7.prototype._setValue_arrayElement_setNeedsUpdate,u7.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[u7.prototype._setValue_fromArray,u7.prototype._setValue_fromArray_setNeedsUpdate,u7.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var TW=new Float32Array(1);class G4 extends ZY{constructor(D,$,Y=1){super(D,$);this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=Y}copy(D){return super.copy(D),this.meshPerAttribute=D.meshPerAttribute,this}clone(D){let $=super.clone(D);return $.meshPerAttribute=this.meshPerAttribute,$}toJSON(D){let $=super.toJSON(D);return $.isInstancedInterleavedBuffer=!0,$.meshPerAttribute=this.meshPerAttribute,$}}class nN{static{this.prototype.isMatrix2=!0}constructor(D,$,Y,X){if(this.elements=[1,0,0,1],D!==void 0)this.set(D,$,Y,X)}identity(){return this.set(1,0,0,1),this}fromArray(D,$=0){for(let Y=0;Y<4;Y++)this.elements[Y]=D[Y+$];return this}set(D,$,Y,X){let N=this.elements;return N[0]=D,N[2]=$,N[1]=Y,N[3]=X,this}}function jY(D,$,Y,X){let N=l1(X);switch(Y){case 1021:return D*$;case 1028:return D*$/N.components*N.byteLength;case 1029:return D*$/N.components*N.byteLength;case 1030:return D*$*2/N.components*N.byteLength;case 1031:return D*$*2/N.components*N.byteLength;case 1022:return D*$*3/N.components*N.byteLength;case 1023:return D*$*4/N.components*N.byteLength;case 1033:return D*$*4/N.components*N.byteLength;case 33776:case 33777:return Math.floor((D+3)/4)*Math.floor(($+3)/4)*8;case 33778:case 33779:return Math.floor((D+3)/4)*Math.floor(($+3)/4)*16;case 35841:case 35843:return Math.max(D,16)*Math.max($,8)/4;case 35840:case 35842:return Math.max(D,8)*Math.max($,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((D+3)/4)*Math.floor(($+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((D+3)/4)*Math.floor(($+3)/4)*16;case 37808:return Math.floor((D+3)/4)*Math.floor(($+3)/4)*16;case 37809:return Math.floor((D+4)/5)*Math.floor(($+3)/4)*16;case 37810:return Math.floor((D+4)/5)*Math.floor(($+4)/5)*16;case 37811:return Math.floor((D+5)/6)*Math.floor(($+4)/5)*16;case 37812:return Math.floor((D+5)/6)*Math.floor(($+5)/6)*16;case 37813:return Math.floor((D+7)/8)*Math.floor(($+4)/5)*16;case 37814:return Math.floor((D+7)/8)*Math.floor(($+5)/6)*16;case 37815:return Math.floor((D+7)/8)*Math.floor(($+7)/8)*16;case 37816:return Math.floor((D+9)/10)*Math.floor(($+4)/5)*16;case 37817:return Math.floor((D+9)/10)*Math.floor(($+5)/6)*16;case 37818:return Math.floor((D+9)/10)*Math.floor(($+7)/8)*16;case 37819:return Math.floor((D+9)/10)*Math.floor(($+9)/10)*16;case 37820:return Math.floor((D+11)/12)*Math.floor(($+9)/10)*16;case 37821:return Math.floor((D+11)/12)*Math.floor(($+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(D/4)*Math.ceil($/4)*16;case 36283:case 36284:return Math.ceil(D/4)*Math.ceil($/4)*8;case 36285:case 36286:return Math.ceil(D/4)*Math.ceil($/4)*16}throw Error(`Unable to determine texture byte length for ${Y} format.`)}function l1(D){switch(D){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${D}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));if(typeof window<"u")if(window.__THREE__)Q7("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="187";function H8(){let D=null,$=!1,Y=null,X=null;function N(K,M){X=D.requestAnimationFrame(N),Y(K,M)}return{start:function(){if($===!0)return;if(Y===null)return;if(D===null)return;X=D.requestAnimationFrame(N),$=!0},stop:function(){if(D!==null)D.cancelAnimationFrame(X);$=!1},setAnimationLoop:function(K){Y=K},setContext:function(K){D=K}}}function d1(D){let $=new WeakMap;function Y(J,L){let{array:E,usage:U}=J,W=E.byteLength,G=D.createBuffer();D.bindBuffer(L,G),D.bufferData(L,E,U),J.onUploadCallback();let C;if(E instanceof Float32Array)C=D.FLOAT;else if(typeof Float16Array<"u"&&E instanceof Float16Array)C=D.HALF_FLOAT;else if(E instanceof Uint16Array)if(J.isFloat16BufferAttribute)C=D.HALF_FLOAT;else C=D.UNSIGNED_SHORT;else if(E instanceof Int16Array)C=D.SHORT;else if(E instanceof Uint32Array)C=D.UNSIGNED_INT;else if(E instanceof Int32Array)C=D.INT;else if(E instanceof Int8Array)C=D.BYTE;else if(E instanceof Uint8Array)C=D.UNSIGNED_BYTE;else if(E instanceof Uint8ClampedArray)C=D.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+E);return{buffer:G,type:C,bytesPerElement:E.BYTES_PER_ELEMENT,version:J.version,size:W}}function X(J,L,E){let{array:U,updateRanges:W}=L;if(D.bindBuffer(E,J),W.length===0)D.bufferSubData(E,0,U);else{W.sort((C,O)=>C.start-O.start);let G=0;for(let C=1;C<W.length;C++){let O=W[G],R=W[C];if(R.start<=O.start+O.count+1)O.count=Math.max(O.count,R.start+R.count-O.start);else++G,W[G]=R}W.length=G+1;for(let C=0,O=W.length;C<O;C++){let R=W[C];D.bufferSubData(E,R.start*U.BYTES_PER_ELEMENT,U,R.start,R.count)}L.clearUpdateRanges()}L.onUploadCallback()}function N(J){if(J.isInterleavedBufferAttribute)J=J.data;return $.get(J)}function K(J){if(J.isInterleavedBufferAttribute)J=J.data;let L=$.get(J);if(L)D.deleteBuffer(L.buffer),$.delete(J)}function M(J,L){if(J.isInterleavedBufferAttribute)J=J.data;if(J.isGLBufferAttribute){let U=$.get(J);if(!U||U.version<J.version)$.set(J,{buffer:J.buffer,type:J.type,bytesPerElement:J.elementSize,version:J.version});return}let E=$.get(J);if(E===void 0)$.set(J,Y(J,L));else if(E.version<J.version){if(E.size!==J.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");X(E.buffer,J,L),E.version=J.version}}return{get:N,remove:K,update:M}}var c1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,n1=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,i1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,s1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,o1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,a1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,r1=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,t1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,e1=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,DM=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$M=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,YM=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,XM=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,NM=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,KM=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,MM=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,JM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,LM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,EM=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,GM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,WM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,QM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ZM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,HM=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,BM=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,UM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,CM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,FM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,OM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qM="gl_FragColor = linearToOutputTexel( gl_FragColor );",RM=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,PM=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,_M=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,AM=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,VM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,IM=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,kM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,TM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,zM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,SM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wM=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,jM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,vM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,fM=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,yM=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,bM=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,hM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xM=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,gM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,mM=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,pM=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,uM=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lM=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,dM=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,cM=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,nM=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,iM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,sM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,oM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,aM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,rM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,tM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,eM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,D9=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$9=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Y9=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,X9=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,N9=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,K9=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,M9=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,J9=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,L9=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,E9=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,G9=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,W9=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Q9=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Z9=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,H9=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,B9=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,U9=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,C9=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,F9=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,O9=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,q9=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,R9=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,P9=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_9=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,A9=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,V9=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,I9=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,k9=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,T9=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,z9=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,S9=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,w9=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,j9=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,v9=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,f9=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,y9=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,b9=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,h9=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,x9=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,g9=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,m9=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,p9=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,u9=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,l9=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,d9=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,c9=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,n9=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,i9=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,s9=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,o9=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,a9=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,r9=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,t9=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,e9=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,DJ=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$J=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,YJ=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,XJ=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,NJ=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,KJ=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,MJ=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,JJ=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,LJ=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,EJ=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,GJ=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,WJ=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,QJ=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ZJ=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,HJ=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,BJ=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,UJ=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,CJ=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,FJ=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,OJ=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,qJ=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,RJ=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,PJ=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,_J=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,k7={alphahash_fragment:c1,alphahash_pars_fragment:n1,alphamap_fragment:i1,alphamap_pars_fragment:s1,alphatest_fragment:o1,alphatest_pars_fragment:a1,aomap_fragment:r1,aomap_pars_fragment:t1,batching_pars_vertex:e1,batching_vertex:DM,begin_vertex:$M,beginnormal_vertex:YM,bsdfs:XM,iridescence_fragment:NM,bumpmap_pars_fragment:KM,clipping_planes_fragment:MM,clipping_planes_pars_fragment:JM,clipping_planes_pars_vertex:LM,clipping_planes_vertex:EM,color_fragment:GM,color_pars_fragment:WM,color_pars_vertex:QM,color_vertex:ZM,common:HM,defaultnormal_vertex:BM,displacementmap_pars_vertex:UM,displacementmap_vertex:CM,emissivemap_fragment:FM,emissivemap_pars_fragment:OM,colorspace_fragment:qM,colorspace_pars_fragment:RM,envmap_fragment:PM,envmap_common_pars_fragment:_M,envmap_pars_fragment:AM,envmap_pars_vertex:VM,envmap_physical_pars_fragment:bM,envmap_vertex:IM,fog_vertex:kM,fog_pars_vertex:TM,fog_fragment:zM,fog_pars_fragment:SM,gradientmap_pars_fragment:wM,lightmap_pars_fragment:jM,lights_lambert_fragment:vM,lights_lambert_pars_fragment:fM,lights_pars_begin:yM,lights_toon_fragment:hM,lights_toon_pars_fragment:xM,lights_phong_fragment:gM,lights_phong_pars_fragment:mM,lights_physical_fragment:pM,lights_physical_pars_fragment:uM,lights_fragment_begin:lM,lights_fragment_maps:dM,lights_fragment_end:cM,lightprobes_pars_fragment:nM,logdepthbuf_fragment:iM,logdepthbuf_pars_fragment:sM,logdepthbuf_pars_vertex:oM,logdepthbuf_vertex:aM,map_fragment:rM,map_pars_fragment:tM,map_particle_fragment:eM,map_particle_pars_fragment:D9,metalnessmap_fragment:$9,metalnessmap_pars_fragment:Y9,morphinstance_vertex:X9,morphcolor_vertex:N9,morphnormal_vertex:K9,morphtarget_pars_vertex:M9,morphtarget_vertex:J9,normal_fragment_begin:L9,normal_fragment_maps:E9,normal_pars_fragment:G9,normal_pars_vertex:W9,normal_vertex:Q9,normalmap_pars_fragment:Z9,clearcoat_normal_fragment_begin:H9,clearcoat_normal_fragment_maps:B9,clearcoat_pars_fragment:U9,iridescence_pars_fragment:C9,opaque_fragment:F9,packing:O9,premultiplied_alpha_fragment:q9,project_vertex:R9,dithering_fragment:P9,dithering_pars_fragment:_9,roughnessmap_fragment:A9,roughnessmap_pars_fragment:V9,shadowmap_pars_fragment:I9,shadowmap_pars_vertex:k9,shadowmap_vertex:T9,shadowmask_pars_fragment:z9,skinbase_vertex:S9,skinning_pars_vertex:w9,skinning_vertex:j9,skinnormal_vertex:v9,specularmap_fragment:f9,specularmap_pars_fragment:y9,tonemapping_fragment:b9,tonemapping_pars_fragment:h9,transmission_fragment:x9,transmission_pars_fragment:g9,uv_pars_fragment:m9,uv_pars_vertex:p9,uv_vertex:u9,worldpos_vertex:l9,background_vert:d9,background_frag:c9,backgroundCube_vert:n9,backgroundCube_frag:i9,cube_vert:s9,cube_frag:o9,depth_vert:a9,depth_frag:r9,distance_vert:t9,distance_frag:e9,equirect_vert:DJ,equirect_frag:$J,linedashed_vert:YJ,linedashed_frag:XJ,meshbasic_vert:NJ,meshbasic_frag:KJ,meshlambert_vert:MJ,meshlambert_frag:JJ,meshmatcap_vert:LJ,meshmatcap_frag:EJ,meshnormal_vert:GJ,meshnormal_frag:WJ,meshphong_vert:QJ,meshphong_frag:ZJ,meshphysical_vert:HJ,meshphysical_frag:BJ,meshtoon_vert:UJ,meshtoon_frag:CJ,points_vert:FJ,points_frag:OJ,shadow_vert:qJ,shadow_frag:RJ,sprite_vert:PJ,sprite_frag:_J},e6={common:{diffuse:{value:new E7(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new O7},alphaMap:{value:null},alphaMapTransform:{value:new O7},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new O7}},envmap:{envMap:{value:null},envMapRotation:{value:new O7},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new O7}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new O7}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new O7},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new O7},normalScale:{value:new C7(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new O7},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new O7}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new O7}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new O7}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new E7(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new E7(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new O7},alphaTest:{value:0},uvTransform:{value:new O7}},sprite:{diffuse:{value:new E7(16777215)},opacity:{value:1},center:{value:new C7(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new O7},alphaMap:{value:null},alphaMapTransform:{value:new O7},alphaTest:{value:0}}},O5={basic:{uniforms:v3([e6.common,e6.specularmap,e6.envmap,e6.aomap,e6.lightmap,e6.fog]),vertexShader:k7.meshbasic_vert,fragmentShader:k7.meshbasic_frag},lambert:{uniforms:v3([e6.common,e6.specularmap,e6.envmap,e6.aomap,e6.lightmap,e6.emissivemap,e6.bumpmap,e6.normalmap,e6.displacementmap,e6.fog,e6.lights,{emissive:{value:new E7(0)},envMapIntensity:{value:1}}]),vertexShader:k7.meshlambert_vert,fragmentShader:k7.meshlambert_frag},phong:{uniforms:v3([e6.common,e6.specularmap,e6.envmap,e6.aomap,e6.lightmap,e6.emissivemap,e6.bumpmap,e6.normalmap,e6.displacementmap,e6.fog,e6.lights,{emissive:{value:new E7(0)},specular:{value:new E7(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:k7.meshphong_vert,fragmentShader:k7.meshphong_frag},standard:{uniforms:v3([e6.common,e6.envmap,e6.aomap,e6.lightmap,e6.emissivemap,e6.bumpmap,e6.normalmap,e6.displacementmap,e6.roughnessmap,e6.metalnessmap,e6.fog,e6.lights,{emissive:{value:new E7(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:k7.meshphysical_vert,fragmentShader:k7.meshphysical_frag},toon:{uniforms:v3([e6.common,e6.aomap,e6.lightmap,e6.emissivemap,e6.bumpmap,e6.normalmap,e6.displacementmap,e6.gradientmap,e6.fog,e6.lights,{emissive:{value:new E7(0)}}]),vertexShader:k7.meshtoon_vert,fragmentShader:k7.meshtoon_frag},matcap:{uniforms:v3([e6.common,e6.bumpmap,e6.normalmap,e6.displacementmap,e6.fog,{matcap:{value:null}}]),vertexShader:k7.meshmatcap_vert,fragmentShader:k7.meshmatcap_frag},points:{uniforms:v3([e6.points,e6.fog]),vertexShader:k7.points_vert,fragmentShader:k7.points_frag},dashed:{uniforms:v3([e6.common,e6.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:k7.linedashed_vert,fragmentShader:k7.linedashed_frag},depth:{uniforms:v3([e6.common,e6.displacementmap]),vertexShader:k7.depth_vert,fragmentShader:k7.depth_frag},normal:{uniforms:v3([e6.common,e6.bumpmap,e6.normalmap,e6.displacementmap,{opacity:{value:1}}]),vertexShader:k7.meshnormal_vert,fragmentShader:k7.meshnormal_frag},sprite:{uniforms:v3([e6.sprite,e6.fog]),vertexShader:k7.sprite_vert,fragmentShader:k7.sprite_frag},background:{uniforms:{uvTransform:{value:new O7},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:k7.background_vert,fragmentShader:k7.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new O7}},vertexShader:k7.backgroundCube_vert,fragmentShader:k7.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:k7.cube_vert,fragmentShader:k7.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:k7.equirect_vert,fragmentShader:k7.equirect_frag},distance:{uniforms:v3([e6.common,e6.displacementmap,{referencePosition:{value:new c},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:k7.distance_vert,fragmentShader:k7.distance_frag},shadow:{uniforms:v3([e6.lights,e6.fog,{color:{value:new E7(0)},opacity:{value:1}}]),vertexShader:k7.shadow_vert,fragmentShader:k7.shadow_frag}};O5.physical={uniforms:v3([O5.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new O7},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new O7},clearcoatNormalScale:{value:new C7(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new O7},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new O7},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new O7},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new O7},sheen:{value:0},sheenColor:{value:new E7(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new O7},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new O7},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new O7},transmissionSamplerSize:{value:new C7},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new O7},attenuationDistance:{value:0},attenuationColor:{value:new E7(0)},specularColor:{value:new E7(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new O7},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new O7},anisotropyVector:{value:new C7},anisotropyMap:{value:null},anisotropyMapTransform:{value:new O7}}]),vertexShader:k7.meshphysical_vert,fragmentShader:k7.meshphysical_frag};var W4={r:0,b:0,g:0},AJ=new Z7,B8=new O7;B8.set(-1,0,0,0,1,0,0,0,1);function VJ(D,$,Y,X,N,K){let M=new E7(0),J=N===!0?0:1,L,E,U=null,W=0,G=null;function C(q){let F=q.isScene===!0?q.background:null;if(F&&F.isTexture){let B=q.backgroundBlurriness>0;F=$.get(F,B)}return F}function O(q){let F=!1,B=C(q);if(B===null)Q(M,J);else if(B&&B.isColor)Q(B,1),F=!0;let V=D.xr.getEnvironmentBlendMode();if(V==="additive")Y.buffers.color.setClear(0,0,0,1,K);else if(V==="alpha-blend")Y.buffers.color.setClear(0,0,0,0,K);if(D.autoClear||F)Y.buffers.depth.setTest(!0),Y.buffers.depth.setMask(!0),Y.buffers.color.setMask(!0),D.clear(D.autoClearColor,D.autoClearDepth,D.autoClearStencil)}function R(q,F){let B=C(F);if(B&&B.isCubeTexture){if(E===void 0)E=new g7(new G0(1,1,1),new D3({name:"BackgroundCubeMaterial",uniforms:_2(O5.backgroundCube.uniforms),vertexShader:O5.backgroundCube.vertexShader,fragmentShader:O5.backgroundCube.fragmentShader,side:w3,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),E.geometry.deleteAttribute("normal"),E.geometry.deleteAttribute("uv"),E.onBeforeRender=function(V,A,H){this.matrixWorld.copyPosition(H.matrixWorld)},Object.defineProperty(E.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),X.update(E);if(E.material.uniforms.envMap.value=B,E.material.uniforms.backgroundBlurriness.value=F.backgroundBlurriness,E.material.uniforms.backgroundIntensity.value=F.backgroundIntensity,E.material.uniforms.backgroundRotation.value.setFromMatrix4(AJ.makeRotationFromEuler(F.backgroundRotation)).transpose(),B.isRenderTargetTexture===!1)E.material.uniforms.backgroundRotation.value.premultiply(B8);if(E.material.toneMapped=y7.getTransfer(B.colorSpace)!==s7,U!==B||W!==B.version||G!==D.toneMapping)E.material.needsUpdate=!0,U=B,W=B.version,G=D.toneMapping;E.layers.enableAll(),q.unshift(E,E.geometry,E.material,0,0,null)}else if(B&&B.isTexture){if(L===void 0)L=new g7(new P2(2,2),new D3({name:"BackgroundMaterial",uniforms:_2(O5.background.uniforms),vertexShader:O5.background.vertexShader,fragmentShader:O5.background.fragmentShader,side:K0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),L.geometry.deleteAttribute("normal"),Object.defineProperty(L.material,"map",{get:function(){return this.uniforms.t2D.value}}),X.update(L);if(L.material.uniforms.t2D.value=B,L.material.uniforms.backgroundIntensity.value=F.backgroundIntensity,L.material.toneMapped=y7.getTransfer(B.colorSpace)!==s7,B.matrixAutoUpdate===!0)B.updateMatrix();if(L.material.uniforms.uvTransform.value.copy(B.matrix),U!==B||W!==B.version||G!==D.toneMapping)L.material.needsUpdate=!0,U=B,W=B.version,G=D.toneMapping;L.layers.enableAll(),q.unshift(L,L.geometry,L.material,0,0,null)}}function Q(q,F){q.getRGB(W4,HY(D)),Y.buffers.color.setClear(W4.r,W4.g,W4.b,F,K)}function Z(){if(E!==void 0)E.geometry.dispose(),E.material.dispose(),E=void 0;if(L!==void 0)L.geometry.dispose(),L.material.dispose(),L=void 0}return{getClearColor:function(){return M},setClearColor:function(q,F=1){M.set(q),J=F,Q(M,J)},getClearAlpha:function(){return J},setClearAlpha:function(q){J=q,Q(M,J)},render:O,addToRenderList:R,dispose:Z}}function IJ(D,$){let Y=D.getParameter(D.MAX_VERTEX_ATTRIBS),X={},N=G(null),K=N,M=!1;function J(I,T,_,k,z){let f=!1,p=W(I,k,_,T);if(K!==p)K=p,E(K.object);if(f=C(I,k,_,z),f)O(I,k,_,z);if(z!==null)$.update(z,D.ELEMENT_ARRAY_BUFFER);if(f||M){if(M=!1,B(I,T,_,k),z!==null)D.bindBuffer(D.ELEMENT_ARRAY_BUFFER,$.get(z).buffer)}}function L(){return D.createVertexArray()}function E(I){return D.bindVertexArray(I)}function U(I){return D.deleteVertexArray(I)}function W(I,T,_,k){let z=k.wireframe===!0,f=X[T.id];if(f===void 0)f={},X[T.id]=f;let p=I.isInstancedMesh===!0?I.id:0,a=f[p];if(a===void 0)a={},f[p]=a;let g=a[_.id];if(g===void 0)g={},a[_.id]=g;let i=g[z];if(i===void 0)i=G(L()),g[z]=i;return i}function G(I){let T=[],_=[],k=[];for(let z=0;z<Y;z++)T[z]=0,_[z]=0,k[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:_,attributeDivisors:k,object:I,attributes:{},index:null}}function C(I,T,_,k){let z=K.attributes,f=T.attributes,p=0,a=_.getAttributes();for(let g in a)if(a[g].location>=0){let d=z[g],u=f[g];if(u===void 0){if(g==="instanceMatrix"&&I.instanceMatrix)u=I.instanceMatrix;if(g==="instanceColor"&&I.instanceColor)u=I.instanceColor}if(d===void 0)return!0;if(d.attribute!==u)return!0;if(u&&d.data!==u.data)return!0;p++}if(K.attributesNum!==p)return!0;if(K.index!==k)return!0;return!1}function O(I,T,_,k){let z={},f=T.attributes,p=0,a=_.getAttributes();for(let g in a)if(a[g].location>=0){let d=f[g];if(d===void 0){if(g==="instanceMatrix"&&I.instanceMatrix)d=I.instanceMatrix;if(g==="instanceColor"&&I.instanceColor)d=I.instanceColor}let u={};if(u.attribute=d,d&&d.data)u.data=d.data;z[g]=u,p++}K.attributes=z,K.attributesNum=p,K.index=k}function R(){let I=K.newAttributes;for(let T=0,_=I.length;T<_;T++)I[T]=0}function Q(I){Z(I,0)}function Z(I,T){let{newAttributes:_,enabledAttributes:k,attributeDivisors:z}=K;if(_[I]=1,k[I]===0)D.enableVertexAttribArray(I),k[I]=1;if(z[I]!==T)D.vertexAttribDivisor(I,T),z[I]=T}function q(){let{newAttributes:I,enabledAttributes:T}=K;for(let _=0,k=T.length;_<k;_++)if(T[_]!==I[_])D.disableVertexAttribArray(_),T[_]=0}function F(I,T,_,k,z,f,p){if(p===!0)D.vertexAttribIPointer(I,T,_,z,f);else D.vertexAttribPointer(I,T,_,k,z,f)}function B(I,T,_,k){R();let z=k.attributes,f=_.getAttributes(),p=T.defaultAttributeValues;for(let a in f){let g=f[a];if(g.location>=0){let i=z[a];if(i===void 0){if(a==="instanceMatrix"&&I.instanceMatrix)i=I.instanceMatrix;if(a==="instanceColor"&&I.instanceColor)i=I.instanceColor}if(i!==void 0){let{normalized:d,itemSize:u}=i,b=$.get(i);if(b===void 0)continue;let{buffer:n,type:x,bytesPerElement:G6}=b,A6=x===D.INT||x===D.UNSIGNED_INT||i.gpuType===q$;if(i.isInterleavedBufferAttribute){let O6=i.data,b6=O6.isInterleavedBuffer===!0?O6.stride:O6.itemSize,_6=i.offset;if(O6.isInstancedInterleavedBuffer||O6.isInstancedBufferAttribute){for(let c6=0;c6<g.locationSize;c6++)Z(g.location+c6,O6.meshPerAttribute);if(I.isInstancedMesh!==!0&&k._maxInstanceCount===void 0)k._maxInstanceCount=O6.meshPerAttribute*O6.count}else for(let c6=0;c6<g.locationSize;c6++)Q(g.location+c6);D.bindBuffer(D.ARRAY_BUFFER,n);for(let c6=0;c6<g.locationSize;c6++)F(g.location+c6,u/g.locationSize,x,d,b6*G6,(_6+u/g.locationSize*c6)*G6,A6)}else{if(i.isInstancedBufferAttribute){for(let O6=0;O6<g.locationSize;O6++)Z(g.location+O6,i.meshPerAttribute);if(I.isInstancedMesh!==!0&&k._maxInstanceCount===void 0)k._maxInstanceCount=i.meshPerAttribute*i.count}else for(let O6=0;O6<g.locationSize;O6++)Q(g.location+O6);D.bindBuffer(D.ARRAY_BUFFER,n);for(let O6=0;O6<g.locationSize;O6++)F(g.location+O6,u/g.locationSize,x,d,u*G6,u/g.locationSize*O6*G6,A6)}}else if(p!==void 0){let d=p[a];if(d!==void 0)switch(d.length){case 2:D.vertexAttrib2fv(g.location,d);break;case 3:D.vertexAttrib3fv(g.location,d);break;case 4:D.vertexAttrib4fv(g.location,d);break;default:D.vertexAttrib1fv(g.location,d)}}}}q()}function V(){w();for(let I in X){let T=X[I];for(let _ in T){let k=T[_];for(let z in k){let f=k[z];for(let p in f)U(f[p].object),delete f[p];delete k[z]}}delete X[I]}}function A(I){if(X[I.id]===void 0)return;let T=X[I.id];for(let _ in T){let k=T[_];for(let z in k){let f=k[z];for(let p in f)U(f[p].object),delete f[p];delete k[z]}}delete X[I.id]}function H(I){for(let T in X){let _=X[T];for(let k in _){let z=_[k];if(z[I.id]===void 0)continue;let f=z[I.id];for(let p in f)U(f[p].object),delete f[p];delete z[I.id]}}}function P(I){for(let T in X){let _=X[T],k=I.isInstancedMesh===!0?I.id:0,z=_[k];if(z===void 0)continue;for(let f in z){let p=z[f];for(let a in p)U(p[a].object),delete p[a];delete z[f]}if(delete _[k],Object.keys(_).length===0)delete X[T]}}function w(){if(j(),M=!0,K===N)return;K=N,E(K.object)}function j(){N.geometry=null,N.program=null,N.wireframe=!1}return{setup:J,reset:w,resetDefaultState:j,dispose:V,releaseStatesOfGeometry:A,releaseStatesOfObject:P,releaseStatesOfProgram:H,initAttributes:R,enableAttribute:Q,disableUnusedAttributes:q}}function kJ(D,$,Y){let X;function N(L){X=L}function K(L,E){D.drawArrays(X,L,E),Y.update(E,X,1)}function M(L,E,U){if(U===0)return;D.drawArraysInstanced(X,L,E,U),Y.update(E,X,U)}function J(L,E,U){if(U===0)return;$.get("WEBGL_multi_draw").multiDrawArraysWEBGL(X,L,0,E,0,U);let G=0;for(let C=0;C<U;C++)G+=E[C];Y.update(G,X,1)}this.setMode=N,this.render=K,this.renderInstances=M,this.renderMultiDraw=J}function TJ(D,$,Y,X){let N;function K(){if(N!==void 0)return N;if($.has("EXT_texture_filter_anisotropic")===!0){let H=$.get("EXT_texture_filter_anisotropic");N=D.getParameter(H.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else N=0;return N}function M(H){if(H!==J3&&X.convert(H)!==D.getParameter(D.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function J(H){let P=H===_3&&($.has("EXT_color_buffer_half_float")||$.has("EXT_color_buffer_float"));if(H!==$3&&H!==Z5&&!P&&X.convert(H)!==D.getParameter(D.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function L(H){if(H==="highp"){if(D.getShaderPrecisionFormat(D.VERTEX_SHADER,D.HIGH_FLOAT).precision>0&&D.getShaderPrecisionFormat(D.FRAGMENT_SHADER,D.HIGH_FLOAT).precision>0)return"highp";H="mediump"}if(H==="mediump"){if(D.getShaderPrecisionFormat(D.VERTEX_SHADER,D.MEDIUM_FLOAT).precision>0&&D.getShaderPrecisionFormat(D.FRAGMENT_SHADER,D.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let E=Y.precision!==void 0?Y.precision:"highp",U=L(E);if(U!==E)Q7("WebGLRenderer:",E,"not supported, using",U,"instead."),E=U;let W=Y.reversedDepthBuffer===!0&&$.has("EXT_clip_control"),G=Y.logarithmicDepthBuffer===!0&&W===!1;if(Y.reversedDepthBuffer===!0&&W===!1)Q7("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(Y.logarithmicDepthBuffer===!0&&W===!0)Q7("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let C=D.getParameter(D.MAX_TEXTURE_IMAGE_UNITS),O=D.getParameter(D.MAX_VERTEX_TEXTURE_IMAGE_UNITS),R=D.getParameter(D.MAX_TEXTURE_SIZE),Q=D.getParameter(D.MAX_CUBE_MAP_TEXTURE_SIZE),Z=D.getParameter(D.MAX_VERTEX_ATTRIBS),q=D.getParameter(D.MAX_VERTEX_UNIFORM_VECTORS),F=D.getParameter(D.MAX_VARYING_VECTORS),B=D.getParameter(D.MAX_FRAGMENT_UNIFORM_VECTORS),V=D.getParameter(D.MAX_SAMPLES),A=D.getParameter(D.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:K,getMaxPrecision:L,textureFormatReadable:M,textureTypeReadable:J,precision:E,logarithmicDepthBuffer:G,reversedDepthBuffer:W,maxTextures:C,maxVertexTextures:O,maxTextureSize:R,maxCubemapSize:Q,maxAttributes:Z,maxVertexUniforms:q,maxVaryings:F,maxFragmentUniforms:B,maxSamples:V,samples:A}}function zJ(D){let $=this,Y=null,X=0,N=!1,K=!1,M=new B5,J=new O7,L={value:null,needsUpdate:!1};this.uniform=L,this.numPlanes=0,this.numIntersection=0,this.init=function(W,G){let C=W.length!==0||G||X!==0||N;return N=G,X=W.length,C},this.beginShadows=function(){K=!0,U(null)},this.endShadows=function(){K=!1},this.setGlobalState=function(W,G){Y=U(W,G,0)},this.setState=function(W,G,C){let{clippingPlanes:O,clipIntersection:R,clipShadows:Q}=W,Z=D.get(W);if(!N||O===null||O.length===0||K&&!Q)if(K)U(null);else E();else{let q=K?0:X,F=q*4,B=Z.clippingState||null;L.value=B,B=U(O,G,F,C);for(let V=0;V!==F;++V)B[V]=Y[V];Z.clippingState=B,this.numIntersection=R?this.numPlanes:0,this.numPlanes+=q}};function E(){if(L.value!==Y)L.value=Y,L.needsUpdate=X>0;$.numPlanes=X,$.numIntersection=0}function U(W,G,C,O){let R=W!==null?W.length:0,Q=null;if(R!==0){if(Q=L.value,O!==!0||Q===null){let Z=C+R*4,q=G.matrixWorldInverse;if(J.getNormalMatrix(q),Q===null||Q.length<Z)Q=new Float32Array(Z);for(let F=0,B=C;F!==R;++F,B+=4)M.copy(W[F]).applyMatrix4(q,J),M.normal.toArray(Q,B),Q[B+3]=M.constant}L.value=Q,L.needsUpdate=!0}return $.numPlanes=R,$.numIntersection=0,Q}}class H4 extends Y3{constructor(D=1,$={}){super(D,D,$);this.isWebGLCubeRenderTarget=!0;let Y={width:D,height:D,depth:1},X=[Y,Y,Y,Y,Y,Y];this.texture=new $4(X),this._setTextureOptions($),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(D,$){this.texture.type=$.type,this.texture.colorSpace=$.colorSpace,this.texture.generateMipmaps=$.generateMipmaps,this.texture.minFilter=$.minFilter,this.texture.magFilter=$.magFilter;let Y={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},X=new G0(5,5,5),N=new D3({name:"CubemapFromEquirect",uniforms:_2(Y.uniforms),vertexShader:Y.vertexShader,fragmentShader:Y.fragmentShader,side:w3,blending:W5});N.uniforms.tEquirect.value=$;let K=new g7(X,N),M=$.minFilter;if($.minFilter===j3)$.minFilter=r7;return new o0(1,10,this).update(D,K),$.minFilter=M,K.geometry.dispose(),K.material.dispose(),this}clear(D,$=!0,Y=!0,X=!0){let N=D.getRenderTarget();for(let K=0;K<6;K++)D.setRenderTarget(this,K),D.clear($,Y,X);D.setRenderTarget(N)}}var iN=256,SJ=3,wJ=20,U8=256,C8=16,jJ=3,vJ=new c,fJ=new E7;class Z4{constructor(D){this._renderer=D,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new o0(1,10,null),this._boxMesh=new g7(new G0(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(D,$=0,Y=0.1,X=100,N={}){let{size:K=256,position:M=vJ}=N,J=this._renderer;this._setSize(K);let L=this._allocateTarget(),E=this._getSourceTarget(!0);if($>0)E.texture.mipmapsAutoUpdate=!1;let{autoClear:U,autoClearColor:W,autoClearDepth:G,autoClearStencil:C}=J,O=D.background;if(J.autoClear=!0,J.autoClearColor=!0,J.autoClearDepth=!0,J.autoClearStencil=!0,O===null)D.background=J.getClearColor(fJ);let R=new o0(Y,X,E);if(R.position.copy(M),R.update(J,D),J.autoClear=U,J.autoClearColor=W,J.autoClearDepth=G,J.autoClearStencil=C,D.background=O,$>0)E.texture.mipmapsAutoUpdate=!0,this._blur(L,$);return this._applyPMREM(L),L}fromEquirectangular(D,$=null){return this._fromTexture(D,$)}fromCubemap(D,$=null){return this._fromTexture(D,$)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=aN(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=oN(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._boxMesh.geometry.dispose()}static lodToRoughness(D,$){return $>0?1-Math.sqrt(1-D/$):0}_setSize(D){this._cubeSize=Math.max(iN,hN(D))}_fromTexture(D,$){if(D.mapping===x0||D.mapping===M0)this._setSize(D.image.length===0?iN:D.image[0].width||D.image[0].image.width);else this._setSize(D.image.width/4);let Y=$||this._allocateTarget();return this._textureToCubemap(D),this._applyPMREM(Y),Y}_allocateTarget(){let D=this._cubeSize,$=sN(D,!1,!1),Y=Math.log2(D)-SJ;for(let X=0;X<=Y;X++)$.texture.mipmaps.push({width:D>>X,height:D>>X});return $.texture.name="PMREM",$.texture.isPMREMTexture=!0,$}_getSourceTarget(D=!1){let $=this._cubeSize,Y=this._sourceTarget;if(Y===null||Y.width!==$||D&&Y.depthBuffer===!1){if(Y!==null)Y.dispose();this._sourceTarget=sN($,!0,D)}return this._sourceTarget}_compileMaterial(D){this._boxMesh.material=D,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(D,$,Y){let X=this._boxMesh,N=this._cubeCamera;X.material=Y,N.renderTarget=D,N.activeMipmapLevel=$;let K=D.width>>$;D.viewport.set(0,0,K,K),N.update(this._renderer,X),D.viewport.set(0,0,D.width,D.height)}_textureToCubemap(D){let $;if(D.mapping===x0||D.mapping===M0){if(this._cubemapMaterial===null)this._cubemapMaterial=aN();$=this._cubemapMaterial,$.uniforms.flipEnvMap.value=D.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=oN();$=this._equirectMaterial}$.uniforms.envMap.value=D,this._renderCube(this._getSourceTarget(),0,$)}_applyPMREM(D){if(this._ggxMaterial===null)this._ggxMaterial=yJ(),this._integrationMaterial=bJ();let $=this._cubeSize,Y=D.texture.mipmaps.length-1,X=this._ggxMaterial.uniforms;X.envMap.value=this._sourceTarget.texture;let N=this._integrationMaterial.uniforms;N.envMap.value=this._sourceTarget.texture,N.sourceLod.value=Math.log2($/C8);for(let K=0;K<=Y;K++){let M=Z4.lodToRoughness(K,Y);if(K>Y-jJ)N.roughness.value=M,this._renderCube(D,K,this._integrationMaterial);else{let J=M>0?Math.log2($)+0.5*Math.log2(6/(U8*Math.pow(M,4)))+0.5:0;X.roughness.value=M,X.lodBias.value=J,this._renderCube(D,K,this._ggxMaterial)}}}_blur(D,$){if(this._blurMaterial===null)this._blurMaterial=hJ();let Y=this._blurMaterial,X=Y.uniforms,N=this._sourceTarget;X.sigma.value=Math.min($,Math.PI)/Math.SQRT2,X.envMap.value=N.texture,this._renderCube(D,0,Y),X.envMap.value=D.texture,this._renderCube(N,0,Y)}}function sN(D,$,Y){return new H4(D,{minFilter:j3,generateMipmaps:$,type:_3,colorSpace:XY,depthBuffer:Y})}function e0(D,$,Y){return new D3({name:D,uniforms:$,vertexShader:k7.cube_vert,fragmentShader:Y,side:w3,blending:W5,depthTest:!1,depthWrite:!1})}function yJ(){return e0("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${U8}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function bJ(){return e0("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:C8}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function hJ(){return e0("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${wJ}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function oN(){return e0("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function aN(){return e0("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function xJ(D){let $=new WeakMap,Y=new WeakMap,X=null;function N(G,C=!1){if(G===null||G===void 0)return null;if(C)return M(G);return K(G)}function K(G){if(G&&G.isTexture){let C=G.mapping;if(C===xD||C===gD)if($.has(G)){let O=$.get(G).texture;return J(O,G.mapping)}else{let O=G.image;if(O&&O.height>0){let R=new H4(O.height);return R.fromEquirectangularTexture(D,G),$.set(G,R),G.addEventListener("dispose",E),J(R.texture,G.mapping)}else return null}}return G}function M(G){if(G&&G.isTexture&&G.isPMREMTexture!==!0){let C=G.mapping,O=C===xD||C===gD,R=C===x0||C===M0;if(O||R){let Q=Y.get(G),Z=Q!==void 0?Q.texture.pmremVersion:0;if(G.isRenderTargetTexture&&G.pmremVersion!==Z){if(X===null)X=new Z4(D);return Q=O?X.fromEquirectangular(G,Q):X.fromCubemap(G,Q),Q.texture.pmremVersion=G.pmremVersion,Y.set(G,Q),Q.texture}else if(Q!==void 0)return Q.texture;else{let q=G.image;if(O&&q&&q.height>0||R&&q&&L(q)){if(X===null)X=new Z4(D);return Q=O?X.fromEquirectangular(G):X.fromCubemap(G),Q.texture.pmremVersion=G.pmremVersion,Y.set(G,Q),G.addEventListener("dispose",U),Q.texture}else return null}}}return G}function J(G,C){if(C===xD)G.mapping=x0;else if(C===gD)G.mapping=M0;return G}function L(G){let C=0,O=6;for(let R=0;R<O;R++)if(G[R]!==void 0)C++;return C===O}function E(G){let C=G.target;C.removeEventListener("dispose",E);let O=$.get(C);if(O!==void 0)$.delete(C),O.dispose()}function U(G){let C=G.target;C.removeEventListener("dispose",U);let O=Y.get(C);if(O!==void 0)Y.delete(C),O.dispose()}function W(){if($=new WeakMap,Y=new WeakMap,X!==null)X.dispose(),X=null}return{get:N,dispose:W}}function gJ(D){let $={};function Y(X){if($[X]!==void 0)return $[X];let N=D.getExtension(X);return $[X]=N,N}return{has:function(X){return Y(X)!==null},init:function(){Y("EXT_color_buffer_float"),Y("WEBGL_clip_cull_distance"),Y("OES_texture_float_linear"),Y("EXT_color_buffer_half_float"),Y("WEBGL_multisampled_render_to_texture"),Y("WEBGL_render_shared_exponent")},get:function(X){let N=Y(X);if(N===null)j0("WebGLRenderer: "+X+" extension not supported.");return N}}}function mJ(D,$,Y,X){let N={},K=new WeakMap,M=new FinalizationRegistry((O)=>delete N[O]);function J(O){L(O.target)}function L(O){if(O.index!==null)$.remove(O.index);for(let Q in O.attributes)$.remove(O.attributes[Q]);O.removeEventListener("dispose",J),delete N[O.id],M.unregister(O);let R=K.get(O);if(R)$.remove(R),K.delete(O);if(X.releaseStatesOfGeometry(O),O.isInstancedBufferGeometry===!0)delete O._maxInstanceCount;Y.memory.geometries--}function E(O,R){if(N[R.id]!==void 0)return R;return R.addEventListener("dispose",J),N[R.id]=new WeakRef(R),M.register(R,R.id,R),Y.memory.geometries++,R}function U(O){let R=O.attributes;for(let Q in R)$.update(R[Q],D.ARRAY_BUFFER)}function W(O){let R=O.index,Q=O.attributes.position,Z=0;if(Q===void 0)return;let q=R!==null?R.array.length:Q.array.length/3-1,B=new(Q.count>=65535?aD:E0)(Math.ceil(q/3)*6,1),V=B.array;if(R!==null){let H=R.array;Z=R.version;for(let P=0,w=0;P<q;P+=3){let j=H[P+0],I=H[P+1],T=H[P+2];V[w++]=j,V[w++]=I,V[w++]=I,V[w++]=T,V[w++]=T,V[w++]=j}}else{Z=Q.version;for(let H=0,P=0;H<q;H+=3){let w=H+0,j=H+1,I=H+2;V[P++]=w,V[P++]=j,V[P++]=j,V[P++]=I,V[P++]=I,V[P++]=w}}B.version=Z;let A=K.get(O);if(A)$.remove(A);K.set(O,B)}function G(O){let R=K.get(O);if(R){let Q=O.index;if(Q!==null){if(R.version<Q.version)W(O)}}else W(O);return K.get(O)}function C(){for(let O in N){let R=N[O].deref();if(R!==void 0)L(R)}}return{get:E,update:U,getWireframeAttribute:G,dispose:C}}function pJ(D,$,Y){let X;function N(W){X=W}let K,M;function J(W){K=W.type,M=W.bytesPerElement}function L(W,G){D.drawElements(X,G,K,W*M),Y.update(G,X,1)}function E(W,G,C){if(C===0)return;D.drawElementsInstanced(X,G,K,W*M,C),Y.update(G,X,C)}function U(W,G,C){if(C===0)return;$.get("WEBGL_multi_draw").multiDrawElementsWEBGL(X,G,0,K,W,0,C);let R=0;for(let Q=0;Q<C;Q++)R+=G[Q];Y.update(R,X,1)}this.setMode=N,this.setIndex=J,this.render=L,this.renderInstances=E,this.renderMultiDraw=U}function uJ(D){let $={geometries:0,textures:0},Y={frame:0,calls:0,triangles:0,points:0,lines:0};function X(K,M,J){switch(Y.calls++,M){case D.TRIANGLES:Y.triangles+=J*(K/3);break;case D.LINES:Y.lines+=J*(K/2);break;case D.LINE_STRIP:Y.lines+=J*(K-1);break;case D.LINE_LOOP:Y.lines+=J*K;break;case D.POINTS:Y.points+=J*K;break;default:U7("WebGLInfo: Unknown draw mode:",M);break}}function N(){Y.calls=0,Y.triangles=0,Y.points=0,Y.lines=0}return{memory:$,render:Y,programs:null,autoReset:!0,reset:N,update:X}}function lJ(D,$,Y){let X=new WeakMap,N=new d7;function K(M,J,L){let E=M.morphTargetInfluences,U=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,W=U!==void 0?U.length:0,G=X.get(J);if(G===void 0||G.count!==W){let w=function(){H.dispose(),X.delete(J),J.removeEventListener("dispose",w)};if(G!==void 0)G.texture.dispose();let C=J.morphAttributes.position!==void 0,O=J.morphAttributes.normal!==void 0,R=J.morphAttributes.color!==void 0,Q=J.morphAttributes.position||[],Z=J.morphAttributes.normal||[],q=J.morphAttributes.color||[],F=0;if(C===!0)F=1;if(O===!0)F=2;if(R===!0)F=3;let B=J.attributes.position.count*F,V=1;if(B>$.maxTextureSize)V=Math.ceil(B/$.maxTextureSize),B=$.maxTextureSize;let A=new Float32Array(B*V*4*W),H=new sD(A,B,V,W);H.type=Z5,H.needsUpdate=!0;let P=F*4;for(let j=0;j<W;j++){let I=Q[j],T=Z[j],_=q[j],k=B*V*4*j;for(let z=0;z<I.count;z++){let f=z*P;if(C===!0)N.fromBufferAttribute(I,z),A[k+f+0]=N.x,A[k+f+1]=N.y,A[k+f+2]=N.z,A[k+f+3]=0;if(O===!0)N.fromBufferAttribute(T,z),A[k+f+4]=N.x,A[k+f+5]=N.y,A[k+f+6]=N.z,A[k+f+7]=0;if(R===!0)N.fromBufferAttribute(_,z),A[k+f+8]=N.x,A[k+f+9]=N.y,A[k+f+10]=N.z,A[k+f+11]=_.itemSize===4?N.w:1}}G={count:W,texture:H,size:new C7(B,V)},X.set(J,G),J.addEventListener("dispose",w)}if(M.isInstancedMesh===!0&&M.morphTexture!==null)L.getUniforms().setValue(D,"morphTexture",M.morphTexture,Y);else{let C=0;for(let R=0;R<E.length;R++)C+=E[R];let O=J.morphTargetsRelative?1:1-C;L.getUniforms().setValue(D,"morphTargetBaseInfluence",O),L.getUniforms().setValue(D,"morphTargetInfluences",E)}L.getUniforms().setValue(D,"morphTargetsTexture",G.texture,Y),L.getUniforms().setValue(D,"morphTargetsTextureSize",G.size)}return{update:K}}function dJ(D,$,Y,X,N){let K=new WeakMap;function M(E){let U=N.render.frame,W=E.geometry,G=$.get(E,W);if(K.get(G)!==U)$.update(G),K.set(G,U);if(E.isInstancedMesh){if(E.hasEventListener("dispose",L)===!1)E.addEventListener("dispose",L);if(K.get(E)!==U){if(Y.update(E.instanceMatrix,D.ARRAY_BUFFER),E.instanceColor!==null)Y.update(E.instanceColor,D.ARRAY_BUFFER);K.set(E,U)}}if(E.isSkinnedMesh){let C=E.skeleton;if(K.get(C)!==U)C.update(),K.set(C,U)}return G}function J(){K=new WeakMap}function L(E){let U=E.target;if(U.removeEventListener("dispose",L),X.releaseStatesOfObject(U),Y.remove(U.instanceMatrix),U.instanceColor!==null)Y.remove(U.instanceColor)}return{update:M,dispose:J}}var cJ={[B$]:"LINEAR_TONE_MAPPING",[U$]:"REINHARD_TONE_MAPPING",[C$]:"CINEON_TONE_MAPPING",[b0]:"ACES_FILMIC_TONE_MAPPING",[h0]:"AGX_TONE_MAPPING",[O$]:"NEUTRAL_TONE_MAPPING",[F$]:"CUSTOM_TONE_MAPPING"};function nJ(D,$,Y,X,N,K){let M=new Y3($,Y,{type:D,depthBuffer:N,stencilBuffer:K,samples:X?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),J=null,L=null,E=null,U=new l7;U.setAttribute("position",new S7([-1,3,0,-1,-1,0,3,-1,0],3)),U.setAttribute("uv",new S7([0,2,0,0,2,0],2));let W=new BY({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),G=new g7(U,W),C=new D2(-1,1,1,-1,0,1),O=null,R=null,Q=!1,Z,q=null,F=[],B=!1;this.setSize=function(V,A){if(M.setSize(V,A),J!==null)J.setSize(V,A);if(L!==null)L.setSize(V,A);for(let H=0;H<F.length;H++){let P=F[H];if(P.setSize)P.setSize(V,A)}},this.setEffects=function(V){F=V,B=F.length>0&&F[0].isRenderPass===!0;let{width:A,height:H}=M;if(F.length>0&&J===null)J=new Y3(A,H,{type:_3,depthBuffer:!1,stencilBuffer:!1}),L=new Y3(A,H,{type:_3,depthBuffer:!1,stencilBuffer:!1});let P=N===!0&&F.some((w)=>w.needsDepthTexture===!0);if(P!==(M.depthTexture!==null)){if(P===!0&&E===null){if(E=new e5(A,H),K===!0)E.format=a5,E.type=U2}M.dispose(),M.depthTexture=P?E:null,M.resolveDepthBuffer=P,M.storeMultisampledDepthBuffer=P}for(let w=0;w<F.length;w++){let j=F[w];if(j.setSize)j.setSize(A,H);if(P&&j.needsDepthTexture===!0&&j.setDepthTexture)j.setDepthTexture(E)}},this.begin=function(V,A){if(Q)return!1;if(V.toneMapping===U5&&F.length===0)return!1;if(q=A,A!==null){let{width:H,height:P}=A;if(M.width!==H||M.height!==P)this.setSize(H,P)}if(B===!1)V.setRenderTarget(M);return Z=V.toneMapping,V.toneMapping=U5,!0},this.hasRenderPass=function(){return B},this.end=function(V,A){V.toneMapping=Z,Q=!0;let H=M,P=J;for(let w=0;w<F.length;w++){let j=F[w];if(j.enabled===!1)continue;if(j.render(V,P,H,A),j.needsSwap!==!1)H=P,P=P===J?L:J}if(O!==V.outputColorSpace||R!==V.toneMapping){if(O=V.outputColorSpace,R=V.toneMapping,W.defines={},y7.getTransfer(O)===s7)W.defines.SRGB_TRANSFER="";let w=cJ[R];if(w)W.defines[w]="";W.needsUpdate=!0}W.uniforms.tDiffuse.value=H.texture,V.setRenderTarget(q),V.render(G,C),q=null,Q=!1},this.isCompositing=function(){return Q},this.dispose=function(){if(M.dispose(),J!==null)J.dispose();if(L!==null)L.dispose();U.dispose(),W.dispose()}}var F8=new P3,O8=new e5(1,1),q8=new Y4(1),R8=new sD,P8=new QY,_8=new $4,rN=[],tN=[],eN=new Float32Array(16),D8=new Float32Array(9),$8=new Float32Array(4);function W0(D,$,Y){let X=D[0];if(X<=0||X>0)return D;let N=$*Y,K=rN[N];if(K===void 0)K=new Float32Array(N),rN[N]=K;if($!==0){X.toArray(K,0);for(let M=1,J=0;M!==$;++M)J+=Y,D[M].toArray(K,J)}return K}function Q3(D,$){if(D.length!==$.length)return!1;for(let Y=0,X=D.length;Y<X;Y++)if(D[Y]!==$[Y])return!1;return!0}function Z3(D,$){for(let Y=0,X=$.length;Y<X;Y++)D[Y]=$[Y]}function B4(D,$){let Y=tN[$];if(Y===void 0)Y=new Int32Array($),tN[$]=Y;for(let X=0;X!==$;++X)Y[X]=D.allocateTextureUnit();return Y}function iJ(D,$){let Y=this.cache;if(Y[0]===$)return;D.uniform1f(this.addr,$),Y[0]=$}function sJ(D,$){let Y=this.cache;if($.x!==void 0){if(Y[0]!==$.x||Y[1]!==$.y)D.uniform2f(this.addr,$.x,$.y),Y[0]=$.x,Y[1]=$.y}else{if(Q3(Y,$))return;D.uniform2fv(this.addr,$),Z3(Y,$)}}function oJ(D,$){let Y=this.cache;if($.x!==void 0){if(Y[0]!==$.x||Y[1]!==$.y||Y[2]!==$.z)D.uniform3f(this.addr,$.x,$.y,$.z),Y[0]=$.x,Y[1]=$.y,Y[2]=$.z}else if($.r!==void 0){if(Y[0]!==$.r||Y[1]!==$.g||Y[2]!==$.b)D.uniform3f(this.addr,$.r,$.g,$.b),Y[0]=$.r,Y[1]=$.g,Y[2]=$.b}else{if(Q3(Y,$))return;D.uniform3fv(this.addr,$),Z3(Y,$)}}function aJ(D,$){let Y=this.cache;if($.x!==void 0){if(Y[0]!==$.x||Y[1]!==$.y||Y[2]!==$.z||Y[3]!==$.w)D.uniform4f(this.addr,$.x,$.y,$.z,$.w),Y[0]=$.x,Y[1]=$.y,Y[2]=$.z,Y[3]=$.w}else{if(Q3(Y,$))return;D.uniform4fv(this.addr,$),Z3(Y,$)}}function rJ(D,$){let Y=this.cache,X=$.elements;if(X===void 0){if(Q3(Y,$))return;D.uniformMatrix2fv(this.addr,!1,$),Z3(Y,$)}else{if(Q3(Y,X))return;$8.set(X),D.uniformMatrix2fv(this.addr,!1,$8),Z3(Y,X)}}function tJ(D,$){let Y=this.cache,X=$.elements;if(X===void 0){if(Q3(Y,$))return;D.uniformMatrix3fv(this.addr,!1,$),Z3(Y,$)}else{if(Q3(Y,X))return;D8.set(X),D.uniformMatrix3fv(this.addr,!1,D8),Z3(Y,X)}}function eJ(D,$){let Y=this.cache,X=$.elements;if(X===void 0){if(Q3(Y,$))return;D.uniformMatrix4fv(this.addr,!1,$),Z3(Y,$)}else{if(Q3(Y,X))return;eN.set(X),D.uniformMatrix4fv(this.addr,!1,eN),Z3(Y,X)}}function DL(D,$){let Y=this.cache;if(Y[0]===$)return;D.uniform1i(this.addr,$),Y[0]=$}function $L(D,$){let Y=this.cache;if($.x!==void 0){if(Y[0]!==$.x||Y[1]!==$.y)D.uniform2i(this.addr,$.x,$.y),Y[0]=$.x,Y[1]=$.y}else{if(Q3(Y,$))return;D.uniform2iv(this.addr,$),Z3(Y,$)}}function YL(D,$){let Y=this.cache;if($.x!==void 0){if(Y[0]!==$.x||Y[1]!==$.y||Y[2]!==$.z)D.uniform3i(this.addr,$.x,$.y,$.z),Y[0]=$.x,Y[1]=$.y,Y[2]=$.z}else{if(Q3(Y,$))return;D.uniform3iv(this.addr,$),Z3(Y,$)}}function XL(D,$){let Y=this.cache;if($.x!==void 0){if(Y[0]!==$.x||Y[1]!==$.y||Y[2]!==$.z||Y[3]!==$.w)D.uniform4i(this.addr,$.x,$.y,$.z,$.w),Y[0]=$.x,Y[1]=$.y,Y[2]=$.z,Y[3]=$.w}else{if(Q3(Y,$))return;D.uniform4iv(this.addr,$),Z3(Y,$)}}function NL(D,$){let Y=this.cache;if(Y[0]===$)return;D.uniform1ui(this.addr,$),Y[0]=$}function KL(D,$){let Y=this.cache;if($.x!==void 0){if(Y[0]!==$.x||Y[1]!==$.y)D.uniform2ui(this.addr,$.x,$.y),Y[0]=$.x,Y[1]=$.y}else{if(Q3(Y,$))return;D.uniform2uiv(this.addr,$),Z3(Y,$)}}function ML(D,$){let Y=this.cache;if($.x!==void 0){if(Y[0]!==$.x||Y[1]!==$.y||Y[2]!==$.z)D.uniform3ui(this.addr,$.x,$.y,$.z),Y[0]=$.x,Y[1]=$.y,Y[2]=$.z}else{if(Q3(Y,$))return;D.uniform3uiv(this.addr,$),Z3(Y,$)}}function JL(D,$){let Y=this.cache;if($.x!==void 0){if(Y[0]!==$.x||Y[1]!==$.y||Y[2]!==$.z||Y[3]!==$.w)D.uniform4ui(this.addr,$.x,$.y,$.z,$.w),Y[0]=$.x,Y[1]=$.y,Y[2]=$.z,Y[3]=$.w}else{if(Q3(Y,$))return;D.uniform4uiv(this.addr,$),Z3(Y,$)}}function U4(D){if(D.version===0)D.compareFunction=JY,D.needsUpdate=!0;return D}function LL(D,$,Y){let X=this.cache,N=Y.allocateTextureUnit();if(X[0]!==N)D.uniform1i(this.addr,N),X[0]=N;let K;if(this.type===D.SAMPLER_2D_SHADOW)K=U4(O8);else K=F8;Y.setTexture2D($||K,N)}function EL(D,$,Y){let X=this.cache,N=Y.allocateTextureUnit();if(X[0]!==N)D.uniform1i(this.addr,N),X[0]=N;Y.setTexture3D($||P8,N)}function GL(D,$,Y){let X=this.cache,N=Y.allocateTextureUnit();if(X[0]!==N)D.uniform1i(this.addr,N),X[0]=N;let K;if(this.type===D.SAMPLER_CUBE_SHADOW)K=U4(q8);else K=_8;Y.setTextureCube($||K,N)}function WL(D,$,Y){let X=this.cache,N=Y.allocateTextureUnit();if(X[0]!==N)D.uniform1i(this.addr,N),X[0]=N;Y.setTexture2DArray($||R8,N)}function QL(D){switch(D){case 5126:return iJ;case 35664:return sJ;case 35665:return oJ;case 35666:return aJ;case 35674:return rJ;case 35675:return tJ;case 35676:return eJ;case 5124:case 35670:return DL;case 35667:case 35671:return $L;case 35668:case 35672:return YL;case 35669:case 35673:return XL;case 5125:return NL;case 36294:return KL;case 36295:return ML;case 36296:return JL;case 35678:case 36198:case 36298:case 36306:case 35682:return LL;case 35679:case 36299:case 36307:return EL;case 35680:case 36300:case 36308:case 36293:return GL;case 36289:case 36303:case 36311:case 36292:return WL}}function ZL(D,$){D.uniform1fv(this.addr,$)}function HL(D,$){let Y=W0($,this.size,2);D.uniform2fv(this.addr,Y)}function BL(D,$){let Y=W0($,this.size,3);D.uniform3fv(this.addr,Y)}function UL(D,$){let Y=W0($,this.size,4);D.uniform4fv(this.addr,Y)}function CL(D,$){let Y=W0($,this.size,4);D.uniformMatrix2fv(this.addr,!1,Y)}function FL(D,$){let Y=W0($,this.size,9);D.uniformMatrix3fv(this.addr,!1,Y)}function OL(D,$){let Y=W0($,this.size,16);D.uniformMatrix4fv(this.addr,!1,Y)}function qL(D,$){D.uniform1iv(this.addr,$)}function RL(D,$){D.uniform2iv(this.addr,$)}function PL(D,$){D.uniform3iv(this.addr,$)}function _L(D,$){D.uniform4iv(this.addr,$)}function AL(D,$){D.uniform1uiv(this.addr,$)}function VL(D,$){D.uniform2uiv(this.addr,$)}function IL(D,$){D.uniform3uiv(this.addr,$)}function kL(D,$){D.uniform4uiv(this.addr,$)}function TL(D,$,Y){let X=this.cache,N=$.length,K=B4(Y,N);if(!Q3(X,K))D.uniform1iv(this.addr,K),Z3(X,K);let M;if(this.type===D.SAMPLER_2D_SHADOW)M=U4(O8);else M=F8;for(let J=0;J!==N;++J)Y.setTexture2D($[J]||M,K[J])}function zL(D,$,Y){let X=this.cache,N=$.length,K=B4(Y,N);if(!Q3(X,K))D.uniform1iv(this.addr,K),Z3(X,K);for(let M=0;M!==N;++M)Y.setTexture3D($[M]||P8,K[M])}function SL(D,$,Y){let X=this.cache,N=$.length,K=B4(Y,N);if(!Q3(X,K))D.uniform1iv(this.addr,K),Z3(X,K);let M;if(this.type===D.SAMPLER_CUBE_SHADOW)M=U4(q8);else M=_8;for(let J=0;J!==N;++J)Y.setTextureCube($[J]||M,K[J])}function wL(D,$,Y){let X=this.cache,N=$.length,K=B4(Y,N);if(!Q3(X,K))D.uniform1iv(this.addr,K),Z3(X,K);for(let M=0;M!==N;++M)Y.setTexture2DArray($[M]||R8,K[M])}function jL(D){switch(D){case 5126:return ZL;case 35664:return HL;case 35665:return BL;case 35666:return UL;case 35674:return CL;case 35675:return FL;case 35676:return OL;case 5124:case 35670:return qL;case 35667:case 35671:return RL;case 35668:case 35672:return PL;case 35669:case 35673:return _L;case 5125:return AL;case 36294:return VL;case 36295:return IL;case 36296:return kL;case 35678:case 36198:case 36298:case 36306:case 35682:return TL;case 35679:case 36299:case 36307:return zL;case 35680:case 36300:case 36308:case 36293:return SL;case 36289:case 36303:case 36311:case 36292:return wL}}class A8{constructor(D,$,Y){this.id=D,this.addr=Y,this.cache=[],this.type=$.type,this.setValue=QL($.type)}}class V8{constructor(D,$,Y){this.id=D,this.addr=Y,this.cache=[],this.type=$.type,this.size=$.size,this.setValue=jL($.type)}}class I8{constructor(D){this.id=D,this.seq=[],this.map={}}setValue(D,$,Y){let X=this.seq;for(let N=0,K=X.length;N!==K;++N){let M=X[N];M.setValue(D,$[M.id],Y)}}}var vY=/(\w+)(\])?(\[|\.)?/g;function Y8(D,$){D.seq.push($),D.map[$.id]=$}function vL(D,$,Y){let X=D.name,N=X.length;vY.lastIndex=0;while(!0){let K=vY.exec(X),M=vY.lastIndex,J=K[1],L=K[2]==="]",E=K[3];if(L)J=J|0;if(E===void 0||E==="["&&M+2===N){Y8(Y,E===void 0?new A8(J,D,$):new V8(J,D,$));break}else{let W=Y.map[J];if(W===void 0)W=new I8(J),Y8(Y,W);Y=W}}}class t0{constructor(D,$){this.seq=[],this.map={};let Y=D.getProgramParameter($,D.ACTIVE_UNIFORMS);for(let K=0;K<Y;++K){let M=D.getActiveUniform($,K),J=D.getUniformLocation($,M.name);vL(M,J,this)}let X=[],N=[];for(let K of this.seq)if(K.type===D.SAMPLER_2D_SHADOW||K.type===D.SAMPLER_CUBE_SHADOW||K.type===D.SAMPLER_2D_ARRAY_SHADOW)X.push(K);else N.push(K);if(X.length>0)this.seq=X.concat(N)}setValue(D,$,Y,X){let N=this.map[$];if(N!==void 0)N.setValue(D,Y,X)}setOptional(D,$,Y){let X=$[Y];if(X!==void 0)this.setValue(D,Y,X)}static upload(D,$,Y,X){for(let N=0,K=$.length;N!==K;++N){let M=$[N],J=Y[M.id];if(J.needsUpdate!==!1)M.setValue(D,J.value,X)}}static seqWithValue(D,$){let Y=[];for(let X=0,N=D.length;X!==N;++X){let K=D[X];if(K.id in $)Y.push(K)}return Y}}function X8(D,$,Y){let X=D.createShader($);return D.shaderSource(X,Y),D.compileShader(X),X}var fL=37297,yL=0;function bL(D,$){let Y=D.split(`
`),X=[],N=Math.max($-6,0),K=Math.min($+6,Y.length);for(let M=N;M<K;M++){let J=M+1;X.push(`${J===$?">":" "} ${J}: ${Y[M]}`)}return X.join(`
`)}var N8=new O7;function hL(D){y7._getMatrix(N8,y7.workingColorSpace,D);let $=`mat3( ${N8.elements.map((Y)=>Y.toFixed(4))} )`;switch(y7.getTransfer(D)){case NY:return[$,"LinearTransferOETF"];case s7:return[$,"sRGBTransferOETF"];default:return Q7("WebGLProgram: Unsupported color space: ",D),[$,"LinearTransferOETF"]}}function K8(D,$,Y){let X=D.getShaderParameter($,D.COMPILE_STATUS),K=(D.getShaderInfoLog($)||"").trim();if(X&&K==="")return"";let M=/ERROR: 0:(\d+)/.exec(K);if(M){let J=parseInt(M[1]);return Y.toUpperCase()+`

`+K+`

`+bL(D.getShaderSource($),J)}else return K}function xL(D,$){let Y=hL($);return[`vec4 ${D}( vec4 value ) {`,`	return ${Y[1]}( vec4( ${Y[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var gL={[B$]:"Linear",[U$]:"Reinhard",[C$]:"Cineon",[b0]:"ACESFilmic",[h0]:"AgX",[O$]:"Neutral",[F$]:"Custom"};function mL(D,$){let Y=gL[$];if(Y===void 0)return Q7("WebGLProgram: Unsupported toneMapping:",$),"vec3 "+D+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+D+"( vec3 color ) { return "+Y+"ToneMapping( color ); }"}var Q4=new c;function pL(){y7.getLuminanceCoefficients(Q4);let D=Q4.x.toFixed(4),$=Q4.y.toFixed(4),Y=Q4.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${D}, ${$}, ${Y} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function uL(D){return[D.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",D.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(r0).join(`
`)}function lL(D){let $=[];for(let Y in D){let X=D[Y];if(X===!1)continue;$.push("#define "+Y+" "+X)}return $.join(`
`)}function dL(D,$){let Y={},X=D.getProgramParameter($,D.ACTIVE_ATTRIBUTES);for(let N=0;N<X;N++){let K=D.getActiveAttrib($,N),M=K.name,J=1;if(K.type===D.FLOAT_MAT2)J=2;if(K.type===D.FLOAT_MAT3)J=3;if(K.type===D.FLOAT_MAT4)J=4;Y[M]={type:K.type,location:D.getAttribLocation($,M),locationSize:J}}return Y}function r0(D){return D!==""}function M8(D,$){let Y=$.numSpotLightShadows+$.numSpotLightMaps-$.numSpotLightShadowsWithMaps;return D.replace(/NUM_SUN_LIGHTS/g,$.numSunLights).replace(/NUM_DIR_LIGHTS/g,$.numDirLights).replace(/NUM_SPOT_LIGHTS/g,$.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,$.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,Y).replace(/NUM_RECT_AREA_LIGHTS/g,$.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,$.numPointLights).replace(/NUM_HEMI_LIGHTS/g,$.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,$.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,$.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,$.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,$.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,$.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,$.numLightProbeGrids)}function J8(D,$){return D.replace(/NUM_CLIPPING_PLANES/g,$.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,$.numClippingPlanes-$.numClipIntersection)}var cL=/^[ \t]*#include +<([\w\d./]+)>/gm;function yY(D){return D.replace(cL,nL)}function nL(D,$){let Y=k7[$];if(Y===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+$+">");return yY(Y)}var iL=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function L8(D){return D.replace(iL,sL)}function sL(D,$,Y,X){let N="";for(let K=parseInt($);K<parseInt(Y);K++)N+=X.replace(/\[\s*i\s*\]/g,"[ "+K+" ]").replace(/UNROLLED_LOOP_INDEX/g,K);return N}function E8(D){let $=`precision ${D.precision} float;
	precision ${D.precision} int;
	precision ${D.precision} sampler2D;
	precision ${D.precision} samplerCube;
	precision ${D.precision} sampler3D;
	precision ${D.precision} sampler2DArray;
	precision ${D.precision} sampler2DShadow;
	precision ${D.precision} samplerCubeShadow;
	precision ${D.precision} sampler2DArrayShadow;
	precision ${D.precision} isampler2D;
	precision ${D.precision} isampler3D;
	precision ${D.precision} isamplerCube;
	precision ${D.precision} isampler2DArray;
	precision ${D.precision} usampler2D;
	precision ${D.precision} usampler3D;
	precision ${D.precision} usamplerCube;
	precision ${D.precision} usampler2DArray;
	`;if(D.precision==="highp")$+=`
#define HIGH_PRECISION`;else if(D.precision==="mediump")$+=`
#define MEDIUM_PRECISION`;else if(D.precision==="lowp")$+=`
#define LOW_PRECISION`;return $}var oL={[B2]:"SHADOWMAP_TYPE_PCF",[N0]:"SHADOWMAP_TYPE_VSM"};function aL(D){return oL[D.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var rL={[M0]:"ENVMAP_MODE_REFRACTION"};function tL(D){if(D.envMap===!1)return"ENVMAP_MODE_REFLECTION";return rL[D.envMapMode]||"ENVMAP_MODE_REFLECTION"}var eL={[BN]:"ENVMAP_BLENDING_MULTIPLY",[UN]:"ENVMAP_BLENDING_MIX",[CN]:"ENVMAP_BLENDING_ADD"};function DE(D){if(D.envMap===!1)return"ENVMAP_BLENDING_NONE";return eL[D.combine]||"ENVMAP_BLENDING_NONE"}function $E(D,$,Y,X){let N=D.getContext(),K=Y.defines,M=Y.vertexShader,J=Y.fragmentShader,L=aL(Y),E=Y.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",U=tL(Y),W=DE(Y),G=uL(Y),C=lL(K),O=N.createProgram(),R,Q,Z=Y.glslVersion?"#version "+Y.glslVersion+`
`:"";if(Y.isRawShaderMaterial){if(R=["#define SHADER_TYPE "+Y.shaderType,"#define SHADER_NAME "+Y.shaderName,C].filter(r0).join(`
`),R.length>0)R+=`
`;if(Q=["#define SHADER_TYPE "+Y.shaderType,"#define SHADER_NAME "+Y.shaderName,C].filter(r0).join(`
`),Q.length>0)Q+=`
`}else R=[E8(Y),"#define SHADER_TYPE "+Y.shaderType,"#define SHADER_NAME "+Y.shaderName,C,Y.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",Y.batching?"#define USE_BATCHING":"",Y.batchingColor?"#define USE_BATCHING_COLOR":"",Y.instancing?"#define USE_INSTANCING":"",Y.instancingColor?"#define USE_INSTANCING_COLOR":"",Y.instancingMorph?"#define USE_INSTANCING_MORPH":"",Y.useFog&&Y.fog?"#define USE_FOG":"",Y.useFog&&Y.fogExp2?"#define FOG_EXP2":"",Y.map?"#define USE_MAP":"",Y.envMap?"#define USE_ENVMAP":"",Y.envMap?"#define "+U:"",Y.lightMap?"#define USE_LIGHTMAP":"",Y.aoMap?"#define USE_AOMAP":"",Y.bumpMap?"#define USE_BUMPMAP":"",Y.normalMap?"#define USE_NORMALMAP":"",Y.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",Y.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",Y.displacementMap?"#define USE_DISPLACEMENTMAP":"",Y.emissiveMap?"#define USE_EMISSIVEMAP":"",Y.anisotropy?"#define USE_ANISOTROPY":"",Y.anisotropyMap?"#define USE_ANISOTROPYMAP":"",Y.clearcoatMap?"#define USE_CLEARCOATMAP":"",Y.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",Y.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",Y.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",Y.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",Y.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",Y.specularMap?"#define USE_SPECULARMAP":"",Y.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",Y.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",Y.roughnessMap?"#define USE_ROUGHNESSMAP":"",Y.metalnessMap?"#define USE_METALNESSMAP":"",Y.alphaMap?"#define USE_ALPHAMAP":"",Y.alphaHash?"#define USE_ALPHAHASH":"",Y.transmission?"#define USE_TRANSMISSION":"",Y.transmissionMap?"#define USE_TRANSMISSIONMAP":"",Y.thicknessMap?"#define USE_THICKNESSMAP":"",Y.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",Y.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",Y.mapUv?"#define MAP_UV "+Y.mapUv:"",Y.alphaMapUv?"#define ALPHAMAP_UV "+Y.alphaMapUv:"",Y.lightMapUv?"#define LIGHTMAP_UV "+Y.lightMapUv:"",Y.aoMapUv?"#define AOMAP_UV "+Y.aoMapUv:"",Y.emissiveMapUv?"#define EMISSIVEMAP_UV "+Y.emissiveMapUv:"",Y.bumpMapUv?"#define BUMPMAP_UV "+Y.bumpMapUv:"",Y.normalMapUv?"#define NORMALMAP_UV "+Y.normalMapUv:"",Y.displacementMapUv?"#define DISPLACEMENTMAP_UV "+Y.displacementMapUv:"",Y.metalnessMapUv?"#define METALNESSMAP_UV "+Y.metalnessMapUv:"",Y.roughnessMapUv?"#define ROUGHNESSMAP_UV "+Y.roughnessMapUv:"",Y.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+Y.anisotropyMapUv:"",Y.clearcoatMapUv?"#define CLEARCOATMAP_UV "+Y.clearcoatMapUv:"",Y.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+Y.clearcoatNormalMapUv:"",Y.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+Y.clearcoatRoughnessMapUv:"",Y.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+Y.diffuseRoughnessMapUv:"",Y.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+Y.iridescenceMapUv:"",Y.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+Y.iridescenceThicknessMapUv:"",Y.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+Y.sheenColorMapUv:"",Y.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+Y.sheenRoughnessMapUv:"",Y.specularMapUv?"#define SPECULARMAP_UV "+Y.specularMapUv:"",Y.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+Y.specularColorMapUv:"",Y.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+Y.specularIntensityMapUv:"",Y.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+Y.transmissionMapUv:"",Y.thicknessMapUv?"#define THICKNESSMAP_UV "+Y.thicknessMapUv:"",Y.vertexTangents&&Y.flatShading===!1?"#define USE_TANGENT":"",Y.vertexNormals?"#define HAS_NORMAL":"",Y.vertexColors?"#define USE_COLOR":"",Y.vertexAlphas?"#define USE_COLOR_ALPHA":"",Y.vertexUv1s?"#define USE_UV1":"",Y.vertexUv2s?"#define USE_UV2":"",Y.vertexUv3s?"#define USE_UV3":"",Y.pointsUvs?"#define USE_POINTS_UV":"",Y.flatShading?"#define FLAT_SHADED":"",Y.skinning?"#define USE_SKINNING":"",Y.morphTargets?"#define USE_MORPHTARGETS":"",Y.morphNormals&&Y.flatShading===!1?"#define USE_MORPHNORMALS":"",Y.morphColors?"#define USE_MORPHCOLORS":"",Y.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+Y.morphTextureStride:"",Y.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+Y.morphTargetsCount:"",Y.doubleSided?"#define DOUBLE_SIDED":"",Y.flipSided?"#define FLIP_SIDED":"",Y.shadowMapEnabled?"#define USE_SHADOWMAP":"",Y.shadowMapEnabled?"#define "+L:"",Y.sizeAttenuation?"#define USE_SIZEATTENUATION":"",Y.numLightProbes>0?"#define USE_LIGHT_PROBES":"",Y.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",Y.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(r0).join(`
`),Q=[E8(Y),"#define SHADER_TYPE "+Y.shaderType,"#define SHADER_NAME "+Y.shaderName,C,Y.useFog&&Y.fog?"#define USE_FOG":"",Y.useFog&&Y.fogExp2?"#define FOG_EXP2":"",Y.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",Y.map?"#define USE_MAP":"",Y.matcap?"#define USE_MATCAP":"",Y.envMap?"#define USE_ENVMAP":"",Y.envMap?"#define "+E:"",Y.envMap?"#define "+U:"",Y.envMap?"#define "+W:"",Y.envMapPMREM?"#define ENVMAP_MAX_LOD "+Y.envMapMaxLod+".0":"",Y.envMapPMREM?"#define ENVMAP_SIZE "+Y.envMapSize+".0":"",Y.lightMap?"#define USE_LIGHTMAP":"",Y.aoMap?"#define USE_AOMAP":"",Y.bumpMap?"#define USE_BUMPMAP":"",Y.normalMap?"#define USE_NORMALMAP":"",Y.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",Y.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",Y.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",Y.emissiveMap?"#define USE_EMISSIVEMAP":"",Y.anisotropy?"#define USE_ANISOTROPY":"",Y.anisotropyMap?"#define USE_ANISOTROPYMAP":"",Y.clearcoat?"#define USE_CLEARCOAT":"",Y.clearcoatMap?"#define USE_CLEARCOATMAP":"",Y.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",Y.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",Y.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",Y.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",Y.dispersion?"#define USE_DISPERSION":"",Y.retroreflection?"#define USE_RETROREFLECTION":"",Y.iridescence?"#define USE_IRIDESCENCE":"",Y.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",Y.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",Y.specularMap?"#define USE_SPECULARMAP":"",Y.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",Y.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",Y.roughnessMap?"#define USE_ROUGHNESSMAP":"",Y.metalnessMap?"#define USE_METALNESSMAP":"",Y.alphaMap?"#define USE_ALPHAMAP":"",Y.alphaTest?"#define USE_ALPHATEST":"",Y.alphaHash?"#define USE_ALPHAHASH":"",Y.sheen?"#define USE_SHEEN":"",Y.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",Y.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",Y.transmission?"#define USE_TRANSMISSION":"",Y.transmissionMap?"#define USE_TRANSMISSIONMAP":"",Y.thicknessMap?"#define USE_THICKNESSMAP":"",Y.vertexTangents&&Y.flatShading===!1?"#define USE_TANGENT":"",Y.vertexColors||Y.instancingColor?"#define USE_COLOR":"",Y.vertexAlphas||Y.batchingColor?"#define USE_COLOR_ALPHA":"",Y.vertexUv1s?"#define USE_UV1":"",Y.vertexUv2s?"#define USE_UV2":"",Y.vertexUv3s?"#define USE_UV3":"",Y.pointsUvs?"#define USE_POINTS_UV":"",Y.gradientMap?"#define USE_GRADIENTMAP":"",Y.flatShading?"#define FLAT_SHADED":"",Y.doubleSided?"#define DOUBLE_SIDED":"",Y.flipSided?"#define FLIP_SIDED":"",Y.shadowMapEnabled?"#define USE_SHADOWMAP":"",Y.shadowMapEnabled?"#define "+L:"",Y.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",Y.numLightProbes>0?"#define USE_LIGHT_PROBES":"",Y.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",Y.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",Y.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",Y.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",Y.toneMapping!==U5?"#define TONE_MAPPING":"",Y.toneMapping!==U5?k7.tonemapping_pars_fragment:"",Y.toneMapping!==U5?mL("toneMapping",Y.toneMapping):"",Y.dithering?"#define DITHERING":"",Y.opaque?"#define OPAQUE":"",k7.colorspace_pars_fragment,xL("linearToOutputTexel",Y.outputColorSpace),pL(),Y.useDepthPacking?"#define DEPTH_PACKING "+Y.depthPacking:"",`
`].filter(r0).join(`
`);if(M=yY(M),M=M8(M,Y),M=J8(M,Y),J=yY(J),J=M8(J,Y),J=J8(J,Y),M=L8(M),J=L8(J),Y.isRawShaderMaterial!==!0)Z=`#version 300 es
`,R=[G,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+R,Q=["#define varying in",Y.glslVersion===LY?"":"layout(location = 0) out highp vec4 pc_fragColor;",Y.glslVersion===LY?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+Q;let q=Z+R+M,F=Z+Q+J,B=X8(N,N.VERTEX_SHADER,q),V=X8(N,N.FRAGMENT_SHADER,F);if(N.attachShader(O,B),N.attachShader(O,V),Y.index0AttributeName!==void 0)N.bindAttribLocation(O,0,Y.index0AttributeName);else if(Y.hasPositionAttribute===!0)N.bindAttribLocation(O,0,"position");N.linkProgram(O);function A(j){if(D.debug.checkShaderErrors){let I=N.getProgramInfoLog(O)||"",T=N.getShaderInfoLog(B)||"",_=N.getShaderInfoLog(V)||"",k=I.trim(),z=T.trim(),f=_.trim(),p=!0,a=!0;if(N.getProgramParameter(O,N.LINK_STATUS)===!1)if(p=!1,typeof D.debug.onShaderError==="function")D.debug.onShaderError(N,O,B,V);else{let g=K8(N,B,"vertex"),i=K8(N,V,"fragment");U7("WebGLProgram: Shader Error "+N.getError()+" - VALIDATE_STATUS "+N.getProgramParameter(O,N.VALIDATE_STATUS)+`

Material Name: `+j.name+`
Material Type: `+j.type+`

Program Info Log: `+k+`
`+g+`
`+i)}else if(k!=="")Q7("WebGLProgram: Program Info Log:",k);else if(z===""||f==="")a=!1;if(a)j.diagnostics={runnable:p,programLog:k,vertexShader:{log:z,prefix:R},fragmentShader:{log:f,prefix:Q}}}N.deleteShader(B),N.deleteShader(V),H=new t0(N,O),P=dL(N,O)}let H;this.getUniforms=function(){if(H===void 0)A(this);return H};let P;this.getAttributes=function(){if(P===void 0)A(this);return P};let w=Y.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(w===!1)w=N.getProgramParameter(O,fL);return w},this.destroy=function(){X.releaseStatesOfProgram(this),N.deleteProgram(O),this.program=void 0},this.type=Y.shaderType,this.name=Y.shaderName,this.id=yL++,this.cacheKey=$,this.usedTimes=1,this.program=O,this.vertexShader=B,this.fragmentShader=V,this}var YE=0;class k8{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(D,$,Y){let X=this._getShaderCacheForMaterial(D);if(X.has($)===!1)X.add($),$.usedTimes++;if(X.has(Y)===!1)X.add(Y),Y.usedTimes++;return this}remove(D){let $=this.materialCache.get(D);for(let Y of $)if(Y.usedTimes--,Y.usedTimes===0)this.shaderCache.delete(Y.code);return this.materialCache.delete(D),this}getVertexShaderStage(D){return this._getShaderStage(D.vertexShader)}getFragmentShaderStage(D){return this._getShaderStage(D.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(D){let $=this.materialCache,Y=$.get(D);if(Y===void 0)Y=new Set,$.set(D,Y);return Y}_getShaderStage(D){let $=this.shaderCache,Y=$.get(D);if(Y===void 0)Y=new T8(D),$.set(D,Y);return Y}}class T8{constructor(D){this.id=YE++,this.code=D,this.usedTimes=0}}function XE(D){return D===C2||D===cD||D===nD}function NE(D,$,Y,X,N,K){let M=new oD,J=new k8,L=new Set,E=[],U=new Map,W=X.logarithmicDepthBuffer,G={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function C(H){if(L.add(H),H===0)return"uv";return`uv${H}`}function O(H,P,w,j,I,T){let _=j.fog,k=I.geometry,z=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?j.environment:null,f=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,p=$.get(H.envMap||z,f),a=G[H.type],g=X.precision;if(H.precision!==null){if(g=X.getMaxPrecision(H.precision),g!==H.precision)Q7("WebGLProgram.getParameters:",H.precision,"not supported, using",g,"instead.")}let i=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,d=i!==void 0?i.length:0,u=0;if(k.morphAttributes.position!==void 0)u=1;if(k.morphAttributes.normal!==void 0)u=2;if(k.morphAttributes.color!==void 0)u=3;let b,n,x,G6;if(a){let W6=O5[a];b=W6.vertexShader,n=W6.fragmentShader}else{b=H.vertexShader,n=H.fragmentShader;let W6=J.getVertexShaderStage(H),z6=J.getFragmentShaderStage(H);J.update(H,W6,z6),x=W6.id,G6=z6.id}let A6=D.getRenderTarget(),O6=D.state.buffers.depth.getReversed(),b6=I.isInstancedMesh===!0,_6=I.isBatchedMesh===!0,c6=!!H.map,y6=!!H.matcap,m6=!!p,g6=m6&&p.isPMREMTexture===!0,l=!!H.aoMap,$6=!!H.lightMap,E6=!!H.bumpMap&&H.wireframe===!1,r=!!H.normalMap,q6=!!H.displacementMap,R6=!!H.emissiveMap,s=!!H.metalnessMap,K6=!!H.roughnessMap,y=H.anisotropy>0,Z6=H.clearcoat>0,F6=H.diffuseRoughness>0,h6=H.dispersion>0,D6=H.retroreflectivity>0,P6=H.iridescence>0,H6=H.sheen>0,u6=H.transmission>0,j6=y&&!!H.anisotropyMap,v=Z6&&!!H.clearcoatMap,S=Z6&&!!H.clearcoatNormalMap,t=Z6&&!!H.clearcoatRoughnessMap,U6=F6&&!!H.diffuseRoughnessMap,L6=P6&&!!H.iridescenceMap,I6=P6&&!!H.iridescenceThicknessMap,V6=H6&&!!H.sheenColorMap,J6=H6&&!!H.sheenRoughnessMap,o=!!H.specularMap,Q6=!!H.specularColorMap,m=!!H.specularIntensityMap,M6=u6&&!!H.transmissionMap,Y6=u6&&!!H.thicknessMap,X6=!!H.gradientMap,w6=!!H.alphaMap,v6=H.alphaTest>0,p6=!!H.alphaHash,l6=!!H.extensions,x6=U5;if(H.toneMapped){if(A6===null||A6.isXRRenderTarget===!0)x6=D.toneMapping}let e=g6?p.isCompressedCubeTexture?p.image[0].mipmaps:p.mipmaps:null,f6={shaderID:a,shaderType:H.type,shaderName:H.name,vertexShader:b,fragmentShader:n,defines:H.defines,customVertexShaderID:x,customFragmentShaderID:G6,isRawShaderMaterial:H.isRawShaderMaterial===!0,glslVersion:H.glslVersion,precision:g,batching:_6,batchingColor:_6&&I._colorsTexture!==null,instancing:b6,instancingColor:b6&&I.instanceColor!==null,instancingMorph:b6&&I.morphTexture!==null,outputColorSpace:A6===null?D.outputColorSpace:A6.isXRRenderTarget===!0?A6.texture.colorSpace:y7.workingColorSpace,alphaToCoverage:!!H.alphaToCoverage,map:c6,matcap:y6,envMap:m6,envMapMode:m6&&p.mapping,envMapPMREM:g6,envMapMaxLod:g6?e.length-1:null,envMapSize:g6?e[0].width:null,aoMap:l,lightMap:$6,bumpMap:E6,normalMap:r,displacementMap:q6,emissiveMap:R6,normalMapObjectSpace:r&&H.normalMapType===kN,normalMapTangentSpace:r&&H.normalMapType===YY,packedNormalMap:r&&H.normalMapType===YY&&XE(H.normalMap.format),metalnessMap:s,roughnessMap:K6,anisotropy:y,anisotropyMap:j6,clearcoat:Z6,clearcoatMap:v,clearcoatNormalMap:S,clearcoatRoughnessMap:t,diffuseRoughness:F6,diffuseRoughnessMap:U6,dispersion:h6,retroreflection:D6,iridescence:P6,iridescenceMap:L6,iridescenceThicknessMap:I6,sheen:H6,sheenColorMap:V6,sheenRoughnessMap:J6,specularMap:o,specularColorMap:Q6,specularIntensityMap:m,transmission:u6,transmissionMap:M6,thicknessMap:Y6,gradientMap:X6,opaque:H.transparent===!1&&H.blending===y0&&H.alphaToCoverage===!1,alphaMap:w6,alphaTest:v6,alphaHash:p6,combine:H.combine,mapUv:c6&&C(H.map.channel),aoMapUv:l&&C(H.aoMap.channel),lightMapUv:$6&&C(H.lightMap.channel),bumpMapUv:E6&&C(H.bumpMap.channel),normalMapUv:r&&C(H.normalMap.channel),displacementMapUv:q6&&C(H.displacementMap.channel),emissiveMapUv:R6&&C(H.emissiveMap.channel),metalnessMapUv:s&&C(H.metalnessMap.channel),roughnessMapUv:K6&&C(H.roughnessMap.channel),anisotropyMapUv:j6&&C(H.anisotropyMap.channel),clearcoatMapUv:v&&C(H.clearcoatMap.channel),clearcoatNormalMapUv:S&&C(H.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:t&&C(H.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:U6&&C(H.diffuseRoughnessMap.channel),iridescenceMapUv:L6&&C(H.iridescenceMap.channel),iridescenceThicknessMapUv:I6&&C(H.iridescenceThicknessMap.channel),sheenColorMapUv:V6&&C(H.sheenColorMap.channel),sheenRoughnessMapUv:J6&&C(H.sheenRoughnessMap.channel),specularMapUv:o&&C(H.specularMap.channel),specularColorMapUv:Q6&&C(H.specularColorMap.channel),specularIntensityMapUv:m&&C(H.specularIntensityMap.channel),transmissionMapUv:M6&&C(H.transmissionMap.channel),thicknessMapUv:Y6&&C(H.thicknessMap.channel),alphaMapUv:w6&&C(H.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(r||y),vertexNormals:!!k.attributes.normal,vertexColors:H.vertexColors,vertexAlphas:H.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!k.attributes.uv&&(c6||w6),fog:!!_,useFog:H.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:H.wireframe===!1&&(H.flatShading===!0||k.attributes.normal===void 0&&r===!1&&(H.isMeshLambertMaterial||H.isMeshPhongMaterial||H.isMeshStandardMaterial||H.isMeshPhysicalMaterial)),sizeAttenuation:H.sizeAttenuation===!0,logarithmicDepthBuffer:W,reversedDepthBuffer:O6,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:d,morphTextureStride:u,numSunLights:P.sun.length,numDirLights:P.directional.length,numPointLights:P.point.length,numSpotLights:P.spot.length,numSpotLightMaps:P.spotLightMap.length,numRectAreaLights:P.rectArea.length,numHemiLights:P.hemi.length,numSunLightShadows:P.sunShadowMap.length,numDirLightShadows:P.directionalShadowMap.length,numPointLightShadows:P.pointShadowMap.length,numSpotLightShadows:P.spotShadowMap.length,numSpotLightShadowsWithMaps:P.numSpotLightShadowsWithMaps,numLightProbes:P.numLightProbes,numLightProbeGrids:T.filter((W6)=>W6.texture!==null).length,numClippingPlanes:K.numPlanes,numClipIntersection:K.numIntersection,dithering:H.dithering,shadowMapEnabled:D.shadowMap.enabled&&w.length>0,shadowMapType:D.shadowMap.type,toneMapping:x6,decodeVideoTexture:c6&&H.map.isVideoTexture===!0&&y7.getTransfer(H.map.colorSpace)===s7,decodeVideoTextureEmissive:R6&&H.emissiveMap.isVideoTexture===!0&&y7.getTransfer(H.emissiveMap.colorSpace)===s7,premultipliedAlpha:H.premultipliedAlpha,doubleSided:H.side===W3,flipSided:H.side===w3,useDepthPacking:H.depthPacking>=0,depthPacking:H.depthPacking||0,index0AttributeName:H.index0AttributeName,extensionClipCullDistance:l6&&H.extensions.clipCullDistance===!0&&Y.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(l6&&H.extensions.multiDraw===!0||_6)&&Y.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:Y.has("KHR_parallel_shader_compile"),customProgramCacheKey:H.customProgramCacheKey()};return f6.vertexUv1s=L.has(1),f6.vertexUv2s=L.has(2),f6.vertexUv3s=L.has(3),L.clear(),f6}function R(H){let P=[];if(H.shaderID)P.push(H.shaderID);else P.push(H.customVertexShaderID),P.push(H.customFragmentShaderID);if(H.defines!==void 0)for(let w in H.defines)P.push(w),P.push(H.defines[w]);if(H.isRawShaderMaterial===!1)Q(P,H),Z(P,H),P.push(D.outputColorSpace);return P.push(H.customProgramCacheKey),P.join()}function Q(H,P){H.push(P.precision),H.push(P.outputColorSpace),H.push(P.envMapMode),H.push(P.envMapPMREM),H.push(P.envMapMaxLod),H.push(P.envMapSize),H.push(P.mapUv),H.push(P.alphaMapUv),H.push(P.lightMapUv),H.push(P.aoMapUv),H.push(P.bumpMapUv),H.push(P.normalMapUv),H.push(P.displacementMapUv),H.push(P.emissiveMapUv),H.push(P.metalnessMapUv),H.push(P.roughnessMapUv),H.push(P.anisotropyMapUv),H.push(P.clearcoatMapUv),H.push(P.clearcoatNormalMapUv),H.push(P.clearcoatRoughnessMapUv),H.push(P.diffuseRoughnessMapUv),H.push(P.iridescenceMapUv),H.push(P.iridescenceThicknessMapUv),H.push(P.sheenColorMapUv),H.push(P.sheenRoughnessMapUv),H.push(P.specularMapUv),H.push(P.specularColorMapUv),H.push(P.specularIntensityMapUv),H.push(P.transmissionMapUv),H.push(P.thicknessMapUv),H.push(P.combine),H.push(P.fogExp2),H.push(P.sizeAttenuation),H.push(P.morphTargetsCount),H.push(P.numSunLights),H.push(P.numDirLights),H.push(P.numPointLights),H.push(P.numSpotLights),H.push(P.numSpotLightMaps),H.push(P.numHemiLights),H.push(P.numRectAreaLights),H.push(P.numSunLightShadows),H.push(P.numDirLightShadows),H.push(P.numPointLightShadows),H.push(P.numSpotLightShadows),H.push(P.numSpotLightShadowsWithMaps),H.push(P.numLightProbes),H.push(P.numLightProbeGrids),H.push(P.shadowMapType),H.push(P.toneMapping),H.push(P.numClippingPlanes),H.push(P.numClipIntersection),H.push(P.depthPacking)}function Z(H,P){if(M.disableAll(),P.instancing)M.enable(0);if(P.instancingColor)M.enable(1);if(P.instancingMorph)M.enable(2);if(P.matcap)M.enable(3);if(P.envMap)M.enable(4);if(P.normalMapObjectSpace)M.enable(5);if(P.normalMapTangentSpace)M.enable(6);if(P.clearcoat)M.enable(7);if(P.iridescence)M.enable(8);if(P.alphaTest)M.enable(9);if(P.vertexColors)M.enable(10);if(P.vertexAlphas)M.enable(11);if(P.vertexUv1s)M.enable(12);if(P.vertexUv2s)M.enable(13);if(P.vertexUv3s)M.enable(14);if(P.vertexTangents)M.enable(15);if(P.anisotropy)M.enable(16);if(P.alphaHash)M.enable(17);if(P.batching)M.enable(18);if(P.dispersion)M.enable(19);if(P.retroreflection)M.enable(24);if(P.diffuseRoughness)M.enable(25);if(P.batchingColor)M.enable(20);if(P.gradientMap)M.enable(21);if(P.packedNormalMap)M.enable(22);if(P.vertexNormals)M.enable(23);if(H.push(M.mask),M.disableAll(),P.fog)M.enable(0);if(P.useFog)M.enable(1);if(P.flatShading)M.enable(2);if(P.logarithmicDepthBuffer)M.enable(3);if(P.reversedDepthBuffer)M.enable(4);if(P.skinning)M.enable(5);if(P.morphTargets)M.enable(6);if(P.morphNormals)M.enable(7);if(P.morphColors)M.enable(8);if(P.premultipliedAlpha)M.enable(9);if(P.shadowMapEnabled)M.enable(10);if(P.doubleSided)M.enable(11);if(P.flipSided)M.enable(12);if(P.useDepthPacking)M.enable(13);if(P.dithering)M.enable(14);if(P.transmission)M.enable(15);if(P.sheen)M.enable(16);if(P.opaque)M.enable(17);if(P.pointsUvs)M.enable(18);if(P.decodeVideoTexture)M.enable(19);if(P.decodeVideoTextureEmissive)M.enable(20);if(P.alphaToCoverage)M.enable(21);if(P.numLightProbeGrids>0)M.enable(22);if(P.hasPositionAttribute)M.enable(23);H.push(M.mask)}function q(H){let P=G[H.type],w;if(P){let j=O5[P];w=pN.clone(j.uniforms)}else w=H.uniforms;return w}function F(H,P){let w=U.get(P);if(w!==void 0)++w.usedTimes;else w=new $E(D,P,H,N),E.push(w),U.set(P,w);return w}function B(H){if(--H.usedTimes===0){let P=E.indexOf(H);E[P]=E[E.length-1],E.pop(),U.delete(H.cacheKey),H.destroy()}}function V(H){J.remove(H)}function A(){J.dispose()}return{getParameters:O,getProgramCacheKey:R,getUniforms:q,acquireProgram:F,releaseProgram:B,releaseShaderCache:V,programs:E,dispose:A}}function KE(){let D=new WeakMap;function $(M){return D.has(M)}function Y(M){let J=D.get(M);if(J===void 0)J={},D.set(M,J);return J}function X(M){D.delete(M)}function N(M,J,L){D.get(M)[J]=L}function K(){D=new WeakMap}return{has:$,get:Y,remove:X,update:N,dispose:K}}function ME(D,$){if(D.groupOrder!==$.groupOrder)return D.groupOrder-$.groupOrder;else if(D.renderOrder!==$.renderOrder)return D.renderOrder-$.renderOrder;else if(D.material.id!==$.material.id)return D.material.id-$.material.id;else if(D.materialVariant!==$.materialVariant)return D.materialVariant-$.materialVariant;else if(D.z!==$.z)return D.z-$.z;else return D.id-$.id}function G8(D,$){if(D.groupOrder!==$.groupOrder)return D.groupOrder-$.groupOrder;else if(D.renderOrder!==$.renderOrder)return D.renderOrder-$.renderOrder;else if(D.z!==$.z)return $.z-D.z;else return D.id-$.id}function W8(){let D=[],$=0,Y=[],X=[],N=[];function K(){$=0,Y.length=0,X.length=0,N.length=0}function M(G){let C=0;if(G.isInstancedMesh)C+=2;if(G.isSkinnedMesh)C+=1;return C}function J(G,C,O,R,Q,Z){let q=D[$];if(q===void 0)q={id:G.id,object:G,geometry:C,material:O,materialVariant:M(G),groupOrder:R,renderOrder:G.renderOrder,z:Q,group:Z},D[$]=q;else q.id=G.id,q.object=G,q.geometry=C,q.material=O,q.materialVariant=M(G),q.groupOrder=R,q.renderOrder=G.renderOrder,q.z=Q,q.group=Z;return $++,q}function L(G,C,O,R,Q,Z,q){if(q.reversedDepth===!0)Q=-Q;let F=J(G,C,O,R,Q,Z);if(O.transmission>0)X.push(F);else if(O.transparent===!0)N.push(F);else Y.push(F)}function E(G,C,O,R,Q,Z){let q=J(G,C,O,R,Q,Z);if(O.transmission>0)X.unshift(q);else if(O.transparent===!0)N.unshift(q);else Y.unshift(q)}function U(G,C){if(Y.length>1)Y.sort(G||ME);if(X.length>1)X.sort(C||G8);if(N.length>1)N.sort(C||G8)}function W(){for(let G=$,C=D.length;G<C;G++){let O=D[G];if(O.id===null)break;O.id=null,O.object=null,O.geometry=null,O.material=null,O.group=null}}return{opaque:Y,transmissive:X,transparent:N,init:K,push:L,unshift:E,finish:W,sort:U}}function JE(){let D=new WeakMap;function $(X,N){let K=D.get(X),M;if(K===void 0)M=new W8,D.set(X,[M]);else if(N>=K.length)M=new W8,K.push(M);else M=K[N];return M}function Y(){D=new WeakMap}return{get:$,dispose:Y}}function LE(){let D={};return{get:function($){if(D[$.id]!==void 0)return D[$.id];let Y;switch($.type){case"SunLight":case"DirectionalLight":Y={direction:new c,color:new E7};break;case"SpotLight":Y={position:new c,direction:new c,color:new E7,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":Y={position:new c,color:new E7,distance:0,decay:0};break;case"HemisphereLight":Y={direction:new c,skyColor:new E7,groundColor:new E7};break;case"RectAreaLight":Y={color:new E7,position:new c,halfWidth:new c,halfHeight:new c};break}return D[$.id]=Y,Y}}}function EE(){let D={};return{get:function($){if(D[$.id]!==void 0)return D[$.id];let Y;switch($.type){case"SunLight":case"DirectionalLight":Y={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new C7};break;case"SpotLight":Y={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new C7};break;case"PointLight":Y={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new C7,shadowCameraNear:1,shadowCameraFar:1000};break}return D[$.id]=Y,Y}}}var GE=0;function WE(D,$){return($.castShadow?2:0)-(D.castShadow?2:0)+($.map?1:0)-(D.map?1:0)}function QE(D){let $=new LE,Y=EE(),X={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let E=0;E<9;E++)X.probe.push(new c);let N=new c,K=new Z7,M=new Z7;function J(E){let U=0,W=0,G=0;for(let T=0;T<9;T++)X.probe[T].set(0,0,0);let C=0,O=0,R=0,Q=0,Z=0,q=0,F=0,B=0,V=0,A=0,H=0,P=0,w=0,j=0;E.sort(WE);for(let T=0,_=E.length;T<_;T++){let k=E[T],z=k.color,f=k.intensity,p=k.distance,a=null;if(k.shadow&&k.shadow.map)if(k.shadow.map.texture.format===C2)a=k.shadow.map.texture;else a=k.shadow.map.depthTexture||k.shadow.map.texture;if(k.isAmbientLight)U+=z.r*f,W+=z.g*f,G+=z.b*f;else if(k.isLightProbe){for(let g=0;g<9;g++)X.probe[g].addScaledVector(k.sh.coefficients[g],f);j++}else if(k.isSunLight){let g=$.get(k);if(g.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let i=k.shadow,d=Y.get(k);d.shadowIntensity=i.intensity,d.shadowBias=i.bias,d.shadowNormalBias=i.normalBias,d.shadowRadius=i.radius,d.shadowMapSize.copy(i.mapSize).multiply(i.getFrameExtents()),X.sunShadow[O]=d,X.sunShadowMap[O]=a;let u=i.getViewportCount();for(let b=0;b<u;b++)X.sunShadowMatrix[R+b]=i.getMatrix(b),X.sunShadowCascade[R+b]=i._cascadeData[b];R+=u,O++}X.sun[C]=g,C++}else if(k.isDirectionalLight){let g=$.get(k);if(g.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let i=k.shadow,d=Y.get(k);d.shadowIntensity=i.intensity,d.shadowBias=i.bias,d.shadowNormalBias=i.normalBias,d.shadowRadius=i.radius,d.shadowMapSize=i.mapSize,X.directionalShadow[Q]=d,X.directionalShadowMap[Q]=a,X.directionalShadowMatrix[Q]=k.shadow.matrix,V++}X.directional[Q]=g,Q++}else if(k.isSpotLight){let g=$.get(k);g.position.setFromMatrixPosition(k.matrixWorld),g.color.copy(z).multiplyScalar(f),g.distance=p,g.coneCos=Math.cos(k.angle),g.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),g.decay=k.decay,X.spot[q]=g;let i=k.shadow;if(k.map){if(X.spotLightMap[P]=k.map,P++,i.updateMatrices(k),k.castShadow)w++}if(X.spotLightMatrix[q]=i.matrix,k.castShadow){let d=Y.get(k);d.shadowIntensity=i.intensity,d.shadowBias=i.bias,d.shadowNormalBias=i.normalBias,d.shadowRadius=i.radius,d.shadowMapSize=i.mapSize,X.spotShadow[q]=d,X.spotShadowMap[q]=a,H++}q++}else if(k.isRectAreaLight){let g=$.get(k);g.color.copy(z).multiplyScalar(f),g.halfWidth.set(k.width*0.5,0,0),g.halfHeight.set(0,k.height*0.5,0),X.rectArea[F]=g,F++}else if(k.isPointLight){let g=$.get(k);if(g.color.copy(k.color).multiplyScalar(k.intensity),g.distance=k.distance,g.decay=k.decay,k.castShadow){let i=k.shadow,d=Y.get(k);d.shadowIntensity=i.intensity,d.shadowBias=i.bias,d.shadowNormalBias=i.normalBias,d.shadowRadius=i.radius,d.shadowMapSize=i.mapSize,d.shadowCameraNear=i.camera.near,d.shadowCameraFar=i.camera.far,X.pointShadow[Z]=d,X.pointShadowMap[Z]=a,X.pointShadowMatrix[Z]=k.shadow.matrix,A++}X.point[Z]=g,Z++}else if(k.isHemisphereLight){let g=$.get(k);g.skyColor.copy(k.color).multiplyScalar(f),g.groundColor.copy(k.groundColor).multiplyScalar(f),X.hemi[B]=g,B++}}if(F>0)if(D.has("OES_texture_float_linear")===!0)X.rectAreaLTC1=e6.LTC_FLOAT_1,X.rectAreaLTC2=e6.LTC_FLOAT_2;else X.rectAreaLTC1=e6.LTC_HALF_1,X.rectAreaLTC2=e6.LTC_HALF_2;X.ambient[0]=U,X.ambient[1]=W,X.ambient[2]=G;let I=X.hash;if(I.sunLength!==C||I.directionalLength!==Q||I.pointLength!==Z||I.spotLength!==q||I.rectAreaLength!==F||I.hemiLength!==B||I.numSunShadows!==O||I.numDirectionalShadows!==V||I.numPointShadows!==A||I.numSpotShadows!==H||I.numSpotMaps!==P||I.numLightProbes!==j)X.sun.length=C,X.directional.length=Q,X.spot.length=q,X.rectArea.length=F,X.point.length=Z,X.hemi.length=B,X.sunShadow.length=O,X.sunShadowMap.length=O,X.sunShadowMatrix.length=R,X.sunShadowCascade.length=R,X.directionalShadow.length=V,X.directionalShadowMap.length=V,X.directionalShadowMatrix.length=V,X.pointShadow.length=A,X.pointShadowMap.length=A,X.pointShadowMatrix.length=A,X.spotShadow.length=H,X.spotShadowMap.length=H,X.spotLightMatrix.length=H+P-w,X.spotLightMap.length=P,X.numSpotLightShadowsWithMaps=w,X.numLightProbes=j,I.sunLength=C,I.directionalLength=Q,I.pointLength=Z,I.spotLength=q,I.rectAreaLength=F,I.hemiLength=B,I.numSunShadows=O,I.numDirectionalShadows=V,I.numPointShadows=A,I.numSpotShadows=H,I.numSpotMaps=P,I.numLightProbes=j,X.version=GE++}function L(E,U){let W=0,G=0,C=0,O=0,R=0,Q=0,Z=U.matrixWorldInverse;for(let q=0,F=E.length;q<F;q++){let B=E[q];if(B.isSunLight){let V=X.sun[W];V.direction.setFromMatrixPosition(B.matrixWorld),V.direction.transformDirection(Z),W++}else if(B.isDirectionalLight){let V=X.directional[G];V.direction.setFromMatrixPosition(B.matrixWorld),N.setFromMatrixPosition(B.target.matrixWorld),V.direction.sub(N),V.direction.transformDirection(Z),G++}else if(B.isSpotLight){let V=X.spot[O];V.position.setFromMatrixPosition(B.matrixWorld),V.position.applyMatrix4(Z),V.direction.setFromMatrixPosition(B.matrixWorld),N.setFromMatrixPosition(B.target.matrixWorld),V.direction.sub(N),V.direction.transformDirection(Z),O++}else if(B.isRectAreaLight){let V=X.rectArea[R];V.position.setFromMatrixPosition(B.matrixWorld),V.position.applyMatrix4(Z),M.identity(),K.copy(B.matrixWorld),K.premultiply(Z),M.extractRotation(K),V.halfWidth.set(B.width*0.5,0,0),V.halfHeight.set(0,B.height*0.5,0),V.halfWidth.applyMatrix4(M),V.halfHeight.applyMatrix4(M),R++}else if(B.isPointLight){let V=X.point[C];V.position.setFromMatrixPosition(B.matrixWorld),V.position.applyMatrix4(Z),C++}else if(B.isHemisphereLight){let V=X.hemi[Q];V.direction.setFromMatrixPosition(B.matrixWorld),V.direction.transformDirection(Z),Q++}}}return{setup:J,setupView:L,state:X}}function Q8(D){let $=new QE(D),Y=[],X=[],N=[];function K(W){U.camera=W,Y.length=0,X.length=0,N.length=0}function M(W){if(W.isLightProbeGrid)N.push(W);else Y.push(W)}function J(W){X.push(W)}function L(){$.setup(Y),N.sort((W,G)=>W.priority-G.priority||W.id-G.id)}function E(W){$.setupView(Y,W)}let U={lightsArray:Y,shadowsArray:X,lightProbeGridArray:N,camera:null,lights:$,transmissionRenderTarget:{},textureUnits:0};return{init:K,state:U,setupLights:L,setupLightsView:E,pushLight:M,pushShadow:J}}function ZE(D){let $=new WeakMap;function Y(N,K=0){let M=$.get(N),J;if(M===void 0)J=new Q8(D),$.set(N,[J]);else if(K>=M.length)J=new Q8(D),M.push(J);else J=M[K];return J}function X(){$=new WeakMap}return{get:Y,dispose:X}}var HE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,BE=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,UE=[new c(1,0,0),new c(-1,0,0),new c(0,1,0),new c(0,-1,0),new c(0,0,1),new c(0,0,-1)],CE=[new c(0,-1,0),new c(0,-1,0),new c(0,0,1),new c(0,0,-1),new c(0,-1,0),new c(0,-1,0)],Z8=new Z7,a0=new c,fY=new c;function FE(D,$,Y){let X=new T5,N=new C7,K=new C7,M=new d7,J=new UY,L=new CY,E={},U=Y.maxTextureSize,W={[K0]:w3,[w3]:K0,[W3]:W3},G=new D3({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new C7},radius:{value:4}},vertexShader:HE,fragmentShader:BE}),C=G.clone();C.defines.HORIZONTAL_PASS=1;let O=new l7;O.setAttribute("position",new M3(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let R=new g7(O,G),Q=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=B2;let Z=this.type;this.render=function(A,H,P){if(Q.enabled===!1)return;if(Q.autoUpdate===!1&&Q.needsUpdate===!1)return;if(A.length===0)return;if(this.type===dX)Q7("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=B2;let w=D.getRenderTarget(),j=D.getActiveCubeFace(),I=D.getActiveMipmapLevel(),T=D.state;if(T.setBlending(W5),T.buffers.depth.getReversed()===!0)T.buffers.color.setClear(0,0,0,0);else T.buffers.color.setClear(1,1,1,1);T.buffers.depth.setTest(!0),T.setScissorTest(!1);let _=Z!==this.type;if(_)H.traverse(function(k){if(k.material)if(Array.isArray(k.material))k.material.forEach((z)=>z.needsUpdate=!0);else k.material.needsUpdate=!0});for(let k=0,z=A.length;k<z;k++){let f=A[k],p=f.shadow;if(p===void 0){Q7("WebGLShadowMap:",f,"has no shadow.");continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;N.copy(p.mapSize);let a=p.getFrameExtents();if(N.multiply(a),K.copy(p.mapSize),N.x>U||N.y>U){if(N.x>U)K.x=Math.floor(U/a.x),N.x=K.x*a.x,p.mapSize.x=K.x;if(N.y>U)K.y=Math.floor(U/a.y),N.y=K.y*a.y,p.mapSize.y=K.y}let g=D.state.buffers.depth.getReversed();if(p.camera._reversedDepth=g,p.map===null||_===!0){if(p.map!==null){if(p.map.depthTexture!==null)p.map.depthTexture.dispose(),p.map.depthTexture=null;p.map.dispose()}if(this.type===N0){if(f.isPointLight){Q7("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}p.map=new Y3(N.x,N.y,{format:C2,type:_3,minFilter:r7,magFilter:r7,generateMipmaps:!1}),p.map.texture.name=f.name+".shadowMap",p.map.depthTexture=new e5(N.x,N.y,Z5),p.map.depthTexture.name=f.name+".shadowMapDepth",p.map.depthTexture.format=J0,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=Q5,p.map.depthTexture.magFilter=Q5}else{if(f.isPointLight)p.map=new H4(N.x),p.map.depthTexture=new Y4(N.x,o5);else p.map=new Y3(N.x,N.y),p.map.depthTexture=new e5(N.x,N.y,o5);if(p.map.depthTexture.name=f.name+".shadowMap",p.map.depthTexture.format=J0,this.type===B2)p.map.depthTexture.compareFunction=g?MY:KY,p.map.depthTexture.minFilter=r7,p.map.depthTexture.magFilter=r7;else p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=Q5,p.map.depthTexture.magFilter=Q5}p.camera.updateProjectionMatrix()}if(p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==N.x||p.map.height!==N.y))p.map.setSize(N.x,N.y);let i=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();if(f.isPointLight!==!0)p.updateMatrices(f,P);let d=(p.camera.layers.mask&4294967294)!==0?p.camera.layers:P.layers;for(let u=0;u<i;u++){let b=p.getCamera(u);if(f.isPointLight){let{camera:n,matrix:x}=p,G6=f.distance||n.far;if(G6!==n.far)n.far=G6,n.updateProjectionMatrix();a0.setFromMatrixPosition(f.matrixWorld),n.position.copy(a0),fY.copy(n.position),fY.add(UE[u]),n.up.copy(CE[u]),n.lookAt(fY),n.updateMatrixWorld(),x.makeTranslation(-a0.x,-a0.y,-a0.z),Z8.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),p._frustum.setFromProjectionMatrix(Z8,n.coordinateSystem,n.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)D.setRenderTarget(p.map,u),D.clear();else{if(u===0)D.setRenderTarget(p.map),D.clear();let n=p.getViewport(u);M.set(K.x*n.x,K.y*n.y,K.x*n.z,K.y*n.w),T.viewport(M)}X=p.getFrustum(u),B(H,P,b,f,d,this.type)}if(p.isPointLightShadow!==!0&&this.type===N0)q(p,P);p.needsUpdate=!1}Z=this.type,Q.needsUpdate=!1,D.setRenderTarget(w,j,I)};function q(A,H){let P=$.update(R);if(G.defines.VSM_SAMPLES!==A.blurSamples)G.defines.VSM_SAMPLES=A.blurSamples,C.defines.VSM_SAMPLES=A.blurSamples,G.needsUpdate=!0,C.needsUpdate=!0;if(A.mapPass===null)A.mapPass=new Y3(N.x,N.y,{format:C2,type:_3});else if(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)A.mapPass.setSize(A.map.width,A.map.height);G.uniforms.shadow_pass.value=A.map.depthTexture,G.uniforms.resolution.value.set(A.map.width,A.map.height),G.uniforms.radius.value=A.radius,D.setRenderTarget(A.mapPass),D.clear(),D.renderBufferDirect(H,null,P,G,R,null),C.uniforms.shadow_pass.value=A.mapPass.texture,C.uniforms.resolution.value.set(A.map.width,A.map.height),C.uniforms.radius.value=A.radius,D.setRenderTarget(A.map),D.clear(),D.renderBufferDirect(H,null,P,C,R,null)}function F(A,H,P,w){let j=null,I=P.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(I!==void 0)j=I;else if(j=P.isPointLight===!0?L:J,D.localClippingEnabled&&H.clipShadows===!0&&Array.isArray(H.clippingPlanes)&&H.clippingPlanes.length!==0||H.displacementMap&&H.displacementScale!==0||H.alphaMap&&H.alphaTest>0||H.map&&H.alphaTest>0||H.alphaToCoverage===!0){let T=j.uuid,_=H.uuid,k=E[T];if(k===void 0)k={},E[T]=k;let z=k[_];if(z===void 0)z=j.clone(),k[_]=z,H.addEventListener("dispose",V);j=z}if(j.visible=H.visible,j.wireframe=H.wireframe,w===N0)j.side=H.shadowSide!==null?H.shadowSide:H.side;else j.side=H.shadowSide!==null?H.shadowSide:W[H.side];if(j.alphaMap=H.alphaMap,j.alphaTest=H.alphaToCoverage===!0?0.5:H.alphaTest,j.map=H.map,j.clipShadows=H.clipShadows,j.clippingPlanes=H.clippingPlanes,j.clipIntersection=H.clipIntersection,j.displacementMap=H.displacementMap,j.displacementScale=H.displacementScale,j.displacementBias=H.displacementBias,j.wireframeLinewidth=H.wireframeLinewidth,j.linewidth=H.linewidth,P.isPointLight===!0&&j.isMeshDistanceMaterial===!0){let T=D.properties.get(j);T.light=P}return j}function B(A,H,P,w,j,I){if(A.visible===!1)return;if(A.layers.test(j)&&(A.isMesh||A.isLine||A.isPoints)){if((A.castShadow||A.receiveShadow&&I===N0)&&(!A.frustumCulled||A.intersectsFrustum(X))){A.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,A.matrixWorld);let k=$.update(A),z=A.material;if(Array.isArray(z)){let f=k.groups;for(let p=0,a=f.length;p<a;p++){let g=f[p],i=z[g.materialIndex];if(i&&i.visible){let d=F(A,i,w,I);A.onBeforeShadow(D,A,H,P,k,d,g),D.renderBufferDirect(P,null,k,d,A,g),A.onAfterShadow(D,A,H,P,k,d,g)}}}else if(z.visible){let f=F(A,z,w,I);A.onBeforeShadow(D,A,H,P,k,f,null),D.renderBufferDirect(P,null,k,f,A,null),A.onAfterShadow(D,A,H,P,k,f,null)}}}let _=A.children;for(let k=0,z=_.length;k<z;k++)B(_[k],H,P,w,j,I)}function V(A){A.target.removeEventListener("dispose",V);for(let P in E){let w=E[P],j=A.target.uuid;if(j in w)w[j].dispose(),delete w[j]}}}function OE(D,$){function Y(){let m=!1,M6=new d7,Y6=null,X6=new d7(0,0,0,0);return{setMask:function(w6){if(Y6!==w6&&!m)D.colorMask(w6,w6,w6,w6),Y6=w6},setLocked:function(w6){m=w6},setClear:function(w6,v6,p6,l6,x6){if(x6===!0)w6*=l6,v6*=l6,p6*=l6;if(M6.set(w6,v6,p6,l6),X6.equals(M6)===!1)D.clearColor(w6,v6,p6,l6),X6.copy(M6)},reset:function(){m=!1,Y6=null,X6.set(-1,0,0,0)}}}function X(){let m=!1,M6=!1,Y6=null,X6=null,w6=null;return{setReversed:function(v6){if(M6!==v6){let p6=$.get("EXT_clip_control");if(v6)p6.clipControlEXT(p6.LOWER_LEFT_EXT,p6.ZERO_TO_ONE_EXT);else p6.clipControlEXT(p6.LOWER_LEFT_EXT,p6.NEGATIVE_ONE_TO_ONE_EXT);M6=v6;let l6=w6;w6=null,this.setClear(l6)}},getReversed:function(){return M6},setTest:function(v6){if(v6)O6(D.DEPTH_TEST);else b6(D.DEPTH_TEST)},setMask:function(v6){if(Y6!==v6&&!m)D.depthMask(v6),Y6=v6},setFunc:function(v6){if(M6)v6=bN[v6];if(X6!==v6){switch(v6){case LN:D.depthFunc(D.NEVER);break;case EN:D.depthFunc(D.ALWAYS);break;case GN:D.depthFunc(D.LESS);break;case H$:D.depthFunc(D.LEQUAL);break;case WN:D.depthFunc(D.EQUAL);break;case QN:D.depthFunc(D.GEQUAL);break;case ZN:D.depthFunc(D.GREATER);break;case HN:D.depthFunc(D.NOTEQUAL);break;default:D.depthFunc(D.LEQUAL)}X6=v6}},setLocked:function(v6){m=v6},setClear:function(v6){if(w6!==v6){if(w6=v6,M6)v6=1-v6;D.clearDepth(v6)}},reset:function(){m=!1,Y6=null,X6=null,w6=null,M6=!1}}}function N(){let m=!1,M6=null,Y6=null,X6=null,w6=null,v6=null,p6=null,l6=null,x6=null;return{setTest:function(e){if(!m)if(e)O6(D.STENCIL_TEST);else b6(D.STENCIL_TEST)},setMask:function(e){if(M6!==e&&!m)D.stencilMask(e),M6=e},setFunc:function(e,f6,W6){if(Y6!==e||X6!==f6||w6!==W6)D.stencilFunc(e,f6,W6),Y6=e,X6=f6,w6=W6},setOp:function(e,f6,W6){if(v6!==e||p6!==f6||l6!==W6)D.stencilOp(e,f6,W6),v6=e,p6=f6,l6=W6},setLocked:function(e){m=e},setClear:function(e){if(x6!==e)D.clearStencil(e),x6=e},reset:function(){m=!1,M6=null,Y6=null,X6=null,w6=null,v6=null,p6=null,l6=null,x6=null}}}let K=new Y,M=new X,J=new N,L={},E=new WeakMap,U={},W={},G={},C=new WeakMap,O=[],R=null,Q=!1,Z=null,q=null,F=null,B=null,V=null,A=null,H=null,P=new E7(0,0,0),w=0,j=!1,I=null,T=null,_=null,k=null,z=null,f=D.getParameter(D.MAX_COMBINED_TEXTURE_IMAGE_UNITS),p=!1,a=0,g=D.getParameter(D.VERSION);if(g.indexOf("WebGL")!==-1)a=parseFloat(/^WebGL (\d)/.exec(g)[1]),p=a>=1;else if(g.indexOf("OpenGL ES")!==-1)a=parseFloat(/^OpenGL ES (\d)/.exec(g)[1]),p=a>=2;let i=null,d={},u=D.getParameter(D.SCISSOR_BOX),b=D.getParameter(D.VIEWPORT),n=new d7().fromArray(u),x=new d7().fromArray(b);function G6(m,M6,Y6,X6){let w6=new Uint8Array(4),v6=D.createTexture();D.bindTexture(m,v6),D.texParameteri(m,D.TEXTURE_MIN_FILTER,D.NEAREST),D.texParameteri(m,D.TEXTURE_MAG_FILTER,D.NEAREST);for(let p6=0;p6<Y6;p6++)if(m===D.TEXTURE_3D||m===D.TEXTURE_2D_ARRAY)D.texImage3D(M6,0,D.RGBA,1,1,X6,0,D.RGBA,D.UNSIGNED_BYTE,w6);else D.texImage2D(M6+p6,0,D.RGBA,1,1,0,D.RGBA,D.UNSIGNED_BYTE,w6);return v6}let A6={};A6[D.TEXTURE_2D]=G6(D.TEXTURE_2D,D.TEXTURE_2D,1),A6[D.TEXTURE_CUBE_MAP]=G6(D.TEXTURE_CUBE_MAP,D.TEXTURE_CUBE_MAP_POSITIVE_X,6),A6[D.TEXTURE_2D_ARRAY]=G6(D.TEXTURE_2D_ARRAY,D.TEXTURE_2D_ARRAY,1,1),A6[D.TEXTURE_3D]=G6(D.TEXTURE_3D,D.TEXTURE_3D,1,1),K.setClear(0,0,0,1),M.setClear(1),J.setClear(0),O6(D.DEPTH_TEST),M.setFunc(H$),E6(!1),r(G$),O6(D.CULL_FACE),l(W5);function O6(m){if(U[m]!==!0)D.enable(m),U[m]=!0}function b6(m){if(U[m]!==!1)D.disable(m),U[m]=!1}function _6(m,M6){if(G[m]!==M6){if(D.bindFramebuffer(m,M6),G[m]=M6,m===D.DRAW_FRAMEBUFFER)G[D.FRAMEBUFFER]=M6;if(m===D.FRAMEBUFFER)G[D.DRAW_FRAMEBUFFER]=M6;return!0}return!1}function c6(m,M6){let Y6=O,X6=!1;if(m){if(Y6=C.get(M6),Y6===void 0)Y6=[],C.set(M6,Y6);let w6=m.textures;if(Y6.length!==w6.length||Y6[0]!==D.COLOR_ATTACHMENT0){for(let v6=0,p6=w6.length;v6<p6;v6++)Y6[v6]=D.COLOR_ATTACHMENT0+v6;Y6.length=w6.length,X6=!0}}else if(Y6[0]!==D.BACK)Y6[0]=D.BACK,X6=!0;if(X6)D.drawBuffers(Y6)}function y6(m){if(R!==m)return D.useProgram(m),R=m,!0;return!1}let m6={[i5]:D.FUNC_ADD,[cX]:D.FUNC_SUBTRACT,[nX]:D.FUNC_REVERSE_SUBTRACT};m6[iX]=D.MIN,m6[sX]=D.MAX;let g6={[oX]:D.ZERO,[D5]:D.ONE,[aX]:D.SRC_COLOR,[tX]:D.SRC_ALPHA,[XN]:D.SRC_ALPHA_SATURATE,[$N]:D.DST_COLOR,[eX]:D.DST_ALPHA,[rX]:D.ONE_MINUS_SRC_COLOR,[S5]:D.ONE_MINUS_SRC_ALPHA,[YN]:D.ONE_MINUS_DST_COLOR,[DN]:D.ONE_MINUS_DST_ALPHA,[NN]:D.CONSTANT_COLOR,[KN]:D.ONE_MINUS_CONSTANT_COLOR,[MN]:D.CONSTANT_ALPHA,[JN]:D.ONE_MINUS_CONSTANT_ALPHA};function l(m,M6,Y6,X6,w6,v6,p6,l6,x6,e){if(m===W5){if(Q===!0)b6(D.BLEND),Q=!1;return}if(Q===!1)O6(D.BLEND),Q=!0;if(m!==z5){if(m!==Z||e!==j){if(q!==i5||V!==i5)D.blendEquation(D.FUNC_ADD),q=i5,V=i5;if(e)switch(m){case y0:D.blendFuncSeparate(D.ONE,D.ONE_MINUS_SRC_ALPHA,D.ONE,D.ONE_MINUS_SRC_ALPHA);break;case W$:D.blendFunc(D.ONE,D.ONE);break;case Q$:D.blendFuncSeparate(D.ZERO,D.ONE_MINUS_SRC_COLOR,D.ZERO,D.ONE);break;case Z$:D.blendFuncSeparate(D.DST_COLOR,D.ONE_MINUS_SRC_ALPHA,D.ZERO,D.ONE);break;default:U7("WebGLState: Invalid blending: ",m);break}else switch(m){case y0:D.blendFuncSeparate(D.SRC_ALPHA,D.ONE_MINUS_SRC_ALPHA,D.ONE,D.ONE_MINUS_SRC_ALPHA);break;case W$:D.blendFuncSeparate(D.SRC_ALPHA,D.ONE,D.ONE,D.ONE);break;case Q$:U7("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Z$:U7("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:U7("WebGLState: Invalid blending: ",m);break}F=null,B=null,A=null,H=null,P.set(0,0,0),w=0,Z=m,j=e}return}if(w6=w6||M6,v6=v6||Y6,p6=p6||X6,M6!==q||w6!==V)D.blendEquationSeparate(m6[M6],m6[w6]),q=M6,V=w6;if(Y6!==F||X6!==B||v6!==A||p6!==H)D.blendFuncSeparate(g6[Y6],g6[X6],g6[v6],g6[p6]),F=Y6,B=X6,A=v6,H=p6;if(l6.equals(P)===!1||x6!==w)D.blendColor(l6.r,l6.g,l6.b,x6),P.copy(l6),w=x6;Z=m,j=!1}function $6(m,M6){m.side===W3?b6(D.CULL_FACE):O6(D.CULL_FACE);let Y6=m.side===w3;if(M6)Y6=!Y6;E6(Y6),m.blending===y0&&m.transparent===!1?l(W5):l(m.blending,m.blendEquation,m.blendSrc,m.blendDst,m.blendEquationAlpha,m.blendSrcAlpha,m.blendDstAlpha,m.blendColor,m.blendAlpha,m.premultipliedAlpha),M.setFunc(m.depthFunc),M.setTest(m.depthTest),M.setMask(m.depthWrite),K.setMask(m.colorWrite);let X6=m.stencilWrite;if(J.setTest(X6),X6)J.setMask(m.stencilWriteMask),J.setFunc(m.stencilFunc,m.stencilRef,m.stencilFuncMask),J.setOp(m.stencilFail,m.stencilZFail,m.stencilZPass);R6(m.polygonOffset,m.polygonOffsetFactor,m.polygonOffsetUnits),m.alphaToCoverage===!0?O6(D.SAMPLE_ALPHA_TO_COVERAGE):b6(D.SAMPLE_ALPHA_TO_COVERAGE)}function E6(m){if(I!==m){if(m)D.frontFace(D.CW);else D.frontFace(D.CCW);I=m}}function r(m){if(m!==uX){if(O6(D.CULL_FACE),m!==T)if(m===G$)D.cullFace(D.BACK);else if(m===lX)D.cullFace(D.FRONT);else D.cullFace(D.FRONT_AND_BACK)}else b6(D.CULL_FACE);T=m}function q6(m){if(m!==_){if(p)D.lineWidth(m);_=m}}function R6(m,M6,Y6){if(m){if(O6(D.POLYGON_OFFSET_FILL),k!==M6||z!==Y6){if(k=M6,z=Y6,M.getReversed())M6=-M6,Y6=-Y6;D.polygonOffset(M6,Y6)}}else b6(D.POLYGON_OFFSET_FILL)}function s(m){if(m)O6(D.SCISSOR_TEST);else b6(D.SCISSOR_TEST)}function K6(m){if(m===void 0)m=D.TEXTURE0+f-1;if(i!==m)D.activeTexture(m),i=m}function y(m,M6,Y6){if(Y6===void 0)if(i===null)Y6=D.TEXTURE0+f-1;else Y6=i;let X6=d[Y6];if(X6===void 0)X6={type:void 0,texture:void 0},d[Y6]=X6;if(X6.type!==m||X6.texture!==M6){if(i!==Y6)D.activeTexture(Y6),i=Y6;D.bindTexture(m,M6||A6[m]),X6.type=m,X6.texture=M6}}function Z6(){let m=d[i];if(m!==void 0&&m.type!==void 0)D.bindTexture(m.type,null),m.type=void 0,m.texture=void 0}function F6(){try{D.compressedTexImage2D(...arguments)}catch(m){U7("WebGLState:",m)}}function h6(){try{D.compressedTexImage3D(...arguments)}catch(m){U7("WebGLState:",m)}}function D6(){try{D.texSubImage2D(...arguments)}catch(m){U7("WebGLState:",m)}}function P6(){try{D.texSubImage3D(...arguments)}catch(m){U7("WebGLState:",m)}}function H6(){try{D.compressedTexSubImage2D(...arguments)}catch(m){U7("WebGLState:",m)}}function u6(){try{D.compressedTexSubImage3D(...arguments)}catch(m){U7("WebGLState:",m)}}function j6(){try{D.texStorage2D(...arguments)}catch(m){U7("WebGLState:",m)}}function v(){try{D.texStorage3D(...arguments)}catch(m){U7("WebGLState:",m)}}function S(){try{D.texImage2D(...arguments)}catch(m){U7("WebGLState:",m)}}function t(){try{D.texImage3D(...arguments)}catch(m){U7("WebGLState:",m)}}function U6(m){if(W[m]!==void 0)return W[m];else return D.getParameter(m)}function L6(m,M6){if(W[m]!==M6)D.pixelStorei(m,M6),W[m]=M6}function I6(m){if(n.equals(m)===!1)D.scissor(m.x,m.y,m.z,m.w),n.copy(m)}function V6(m){if(x.equals(m)===!1)D.viewport(m.x,m.y,m.z,m.w),x.copy(m)}function J6(m,M6){let Y6=E.get(M6);if(Y6===void 0)Y6=new WeakMap,E.set(M6,Y6);let X6=Y6.get(m);if(X6===void 0)X6=D.getUniformBlockIndex(M6,m.name),D.uniformBlockBinding(M6,X6,X6),Y6.set(m,X6)}function o(m,M6,Y6){let w6=E.get(M6).get(m);if(L[w6]!==Y6)D.bindBufferBase(D.UNIFORM_BUFFER,w6,Y6),L[w6]=Y6}function Q6(){D.disable(D.BLEND),D.disable(D.CULL_FACE),D.disable(D.DEPTH_TEST),D.disable(D.POLYGON_OFFSET_FILL),D.disable(D.SCISSOR_TEST),D.disable(D.STENCIL_TEST),D.disable(D.SAMPLE_ALPHA_TO_COVERAGE),D.blendEquation(D.FUNC_ADD),D.blendFunc(D.ONE,D.ZERO),D.blendFuncSeparate(D.ONE,D.ZERO,D.ONE,D.ZERO),D.blendColor(0,0,0,0),D.colorMask(!0,!0,!0,!0),D.clearColor(0,0,0,0),D.depthMask(!0),D.depthFunc(D.LESS),M.setReversed(!1),D.clearDepth(1),D.stencilMask(4294967295),D.stencilFunc(D.ALWAYS,0,4294967295),D.stencilOp(D.KEEP,D.KEEP,D.KEEP),D.clearStencil(0),D.cullFace(D.BACK),D.frontFace(D.CCW),D.polygonOffset(0,0),D.activeTexture(D.TEXTURE0),D.bindFramebuffer(D.FRAMEBUFFER,null),D.bindFramebuffer(D.DRAW_FRAMEBUFFER,null),D.bindFramebuffer(D.READ_FRAMEBUFFER,null),D.useProgram(null),D.lineWidth(1),D.scissor(0,0,D.canvas.width,D.canvas.height),D.viewport(0,0,D.canvas.width,D.canvas.height),D.pixelStorei(D.PACK_ALIGNMENT,4),D.pixelStorei(D.UNPACK_ALIGNMENT,4),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,!1),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),D.pixelStorei(D.UNPACK_COLORSPACE_CONVERSION_WEBGL,D.BROWSER_DEFAULT_WEBGL),D.pixelStorei(D.PACK_ROW_LENGTH,0),D.pixelStorei(D.PACK_SKIP_PIXELS,0),D.pixelStorei(D.PACK_SKIP_ROWS,0),D.pixelStorei(D.UNPACK_ROW_LENGTH,0),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,0),D.pixelStorei(D.UNPACK_SKIP_PIXELS,0),D.pixelStorei(D.UNPACK_SKIP_ROWS,0),D.pixelStorei(D.UNPACK_SKIP_IMAGES,0),U={},W={},i=null,d={},G={},L={},C=new WeakMap,O=[],R=null,Q=!1,Z=null,q=null,F=null,B=null,V=null,A=null,H=null,P=new E7(0,0,0),w=0,j=!1,I=null,T=null,_=null,k=null,z=null,n.set(0,0,D.canvas.width,D.canvas.height),x.set(0,0,D.canvas.width,D.canvas.height),K.reset(),M.reset(),J.reset()}return{buffers:{color:K,depth:M,stencil:J},enable:O6,disable:b6,bindFramebuffer:_6,drawBuffers:c6,useProgram:y6,setBlending:l,setMaterial:$6,setFlipSided:E6,setCullFace:r,setLineWidth:q6,setPolygonOffset:R6,setScissorTest:s,activeTexture:K6,bindTexture:y,unbindTexture:Z6,compressedTexImage2D:F6,compressedTexImage3D:h6,texImage2D:S,texImage3D:t,pixelStorei:L6,getParameter:U6,updateUBOMapping:J6,uniformBlockBinding:o,texStorage2D:j6,texStorage3D:v,texSubImage2D:D6,texSubImage3D:P6,compressedTexSubImage2D:H6,compressedTexSubImage3D:u6,scissor:I6,viewport:V6,reset:Q6}}function qE(D,$,Y,X,N,K,M){let J=$.has("WEBGL_multisampled_render_to_texture")?$.get("WEBGL_multisampled_render_to_texture"):null,L=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),E=new C7,U=new WeakMap,W=new Set,G,C=new WeakMap,O=new Set,R=new FinalizationRegistry((v)=>O.delete(v)),Q=!1;try{Q=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(v){}function Z(v,S){return Q?new OffscreenCanvas(v,S):v0("canvas")}function q(v,S,t){let U6=1,L6=j6(v);if(L6.width>t||L6.height>t)U6=t/Math.max(L6.width,L6.height);if(U6<1)if(typeof HTMLImageElement<"u"&&v instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&v instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&v instanceof ImageBitmap||typeof VideoFrame<"u"&&v instanceof VideoFrame){let I6=Math.floor(U6*L6.width),V6=Math.floor(U6*L6.height);if(G===void 0)G=Z(I6,V6);let J6=S?Z(I6,V6):G;return J6.width=I6,J6.height=V6,J6.getContext("2d").drawImage(v,0,0,I6,V6),Q7("WebGLRenderer: Texture has been resized from ("+L6.width+"x"+L6.height+") to ("+I6+"x"+V6+")."),J6}else{if("data"in v)Q7("WebGLRenderer: Image in DataTexture is too big ("+L6.width+"x"+L6.height+").");return v}return v}function F(v){return v.generateMipmaps}function B(v){D.generateMipmap(v)}function V(v){if(v.isWebGLCubeRenderTarget)return D.TEXTURE_CUBE_MAP;if(v.isWebGL3DRenderTarget)return D.TEXTURE_3D;if(v.isWebGLArrayRenderTarget||v.isCompressedArrayTexture)return D.TEXTURE_2D_ARRAY;return D.TEXTURE_2D}function A(v,S,t,U6,L6,I6=!1){if(v!==null){if(D[v]!==void 0)return D[v];Q7("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+v+"'")}let V6;if(U6){if(V6=$.get("EXT_texture_norm16"),!V6)Q7("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let J6=S;if(S===D.RED){if(t===D.FLOAT)J6=D.R32F;if(t===D.HALF_FLOAT)J6=D.R16F;if(t===D.UNSIGNED_BYTE)J6=D.R8;if(t===D.UNSIGNED_SHORT&&V6)J6=V6.R16_EXT;if(t===D.SHORT&&V6)J6=V6.R16_SNORM_EXT}if(S===D.RED_INTEGER){if(t===D.UNSIGNED_BYTE)J6=D.R8UI;if(t===D.UNSIGNED_SHORT)J6=D.R16UI;if(t===D.UNSIGNED_INT)J6=D.R32UI;if(t===D.BYTE)J6=D.R8I;if(t===D.SHORT)J6=D.R16I;if(t===D.INT)J6=D.R32I}if(S===D.RG){if(t===D.FLOAT)J6=D.RG32F;if(t===D.HALF_FLOAT)J6=D.RG16F;if(t===D.UNSIGNED_BYTE)J6=D.RG8;if(t===D.UNSIGNED_SHORT&&V6)J6=V6.RG16_EXT;if(t===D.SHORT&&V6)J6=V6.RG16_SNORM_EXT}if(S===D.RG_INTEGER){if(t===D.UNSIGNED_BYTE)J6=D.RG8UI;if(t===D.UNSIGNED_SHORT)J6=D.RG16UI;if(t===D.UNSIGNED_INT)J6=D.RG32UI;if(t===D.BYTE)J6=D.RG8I;if(t===D.SHORT)J6=D.RG16I;if(t===D.INT)J6=D.RG32I}if(S===D.RGB_INTEGER){if(t===D.UNSIGNED_BYTE)J6=D.RGB8UI;if(t===D.UNSIGNED_SHORT)J6=D.RGB16UI;if(t===D.UNSIGNED_INT)J6=D.RGB32UI;if(t===D.BYTE)J6=D.RGB8I;if(t===D.SHORT)J6=D.RGB16I;if(t===D.INT)J6=D.RGB32I}if(S===D.RGBA_INTEGER){if(t===D.UNSIGNED_BYTE)J6=D.RGBA8UI;if(t===D.UNSIGNED_SHORT)J6=D.RGBA16UI;if(t===D.UNSIGNED_INT)J6=D.RGBA32UI;if(t===D.BYTE)J6=D.RGBA8I;if(t===D.SHORT)J6=D.RGBA16I;if(t===D.INT)J6=D.RGBA32I}if(S===D.RGB){if(t===D.UNSIGNED_SHORT&&V6)J6=V6.RGB16_EXT;if(t===D.SHORT&&V6)J6=V6.RGB16_SNORM_EXT;if(t===D.UNSIGNED_INT_5_9_9_9_REV)J6=D.RGB9_E5;if(t===D.UNSIGNED_INT_10F_11F_11F_REV)J6=D.R11F_G11F_B10F}if(S===D.RGBA){let o=I6?NY:y7.getTransfer(L6);if(t===D.FLOAT)J6=D.RGBA32F;if(t===D.HALF_FLOAT)J6=D.RGBA16F;if(t===D.UNSIGNED_BYTE)J6=o===s7?D.SRGB8_ALPHA8:D.RGBA8;if(t===D.UNSIGNED_SHORT&&V6)J6=V6.RGBA16_EXT;if(t===D.SHORT&&V6)J6=V6.RGBA16_SNORM_EXT;if(t===D.UNSIGNED_SHORT_4_4_4_4)J6=D.RGBA4;if(t===D.UNSIGNED_SHORT_5_5_5_1)J6=D.RGB5_A1}if(J6===D.R16F||J6===D.R32F||J6===D.RG16F||J6===D.RG32F||J6===D.RGBA16F||J6===D.RGBA32F)$.get("EXT_color_buffer_float");return J6}function H(v,S){let t;if(v){if(S===null||S===o5||S===U2)t=D.DEPTH24_STENCIL8;else if(S===Z5)t=D.DEPTH32F_STENCIL8;else if(S===m0)t=D.DEPTH24_STENCIL8,Q7("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(S===null||S===o5||S===U2)t=D.DEPTH_COMPONENT24;else if(S===Z5)t=D.DEPTH_COMPONENT32F;else if(S===m0)t=D.DEPTH_COMPONENT16;return t}function P(v,S){if(F(v)===!0||v.isFramebufferTexture&&v.minFilter!==Q5&&v.minFilter!==r7)return Math.log2(Math.max(S.width,S.height))+1;else if(v.mipmaps.length>0)return v.mipmaps.length;else if(v.isCompressedTexture&&Array.isArray(v.image))return S.mipmaps.length;else return 1}function w(v){let S=new WeakRef(v);X.get(v).__ref=S,O.add(S),R.register(v,S,S)}function j(v){let S=X.get(v).__ref;if(S===void 0)return;O.delete(S),R.unregister(S)}function I(v){_(v.target)}function T(v){k(v.target)}function _(v){if(v.removeEventListener("dispose",I),j(v),f(v),v.isVideoTexture)U.delete(v);if(v.isHTMLTexture)W.delete(v)}function k(v){v.removeEventListener("dispose",T),j(v),a(v)}function z(){for(let v of O){let S=v.deref();if(S===void 0)continue;if(S.isRenderTarget===!0)k(S);else _(S)}O.clear(),W.clear()}function f(v){let S=X.get(v);if(S.__webglInit===void 0)return;let t=v.source,U6=C.get(t);if(U6){let L6=U6[S.__cacheKey];if(L6.usedTimes--,L6.usedTimes===0)p(v);if(Object.keys(U6).length===0)C.delete(t)}X.remove(v)}function p(v){let S=X.get(v);D.deleteTexture(S.__webglTexture);let t=v.source,U6=C.get(t);delete U6[S.__cacheKey],M.memory.textures--}function a(v){let S=X.get(v);if(S.__depthDisposeCallback)S.__depthDisposeCallback();let t=v.depthTexture;if(t&&t.renderTarget===v)_(t);if(v.isWebGLCubeRenderTarget)for(let L6=0;L6<6;L6++){if(Array.isArray(S.__webglFramebuffer[L6]))for(let I6=0;I6<S.__webglFramebuffer[L6].length;I6++)D.deleteFramebuffer(S.__webglFramebuffer[L6][I6]);else D.deleteFramebuffer(S.__webglFramebuffer[L6]);if(S.__webglDepthbuffer)D.deleteRenderbuffer(S.__webglDepthbuffer[L6])}else{if(Array.isArray(S.__webglFramebuffer))for(let L6=0;L6<S.__webglFramebuffer.length;L6++)D.deleteFramebuffer(S.__webglFramebuffer[L6]);else D.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer)D.deleteRenderbuffer(S.__webglDepthbuffer);if(S.__webglMultisampledFramebuffer)D.deleteFramebuffer(S.__webglMultisampledFramebuffer);if(S.__webglColorRenderbuffer){for(let L6=0;L6<S.__webglColorRenderbuffer.length;L6++)if(S.__webglColorRenderbuffer[L6])D.deleteRenderbuffer(S.__webglColorRenderbuffer[L6])}if(S.__webglDepthRenderbuffer)D.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let U6=v.textures;for(let L6=0,I6=U6.length;L6<I6;L6++){let V6=X.get(U6[L6]);if(V6.__webglTexture)D.deleteTexture(V6.__webglTexture),M.memory.textures--;X.remove(U6[L6])}X.remove(v)}let g=0;function i(){g=0}function d(){return g}function u(v){g=v}function b(){let v=g;if(v>=N.maxTextures)Q7("WebGLTextures: Trying to use "+(v+1)+" texture units while this GPU supports only "+N.maxTextures);return g+=1,v}function n(v){let S=[];return S.push(v.wrapS),S.push(v.wrapT),S.push(v.wrapR||0),S.push(v.magFilter),S.push(v.minFilter),S.push(v.anisotropy),S.push(v.internalFormat),S.push(v.format),S.push(v.type),S.push(v.generateMipmaps),S.push(v.mipmapsAutoUpdate),S.push(v.premultiplyAlpha),S.push(v.flipY),S.push(v.unpackAlignment),S.push(v.colorSpace),S.join()}function x(v,S){let t=X.get(v);if(v.isVideoTexture)H6(v);if(v.isRenderTargetTexture===!1&&v.isExternalTexture!==!0&&v.version>0&&t.__version!==v.version){let U6=v.image;if(U6===null)Q7("WebGLRenderer: Texture marked for update but no image data found.");else if(U6.complete===!1)Q7("WebGLRenderer: Texture marked for update but image is incomplete");else{$6(t,v,S);return}}else if(v.isExternalTexture)t.__webglTexture=v.sourceTexture?v.sourceTexture:null;Y.bindTexture(D.TEXTURE_2D,t.__webglTexture,D.TEXTURE0+S)}function G6(v,S){let t=X.get(v);if(v.isRenderTargetTexture===!1&&v.version>0&&t.__version!==v.version){$6(t,v,S);return}else if(v.isExternalTexture)t.__webglTexture=v.sourceTexture?v.sourceTexture:null;Y.bindTexture(D.TEXTURE_2D_ARRAY,t.__webglTexture,D.TEXTURE0+S)}function A6(v,S){let t=X.get(v);if(v.isRenderTargetTexture===!1&&v.version>0&&t.__version!==v.version){$6(t,v,S);return}Y.bindTexture(D.TEXTURE_3D,t.__webglTexture,D.TEXTURE0+S)}function O6(v,S){let t=X.get(v);if(v.version>0&&t.__version!==v.version){E6(t,v,S);return}Y.bindTexture(D.TEXTURE_CUBE_MAP,t.__webglTexture,D.TEXTURE0+S)}let b6={[s5]:D.REPEAT,[w5]:D.CLAMP_TO_EDGE,[FN]:D.MIRRORED_REPEAT},_6={[Q5]:D.NEAREST,[ON]:D.NEAREST_MIPMAP_NEAREST,[g0]:D.NEAREST_MIPMAP_LINEAR,[r7]:D.LINEAR,[mD]:D.LINEAR_MIPMAP_NEAREST,[j3]:D.LINEAR_MIPMAP_LINEAR},c6={[TN]:D.NEVER,[JY]:D.ALWAYS,[zN]:D.LESS,[KY]:D.LEQUAL,[SN]:D.EQUAL,[MY]:D.GEQUAL,[wN]:D.GREATER,[jN]:D.NOTEQUAL};function y6(v,S){if(S.type===Z5&&$.has("OES_texture_float_linear")===!1&&(S.magFilter===r7||S.magFilter===mD||S.magFilter===g0||S.magFilter===j3||S.minFilter===r7||S.minFilter===mD||S.minFilter===g0||S.minFilter===j3))Q7("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(D.texParameteri(v,D.TEXTURE_WRAP_S,b6[S.wrapS]),D.texParameteri(v,D.TEXTURE_WRAP_T,b6[S.wrapT]),v===D.TEXTURE_3D||v===D.TEXTURE_2D_ARRAY)D.texParameteri(v,D.TEXTURE_WRAP_R,b6[S.wrapR]);if(D.texParameteri(v,D.TEXTURE_MAG_FILTER,_6[S.magFilter]),D.texParameteri(v,D.TEXTURE_MIN_FILTER,_6[S.minFilter]),S.compareFunction)D.texParameteri(v,D.TEXTURE_COMPARE_MODE,D.COMPARE_REF_TO_TEXTURE),D.texParameteri(v,D.TEXTURE_COMPARE_FUNC,c6[S.compareFunction]);if($.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Q5)return;if(S.minFilter!==g0&&S.minFilter!==j3)return;if(S.type===Z5&&$.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||X.get(S).__currentAnisotropy){let t=$.get("EXT_texture_filter_anisotropic");D.texParameterf(v,t.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,N.getMaxAnisotropy())),X.get(S).__currentAnisotropy=S.anisotropy}}}function m6(v,S){let t=!1;if(v.__webglInit===void 0)v.__webglInit=!0,S.addEventListener("dispose",I),w(S);let U6=S.source,L6=C.get(U6);if(L6===void 0)L6={},C.set(U6,L6);let I6=n(S);if(I6!==v.__cacheKey){if(L6[I6]===void 0)L6[I6]={texture:D.createTexture(),usedTimes:0},M.memory.textures++,t=!0;L6[I6].usedTimes++;let V6=L6[v.__cacheKey];if(V6!==void 0){if(L6[v.__cacheKey].usedTimes--,V6.usedTimes===0)p(S)}v.__cacheKey=I6,v.__webglTexture=L6[I6].texture}return t}function g6(v,S,t){return Math.floor(Math.floor(v/t)/S)}function l(v,S,t,U6){let I6=v.updateRanges;if(I6.length===0)Y.texSubImage2D(D.TEXTURE_2D,0,0,0,S.width,S.height,t,U6,S.data);else{I6.sort((m,M6)=>m.start-M6.start);let V6=0;for(let m=1;m<I6.length;m++){let M6=I6[V6],Y6=I6[m],X6=M6.start+M6.count,w6=g6(Y6.start,S.width,4),v6=g6(M6.start,S.width,4);if(Y6.start<=X6+1&&w6===v6&&g6(Y6.start+Y6.count-1,S.width,4)===w6)M6.count=Math.max(M6.count,Y6.start+Y6.count-M6.start);else++V6,I6[V6]=Y6}I6.length=V6+1;let J6=Y.getParameter(D.UNPACK_ROW_LENGTH),o=Y.getParameter(D.UNPACK_SKIP_PIXELS),Q6=Y.getParameter(D.UNPACK_SKIP_ROWS);Y.pixelStorei(D.UNPACK_ROW_LENGTH,S.width);for(let m=0,M6=I6.length;m<M6;m++){let Y6=I6[m],X6=Math.floor(Y6.start/4),w6=Math.ceil(Y6.count/4),v6=X6%S.width,p6=Math.floor(X6/S.width),l6=w6,x6=1;Y.pixelStorei(D.UNPACK_SKIP_PIXELS,v6),Y.pixelStorei(D.UNPACK_SKIP_ROWS,p6),Y.texSubImage2D(D.TEXTURE_2D,0,v6,p6,l6,1,t,U6,S.data)}v.clearUpdateRanges(),Y.pixelStorei(D.UNPACK_ROW_LENGTH,J6),Y.pixelStorei(D.UNPACK_SKIP_PIXELS,o),Y.pixelStorei(D.UNPACK_SKIP_ROWS,Q6)}}function $6(v,S,t){let U6=D.TEXTURE_2D;if(S.isDataArrayTexture||S.isCompressedArrayTexture)U6=D.TEXTURE_2D_ARRAY;if(S.isData3DTexture)U6=D.TEXTURE_3D;let L6=m6(v,S),I6=S.source;Y.bindTexture(U6,v.__webglTexture,D.TEXTURE0+t);let V6=X.get(I6);if(I6.version!==V6.__version||L6===!0){if(Y.activeTexture(D.TEXTURE0+t),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let x6=y7.getPrimaries(y7.workingColorSpace),e=S.colorSpace===F2?null:y7.getPrimaries(S.colorSpace),f6=S.colorSpace===F2||x6===e?D.NONE:D.BROWSER_DEFAULT_WEBGL;Y.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,S.flipY),Y.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),Y.pixelStorei(D.UNPACK_COLORSPACE_CONVERSION_WEBGL,f6)}Y.pixelStorei(D.UNPACK_ALIGNMENT,S.unpackAlignment);let o=q(S.image,!1,N.maxTextureSize);o=u6(S,o);let Q6=K.convert(S.format,S.colorSpace),m=K.convert(S.type),M6=A(S.internalFormat,Q6,m,S.normalized,S.colorSpace,S.isVideoTexture);y6(U6,S);let Y6,X6=S.mipmaps,w6=S.isVideoTexture!==!0,v6=V6.__version===void 0||L6===!0,p6=I6.dataReady,l6=P(S,o);if(S.isDepthTexture){if(M6=H(S.format===a5,S.type),v6)if(w6)Y.texStorage2D(D.TEXTURE_2D,1,M6,o.width,o.height);else Y.texImage2D(D.TEXTURE_2D,0,M6,o.width,o.height,0,Q6,m,null)}else if(S.isDataTexture)if(X6.length>0){if(w6&&v6)Y.texStorage2D(D.TEXTURE_2D,l6,M6,X6[0].width,X6[0].height);for(let x6=0,e=X6.length;x6<e;x6++)if(Y6=X6[x6],w6){if(p6)Y.texSubImage2D(D.TEXTURE_2D,x6,0,0,Y6.width,Y6.height,Q6,m,Y6.data)}else Y.texImage2D(D.TEXTURE_2D,x6,M6,Y6.width,Y6.height,0,Q6,m,Y6.data);S.generateMipmaps=!1}else if(w6){if(v6)Y.texStorage2D(D.TEXTURE_2D,l6,M6,o.width,o.height);if(p6)l(S,o,Q6,m)}else Y.texImage2D(D.TEXTURE_2D,0,M6,o.width,o.height,0,Q6,m,o.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){if(w6&&v6)Y.texStorage3D(D.TEXTURE_2D_ARRAY,l6,M6,X6[0].width,X6[0].height,o.depth);for(let x6=0,e=X6.length;x6<e;x6++)if(Y6=X6[x6],S.format!==J3)if(Q6!==null)if(w6){if(p6)if(S.layerUpdates.size>0){let f6=jY(Y6.width,Y6.height,S.format,S.type);for(let W6 of S.layerUpdates){let z6=Y6.data.subarray(W6*f6/Y6.data.BYTES_PER_ELEMENT,(W6+1)*f6/Y6.data.BYTES_PER_ELEMENT);Y.compressedTexSubImage3D(D.TEXTURE_2D_ARRAY,x6,0,0,W6,Y6.width,Y6.height,1,Q6,z6)}}else Y.compressedTexSubImage3D(D.TEXTURE_2D_ARRAY,x6,0,0,0,Y6.width,Y6.height,o.depth,Q6,Y6.data)}else Y.compressedTexImage3D(D.TEXTURE_2D_ARRAY,x6,M6,Y6.width,Y6.height,o.depth,0,Y6.data,0,0);else Q7("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(w6){if(p6)Y.texSubImage3D(D.TEXTURE_2D_ARRAY,x6,0,0,0,Y6.width,Y6.height,o.depth,Q6,m,Y6.data)}else Y.texImage3D(D.TEXTURE_2D_ARRAY,x6,M6,Y6.width,Y6.height,o.depth,0,Q6,m,Y6.data);if(S.layerUpdates.size>0)S.clearLayerUpdates()}else{if(w6&&v6)Y.texStorage2D(D.TEXTURE_2D,l6,M6,X6[0].width,X6[0].height);for(let x6=0,e=X6.length;x6<e;x6++)if(Y6=X6[x6],S.format!==J3)if(Q6!==null)if(w6){if(p6)Y.compressedTexSubImage2D(D.TEXTURE_2D,x6,0,0,Y6.width,Y6.height,Q6,Y6.data)}else Y.compressedTexImage2D(D.TEXTURE_2D,x6,M6,Y6.width,Y6.height,0,Y6.data);else Q7("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(w6){if(p6)Y.texSubImage2D(D.TEXTURE_2D,x6,0,0,Y6.width,Y6.height,Q6,m,Y6.data)}else Y.texImage2D(D.TEXTURE_2D,x6,M6,Y6.width,Y6.height,0,Q6,m,Y6.data)}else if(S.isDataArrayTexture)if(w6){if(v6)Y.texStorage3D(D.TEXTURE_2D_ARRAY,l6,M6,o.width,o.height,o.depth);if(p6)if(S.layerUpdates.size>0){let x6=jY(o.width,o.height,S.format,S.type);for(let e of S.layerUpdates){let f6=o.data.subarray(e*x6/o.data.BYTES_PER_ELEMENT,(e+1)*x6/o.data.BYTES_PER_ELEMENT);Y.texSubImage3D(D.TEXTURE_2D_ARRAY,0,0,0,e,o.width,o.height,1,Q6,m,f6)}S.clearLayerUpdates()}else Y.texSubImage3D(D.TEXTURE_2D_ARRAY,0,0,0,0,o.width,o.height,o.depth,Q6,m,o.data)}else Y.texImage3D(D.TEXTURE_2D_ARRAY,0,M6,o.width,o.height,o.depth,0,Q6,m,o.data);else if(S.isData3DTexture)if(w6){if(v6)Y.texStorage3D(D.TEXTURE_3D,l6,M6,o.width,o.height,o.depth);if(p6)Y.texSubImage3D(D.TEXTURE_3D,0,0,0,0,o.width,o.height,o.depth,Q6,m,o.data)}else Y.texImage3D(D.TEXTURE_3D,0,M6,o.width,o.height,o.depth,0,Q6,m,o.data);else if(S.isFramebufferTexture){if(v6)if(w6)Y.texStorage2D(D.TEXTURE_2D,l6,M6,o.width,o.height);else{let{width:x6,height:e}=o;for(let f6=0;f6<l6;f6++)Y.texImage2D(D.TEXTURE_2D,f6,M6,x6,e,0,Q6,m,null),x6>>=1,e>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in D){let x6=D.canvas;if(!x6.hasAttribute("layoutsubtree"))x6.setAttribute("layoutsubtree","true");if(o.parentNode!==x6){x6.appendChild(o),W.add(S),x6.onpaint=(e)=>{let f6=e.changedElements;for(let W6 of W)if(f6.includes(W6.image))W6.needsUpdate=!0},x6.requestPaint();return}if(D.texElementImage2D.length===3)D.texElementImage2D(D.TEXTURE_2D,D.RGBA8,o);else{let{RGBA:f6,RGBA:W6,UNSIGNED_BYTE:z6}=D;D.texElementImage2D(D.TEXTURE_2D,0,f6,W6,z6,o)}D.texParameteri(D.TEXTURE_2D,D.TEXTURE_MIN_FILTER,D.LINEAR),D.texParameteri(D.TEXTURE_2D,D.TEXTURE_WRAP_S,D.CLAMP_TO_EDGE),D.texParameteri(D.TEXTURE_2D,D.TEXTURE_WRAP_T,D.CLAMP_TO_EDGE)}}else if(X6.length>0){if(w6&&v6){let x6=j6(X6[0]);Y.texStorage2D(D.TEXTURE_2D,l6,M6,x6.width,x6.height)}for(let x6=0,e=X6.length;x6<e;x6++)if(Y6=X6[x6],w6){if(p6)Y.texSubImage2D(D.TEXTURE_2D,x6,0,0,Q6,m,Y6)}else Y.texImage2D(D.TEXTURE_2D,x6,M6,Q6,m,Y6);S.generateMipmaps=!1}else if(w6){if(v6){let x6=j6(o);Y.texStorage2D(D.TEXTURE_2D,l6,M6,x6.width,x6.height)}if(p6)Y.texSubImage2D(D.TEXTURE_2D,0,0,0,Q6,m,o)}else Y.texImage2D(D.TEXTURE_2D,0,M6,Q6,m,o);if(F(S)&&S.mipmapsAutoUpdate===!0)B(U6);if(V6.__version=I6.version,S.onUpdate)S.onUpdate(S)}v.__version=S.version}function E6(v,S,t){if(S.image.length!==6)return;let U6=m6(v,S),L6=S.source;Y.bindTexture(D.TEXTURE_CUBE_MAP,v.__webglTexture,D.TEXTURE0+t);let I6=X.get(L6);if(L6.version!==I6.__version||U6===!0){Y.activeTexture(D.TEXTURE0+t);let V6=y7.getPrimaries(y7.workingColorSpace),J6=S.colorSpace===F2?null:y7.getPrimaries(S.colorSpace),o=S.colorSpace===F2||V6===J6?D.NONE:D.BROWSER_DEFAULT_WEBGL;Y.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,S.flipY),Y.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),Y.pixelStorei(D.UNPACK_ALIGNMENT,S.unpackAlignment),Y.pixelStorei(D.UNPACK_COLORSPACE_CONVERSION_WEBGL,o);let Q6=S.isCompressedTexture||S.image[0].isCompressedTexture,m=S.image[0]&&S.image[0].isDataTexture,M6=[];for(let W6=0;W6<6;W6++){if(!Q6&&!m)M6[W6]=q(S.image[W6],!0,N.maxCubemapSize);else M6[W6]=m?S.image[W6].image:S.image[W6];M6[W6]=u6(S,M6[W6])}let Y6=M6[0],X6=K.convert(S.format,S.colorSpace),w6=K.convert(S.type),v6=A(S.internalFormat,X6,w6,S.normalized,S.colorSpace),p6=S.isVideoTexture!==!0,l6=I6.__version===void 0||U6===!0,x6=L6.dataReady,e=P(S,Y6);y6(D.TEXTURE_CUBE_MAP,S);let f6;if(S.isDepthTexture){if(v6=H(S.format===a5,S.type),l6)if(p6)Y.texStorage2D(D.TEXTURE_CUBE_MAP,1,v6,Y6.width,Y6.height);else for(let W6=0;W6<6;W6++)Y.texImage2D(D.TEXTURE_CUBE_MAP_POSITIVE_X+W6,0,v6,Y6.width,Y6.height,0,X6,w6,null)}else if(Q6){if(p6&&l6)Y.texStorage2D(D.TEXTURE_CUBE_MAP,e,v6,Y6.width,Y6.height);for(let W6=0;W6<6;W6++){f6=M6[W6].mipmaps;for(let z6=0;z6<f6.length;z6++){let S6=f6[z6];if(S.format!==J3)if(X6!==null)if(p6){if(x6)Y.compressedTexSubImage2D(D.TEXTURE_CUBE_MAP_POSITIVE_X+W6,z6,0,0,S6.width,S6.height,X6,S6.data)}else Y.compressedTexImage2D(D.TEXTURE_CUBE_MAP_POSITIVE_X+W6,z6,v6,S6.width,S6.height,0,S6.data);else Q7("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(p6){if(x6)Y.texSubImage2D(D.TEXTURE_CUBE_MAP_POSITIVE_X+W6,z6,0,0,S6.width,S6.height,X6,w6,S6.data)}else Y.texImage2D(D.TEXTURE_CUBE_MAP_POSITIVE_X+W6,z6,v6,S6.width,S6.height,0,X6,w6,S6.data)}}}else{if(f6=S.mipmaps,p6&&l6){if(f6.length>0)e++;let W6=j6(M6[0]);Y.texStorage2D(D.TEXTURE_CUBE_MAP,e,v6,W6.width,W6.height)}for(let W6=0;W6<6;W6++)if(m){if(p6){if(x6)Y.texSubImage2D(D.TEXTURE_CUBE_MAP_POSITIVE_X+W6,0,0,0,M6[W6].width,M6[W6].height,X6,w6,M6[W6].data)}else Y.texImage2D(D.TEXTURE_CUBE_MAP_POSITIVE_X+W6,0,v6,M6[W6].width,M6[W6].height,0,X6,w6,M6[W6].data);for(let z6=0;z6<f6.length;z6++){let d6=f6[z6].image[W6].image;if(p6){if(x6)Y.texSubImage2D(D.TEXTURE_CUBE_MAP_POSITIVE_X+W6,z6+1,0,0,d6.width,d6.height,X6,w6,d6.data)}else Y.texImage2D(D.TEXTURE_CUBE_MAP_POSITIVE_X+W6,z6+1,v6,d6.width,d6.height,0,X6,w6,d6.data)}}else{if(p6){if(x6)Y.texSubImage2D(D.TEXTURE_CUBE_MAP_POSITIVE_X+W6,0,0,0,X6,w6,M6[W6])}else Y.texImage2D(D.TEXTURE_CUBE_MAP_POSITIVE_X+W6,0,v6,X6,w6,M6[W6]);for(let z6=0;z6<f6.length;z6++){let S6=f6[z6];if(p6){if(x6)Y.texSubImage2D(D.TEXTURE_CUBE_MAP_POSITIVE_X+W6,z6+1,0,0,X6,w6,S6.image[W6])}else Y.texImage2D(D.TEXTURE_CUBE_MAP_POSITIVE_X+W6,z6+1,v6,X6,w6,S6.image[W6])}}}if(F(S)&&S.mipmapsAutoUpdate===!0)B(D.TEXTURE_CUBE_MAP);if(I6.__version=L6.version,S.onUpdate)S.onUpdate(S)}v.__version=S.version}function r(v,S,t,U6,L6,I6){let V6=K.convert(t.format,t.colorSpace),J6=K.convert(t.type),o=A(t.internalFormat,V6,J6,t.normalized,t.colorSpace),Q6=X.get(S),m=X.get(t);if(m.__renderTarget=S,!Q6.__hasExternalTextures){let M6=Math.max(1,S.width>>I6),Y6=Math.max(1,S.height>>I6);if(L6===D.TEXTURE_3D||L6===D.TEXTURE_2D_ARRAY)Y.texImage3D(L6,I6,o,M6,Y6,S.depth,0,V6,J6,null);else Y.texImage2D(L6,I6,o,M6,Y6,0,V6,J6,null)}if(Y.bindFramebuffer(D.FRAMEBUFFER,v),P6(S))J.framebufferTexture2DMultisampleEXT(D.FRAMEBUFFER,U6,L6,m.__webglTexture,0,D6(S));else if(L6===D.TEXTURE_2D||L6>=D.TEXTURE_CUBE_MAP_POSITIVE_X&&L6<=D.TEXTURE_CUBE_MAP_NEGATIVE_Z)D.framebufferTexture2D(D.FRAMEBUFFER,U6,L6,m.__webglTexture,I6);Y.bindFramebuffer(D.FRAMEBUFFER,null)}function q6(v,S,t){if(D.bindRenderbuffer(D.RENDERBUFFER,v),S.depthBuffer){let U6=S.depthTexture,L6=U6&&U6.isDepthTexture?U6.type:null,I6=H(S.stencilBuffer,L6),V6=S.stencilBuffer?D.DEPTH_STENCIL_ATTACHMENT:D.DEPTH_ATTACHMENT;if(P6(S))J.renderbufferStorageMultisampleEXT(D.RENDERBUFFER,D6(S),I6,S.width,S.height);else if(t)D.renderbufferStorageMultisample(D.RENDERBUFFER,D6(S),I6,S.width,S.height);else D.renderbufferStorage(D.RENDERBUFFER,I6,S.width,S.height);D.framebufferRenderbuffer(D.FRAMEBUFFER,V6,D.RENDERBUFFER,v)}else{let U6=S.textures;for(let L6=0;L6<U6.length;L6++){let I6=U6[L6],V6=K.convert(I6.format,I6.colorSpace),J6=K.convert(I6.type),o=A(I6.internalFormat,V6,J6,I6.normalized,I6.colorSpace);if(P6(S))J.renderbufferStorageMultisampleEXT(D.RENDERBUFFER,D6(S),o,S.width,S.height);else if(t)D.renderbufferStorageMultisample(D.RENDERBUFFER,D6(S),o,S.width,S.height);else D.renderbufferStorage(D.RENDERBUFFER,o,S.width,S.height)}}D.bindRenderbuffer(D.RENDERBUFFER,null)}function R6(v,S,t){let U6=S.isWebGLCubeRenderTarget===!0;if(Y.bindFramebuffer(D.FRAMEBUFFER,v),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let L6=X.get(S.depthTexture);L6.__renderTarget=S;let I6=U6?S.depthTexture.image[0]:S.depthTexture.image;if(!L6.__webglTexture||I6.width!==S.width||I6.height!==S.height)I6.width=S.width,I6.height=S.height,S.depthTexture.needsUpdate=!0;if(U6)O6(S.depthTexture,0);else x(S.depthTexture,0);let V6=L6.__webglTexture,J6=D6(S),o=U6?D.TEXTURE_CUBE_MAP_POSITIVE_X+t:D.TEXTURE_2D,Q6=S.depthTexture.format===a5?D.DEPTH_STENCIL_ATTACHMENT:D.DEPTH_ATTACHMENT;if(S.depthTexture.format===J0)if(P6(S))J.framebufferTexture2DMultisampleEXT(D.FRAMEBUFFER,Q6,o,V6,0,J6);else D.framebufferTexture2D(D.FRAMEBUFFER,Q6,o,V6,0);else if(S.depthTexture.format===a5)if(P6(S))J.framebufferTexture2DMultisampleEXT(D.FRAMEBUFFER,Q6,o,V6,0,J6);else D.framebufferTexture2D(D.FRAMEBUFFER,Q6,o,V6,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function s(v){let S=X.get(v),t=v.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==v.depthTexture){let U6=v.depthTexture;if(S.__depthDisposeCallback)S.__depthDisposeCallback();if(U6){let L6=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,U6.removeEventListener("dispose",L6)};U6.addEventListener("dispose",L6),S.__depthDisposeCallback=L6}S.__boundDepthTexture=U6}if(v.depthTexture&&!S.__autoAllocateDepthBuffer)if(t)for(let U6=0;U6<6;U6++)R6(S.__webglFramebuffer[U6],v,U6);else if(v.texture.mipmaps.length>0)R6(S.__webglFramebuffer[0],v,0);else R6(S.__webglFramebuffer,v,0);else if(t){S.__webglDepthbuffer=[];for(let U6=0;U6<6;U6++)if(Y.bindFramebuffer(D.FRAMEBUFFER,S.__webglFramebuffer[U6]),S.__webglDepthbuffer[U6]===void 0)S.__webglDepthbuffer[U6]=D.createRenderbuffer(),q6(S.__webglDepthbuffer[U6],v,!1);else{let L6=v.stencilBuffer?D.DEPTH_STENCIL_ATTACHMENT:D.DEPTH_ATTACHMENT,I6=S.__webglDepthbuffer[U6];D.bindRenderbuffer(D.RENDERBUFFER,I6),D.framebufferRenderbuffer(D.FRAMEBUFFER,L6,D.RENDERBUFFER,I6)}}else{if(v.texture.mipmaps.length>0)Y.bindFramebuffer(D.FRAMEBUFFER,S.__webglFramebuffer[0]);else Y.bindFramebuffer(D.FRAMEBUFFER,S.__webglFramebuffer);if(S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=D.createRenderbuffer(),q6(S.__webglDepthbuffer,v,!1);else{let L6=v.stencilBuffer?D.DEPTH_STENCIL_ATTACHMENT:D.DEPTH_ATTACHMENT,I6=S.__webglDepthbuffer;D.bindRenderbuffer(D.RENDERBUFFER,I6),D.framebufferRenderbuffer(D.FRAMEBUFFER,L6,D.RENDERBUFFER,I6)}}Y.bindFramebuffer(D.FRAMEBUFFER,null)}function K6(v,S,t){let U6=X.get(v);if(S!==void 0)r(U6.__webglFramebuffer,v,v.texture,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,0);if(t!==void 0)s(v)}function y(v){let S=v.texture,t=X.get(v),U6=X.get(S);v.addEventListener("dispose",T),w(v);let L6=v.textures,I6=v.isWebGLCubeRenderTarget===!0,V6=L6.length>1;if(!V6){if(U6.__webglTexture===void 0)U6.__webglTexture=D.createTexture();U6.__version=S.version,M.memory.textures++}if(I6){t.__webglFramebuffer=[];for(let J6=0;J6<6;J6++)if(S.mipmaps.length>0){t.__webglFramebuffer[J6]=[];for(let o=0;o<S.mipmaps.length;o++)t.__webglFramebuffer[J6][o]=D.createFramebuffer()}else t.__webglFramebuffer[J6]=D.createFramebuffer()}else{if(S.mipmaps.length>0){t.__webglFramebuffer=[];for(let J6=0;J6<S.mipmaps.length;J6++)t.__webglFramebuffer[J6]=D.createFramebuffer()}else t.__webglFramebuffer=D.createFramebuffer();if(V6)for(let J6=0,o=L6.length;J6<o;J6++){let Q6=X.get(L6[J6]);if(Q6.__webglTexture===void 0)Q6.__webglTexture=D.createTexture(),M.memory.textures++}if(v.samples>0&&P6(v)===!1){t.__webglMultisampledFramebuffer=D.createFramebuffer(),t.__webglColorRenderbuffer=[],Y.bindFramebuffer(D.FRAMEBUFFER,t.__webglMultisampledFramebuffer);for(let J6=0;J6<L6.length;J6++){let o=L6[J6];t.__webglColorRenderbuffer[J6]=D.createRenderbuffer(),D.bindRenderbuffer(D.RENDERBUFFER,t.__webglColorRenderbuffer[J6]);let Q6=K.convert(o.format,o.colorSpace),m=K.convert(o.type),M6=A(o.internalFormat,Q6,m,o.normalized,o.colorSpace,v.isXRRenderTarget===!0),Y6=D6(v);D.renderbufferStorageMultisample(D.RENDERBUFFER,Y6,M6,v.width,v.height),D.framebufferRenderbuffer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+J6,D.RENDERBUFFER,t.__webglColorRenderbuffer[J6])}if(D.bindRenderbuffer(D.RENDERBUFFER,null),v.depthBuffer)t.__webglDepthRenderbuffer=D.createRenderbuffer(),q6(t.__webglDepthRenderbuffer,v,!0);Y.bindFramebuffer(D.FRAMEBUFFER,null)}}if(I6){Y.bindTexture(D.TEXTURE_CUBE_MAP,U6.__webglTexture),y6(D.TEXTURE_CUBE_MAP,S);for(let J6=0;J6<6;J6++)if(S.mipmaps.length>0)for(let o=0;o<S.mipmaps.length;o++)r(t.__webglFramebuffer[J6][o],v,S,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+J6,o);else r(t.__webglFramebuffer[J6],v,S,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+J6,0);if(F(S))B(D.TEXTURE_CUBE_MAP);else if(S.mipmaps.length>0)D.texParameteri(D.TEXTURE_CUBE_MAP,D.TEXTURE_MAX_LEVEL,S.mipmaps.length-1);Y.unbindTexture()}else if(V6){for(let J6=0,o=L6.length;J6<o;J6++){let Q6=L6[J6],m=X.get(Q6),M6=D.TEXTURE_2D;if(v.isWebGL3DRenderTarget||v.isWebGLArrayRenderTarget)M6=v.isWebGL3DRenderTarget?D.TEXTURE_3D:D.TEXTURE_2D_ARRAY;if(Y.bindTexture(M6,m.__webglTexture),y6(M6,Q6),r(t.__webglFramebuffer,v,Q6,D.COLOR_ATTACHMENT0+J6,M6,0),F(Q6))B(M6)}Y.unbindTexture()}else{let J6=D.TEXTURE_2D;if(v.isWebGL3DRenderTarget||v.isWebGLArrayRenderTarget)J6=v.isWebGL3DRenderTarget?D.TEXTURE_3D:D.TEXTURE_2D_ARRAY;if(Y.bindTexture(J6,U6.__webglTexture),y6(J6,S),S.mipmaps.length>0)for(let o=0;o<S.mipmaps.length;o++)r(t.__webglFramebuffer[o],v,S,D.COLOR_ATTACHMENT0,J6,o);else r(t.__webglFramebuffer,v,S,D.COLOR_ATTACHMENT0,J6,0);if(F(S))B(J6);else if(S.mipmaps.length>0)D.texParameteri(J6,D.TEXTURE_MAX_LEVEL,S.mipmaps.length-1);Y.unbindTexture()}if(v.depthBuffer)s(v)}function Z6(v){let S=v.textures;for(let t=0,U6=S.length;t<U6;t++){let L6=S[t];if(F(L6)&&L6.mipmapsAutoUpdate===!0){let I6=V(v),V6=X.get(L6).__webglTexture;Y.bindTexture(I6,V6),B(I6),Y.unbindTexture()}}}let F6=[];function h6(v){if(v.samples>0){if(P6(v)===!1){let{textures:S,width:t,height:U6}=v,L6=D.COLOR_BUFFER_BIT,I6=v.stencilBuffer?D.DEPTH_STENCIL_ATTACHMENT:D.DEPTH_ATTACHMENT,V6=X.get(v),J6=S.length>1;if(J6)for(let Q6=0;Q6<S.length;Q6++)Y.bindFramebuffer(D.FRAMEBUFFER,V6.__webglMultisampledFramebuffer),D.framebufferRenderbuffer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Q6,D.RENDERBUFFER,null),Y.bindFramebuffer(D.FRAMEBUFFER,V6.__webglFramebuffer),D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0+Q6,D.TEXTURE_2D,null,0);if(Y.bindFramebuffer(D.READ_FRAMEBUFFER,V6.__webglMultisampledFramebuffer),v.texture.mipmaps.length>0)Y.bindFramebuffer(D.DRAW_FRAMEBUFFER,V6.__webglFramebuffer[0]);else Y.bindFramebuffer(D.DRAW_FRAMEBUFFER,V6.__webglFramebuffer);for(let Q6=0;Q6<S.length;Q6++){if(v.resolveDepthBuffer){if(v.depthBuffer)L6|=D.DEPTH_BUFFER_BIT;if(v.stencilBuffer&&v.resolveStencilBuffer)L6|=D.STENCIL_BUFFER_BIT}if(J6){D.framebufferRenderbuffer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.RENDERBUFFER,V6.__webglColorRenderbuffer[Q6]);let m=X.get(S[Q6]).__webglTexture;D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,m,0)}if(D.blitFramebuffer(0,0,t,U6,0,0,t,U6,L6,D.NEAREST),L===!0){if(F6.length=0,F6.push(D.COLOR_ATTACHMENT0+Q6),v.depthBuffer&&v.storeMultisampledDepthBuffer===!1)F6.push(I6);D.invalidateFramebuffer(D.READ_FRAMEBUFFER,F6)}}if(Y.bindFramebuffer(D.READ_FRAMEBUFFER,null),Y.bindFramebuffer(D.DRAW_FRAMEBUFFER,null),J6)for(let Q6=0;Q6<S.length;Q6++){Y.bindFramebuffer(D.FRAMEBUFFER,V6.__webglMultisampledFramebuffer),D.framebufferRenderbuffer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Q6,D.RENDERBUFFER,V6.__webglColorRenderbuffer[Q6]);let m=X.get(S[Q6]).__webglTexture;Y.bindFramebuffer(D.FRAMEBUFFER,V6.__webglFramebuffer),D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0+Q6,D.TEXTURE_2D,m,0)}Y.bindFramebuffer(D.DRAW_FRAMEBUFFER,V6.__webglMultisampledFramebuffer)}else if(v.depthBuffer&&v.storeMultisampledDepthBuffer===!1&&L){let S=v.stencilBuffer?D.DEPTH_STENCIL_ATTACHMENT:D.DEPTH_ATTACHMENT;D.invalidateFramebuffer(D.DRAW_FRAMEBUFFER,[S])}}}function D6(v){return Math.min(N.maxSamples,v.samples)}function P6(v){let S=X.get(v);return v.samples>0&&$.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function H6(v){let S=M.render.frame;if(U.get(v)!==S)U.set(v,S),v.update()}function u6(v,S){let{colorSpace:t,format:U6,type:L6}=v;if(v.isCompressedTexture===!0||v.isVideoTexture===!0)return S;if(t!==XY&&t!==F2)if(y7.getTransfer(t)===s7){if(U6!==J3||L6!==$3)Q7("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else U7("WebGLTextures: Unsupported texture color space:",t);return S}function j6(v){if(typeof HTMLImageElement<"u"&&v instanceof HTMLImageElement)E.width=v.naturalWidth||v.width,E.height=v.naturalHeight||v.height;else if(typeof VideoFrame<"u"&&v instanceof VideoFrame)E.width=v.displayWidth,E.height=v.displayHeight;else E.width=v.width,E.height=v.height;return E}this.allocateTextureUnit=b,this.resetTextureUnits=i,this.getTextureUnits=d,this.setTextureUnits=u,this.setTexture2D=x,this.setTexture2DArray=G6,this.setTexture3D=A6,this.setTextureCube=O6,this.rebindTextures=K6,this.setupRenderTarget=y,this.updateRenderTargetMipmap=Z6,this.updateMultisampleRenderTarget=h6,this.setupDepthRenderbuffer=s,this.setupFrameBufferTexture=r,this.useMultisampledRTT=P6,this.dispose=z}function RE(D,$){function Y(X,N=F2){let K,M=y7.getTransfer(N);if(X===$3)return D.UNSIGNED_BYTE;if(X===R$)return D.UNSIGNED_SHORT_4_4_4_4;if(X===P$)return D.UNSIGNED_SHORT_5_5_5_1;if(X===PN)return D.UNSIGNED_INT_5_9_9_9_REV;if(X===_N)return D.UNSIGNED_INT_10F_11F_11F_REV;if(X===qN)return D.BYTE;if(X===RN)return D.SHORT;if(X===m0)return D.UNSIGNED_SHORT;if(X===q$)return D.INT;if(X===o5)return D.UNSIGNED_INT;if(X===Z5)return D.FLOAT;if(X===_3)return D.HALF_FLOAT;if(X===AN)return D.ALPHA;if(X===VN)return D.RGB;if(X===J3)return D.RGBA;if(X===J0)return D.DEPTH_COMPONENT;if(X===a5)return D.DEPTH_STENCIL;if(X===IN)return D.RED;if(X===_$)return D.RED_INTEGER;if(X===C2)return D.RG;if(X===A$)return D.RG_INTEGER;if(X===V$)return D.RGBA_INTEGER;if(X===pD||X===uD||X===lD||X===dD)if(M===s7)if(K=$.get("WEBGL_compressed_texture_s3tc_srgb"),K!==null){if(X===pD)return K.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(X===uD)return K.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(X===lD)return K.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(X===dD)return K.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(K=$.get("WEBGL_compressed_texture_s3tc"),K!==null){if(X===pD)return K.COMPRESSED_RGB_S3TC_DXT1_EXT;if(X===uD)return K.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(X===lD)return K.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(X===dD)return K.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(X===I$||X===k$||X===T$||X===z$)if(K=$.get("WEBGL_compressed_texture_pvrtc"),K!==null){if(X===I$)return K.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(X===k$)return K.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(X===T$)return K.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(X===z$)return K.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(X===S$||X===w$||X===j$||X===v$||X===f$||X===cD||X===y$)if(K=$.get("WEBGL_compressed_texture_etc"),K!==null){if(X===S$||X===w$)return M===s7?K.COMPRESSED_SRGB8_ETC2:K.COMPRESSED_RGB8_ETC2;if(X===j$)return M===s7?K.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:K.COMPRESSED_RGBA8_ETC2_EAC;if(X===v$)return K.COMPRESSED_R11_EAC;if(X===f$)return K.COMPRESSED_SIGNED_R11_EAC;if(X===cD)return K.COMPRESSED_RG11_EAC;if(X===y$)return K.COMPRESSED_SIGNED_RG11_EAC}else return null;if(X===b$||X===h$||X===x$||X===g$||X===m$||X===p$||X===u$||X===l$||X===d$||X===c$||X===n$||X===i$||X===s$||X===o$)if(K=$.get("WEBGL_compressed_texture_astc"),K!==null){if(X===b$)return M===s7?K.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:K.COMPRESSED_RGBA_ASTC_4x4_KHR;if(X===h$)return M===s7?K.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:K.COMPRESSED_RGBA_ASTC_5x4_KHR;if(X===x$)return M===s7?K.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:K.COMPRESSED_RGBA_ASTC_5x5_KHR;if(X===g$)return M===s7?K.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:K.COMPRESSED_RGBA_ASTC_6x5_KHR;if(X===m$)return M===s7?K.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:K.COMPRESSED_RGBA_ASTC_6x6_KHR;if(X===p$)return M===s7?K.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:K.COMPRESSED_RGBA_ASTC_8x5_KHR;if(X===u$)return M===s7?K.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:K.COMPRESSED_RGBA_ASTC_8x6_KHR;if(X===l$)return M===s7?K.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:K.COMPRESSED_RGBA_ASTC_8x8_KHR;if(X===d$)return M===s7?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:K.COMPRESSED_RGBA_ASTC_10x5_KHR;if(X===c$)return M===s7?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:K.COMPRESSED_RGBA_ASTC_10x6_KHR;if(X===n$)return M===s7?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:K.COMPRESSED_RGBA_ASTC_10x8_KHR;if(X===i$)return M===s7?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:K.COMPRESSED_RGBA_ASTC_10x10_KHR;if(X===s$)return M===s7?K.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:K.COMPRESSED_RGBA_ASTC_12x10_KHR;if(X===o$)return M===s7?K.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:K.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(X===a$||X===r$||X===t$)if(K=$.get("EXT_texture_compression_bptc"),K!==null){if(X===a$)return M===s7?K.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:K.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(X===r$)return K.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(X===t$)return K.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(X===e$||X===DY||X===nD||X===$Y)if(K=$.get("EXT_texture_compression_rgtc"),K!==null){if(X===e$)return K.COMPRESSED_RED_RGTC1_EXT;if(X===DY)return K.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(X===nD)return K.COMPRESSED_RED_GREEN_RGTC2_EXT;if(X===$Y)return K.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(X===U2)return D.UNSIGNED_INT_24_8;return D[X]!==void 0?D[X]:null}return{convert:Y}}var PE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_E=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class z8{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(D,$){if(this.texture===null){let Y=new X4(D.texture);if(D.depthNear!==$.depthNear||D.depthFar!==$.depthFar)this.depthNear=D.depthNear,this.depthFar=D.depthFar;this.texture=Y}}getMesh(D){if(this.texture!==null){if(this.mesh===null){let $=D.cameras[0].viewport,Y=new D3({vertexShader:PE,fragmentShader:_E,uniforms:{depthColor:{value:this.texture},depthWidth:{value:$.z},depthHeight:{value:$.w}}});this.mesh=new g7(new P2(20,20),Y)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class S8 extends j5{constructor(D,$){super();let Y=this,X=null,N=1,K=null,M="local-floor",J=1,L=null,E=null,U=null,W=null,G=null,C=null,O=typeof XRWebGLBinding<"u",R=new z8,Q={},Z=$.getContextAttributes(),q=null,F=null,B=[],V=[],A=new C7,H=null,P=null,w=new d3;w.viewport=new d7;let j=new d3;j.viewport=new d7;let I=[w,j],T=new zY,_=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(b){let n=B[b];if(n===void 0)n=new u0,B[b]=n;return n.getTargetRaySpace()},this.getControllerGrip=function(b){let n=B[b];if(n===void 0)n=new u0,B[b]=n;return n.getGripSpace()},this.getHand=function(b){let n=B[b];if(n===void 0)n=new u0,B[b]=n;return n.getHandSpace()};function z(b){let n=V.indexOf(b.inputSource);if(n===-1)return;let x=B[n];if(x!==void 0)x.update(b.inputSource,b.frame,L||K),x.dispatchEvent({type:b.type,data:b.inputSource})}function f(){X.removeEventListener("select",z),X.removeEventListener("selectstart",z),X.removeEventListener("selectend",z),X.removeEventListener("squeeze",z),X.removeEventListener("squeezestart",z),X.removeEventListener("squeezeend",z),X.removeEventListener("end",f),X.removeEventListener("inputsourceschange",p);for(let b=0;b<B.length;b++){let n=V[b];if(n===null)continue;V[b]=null,B[b].disconnect(n)}_=null,k=null,R.reset();for(let b in Q)delete Q[b];if(D.setRenderTarget(q),G=null,W=null,U=null,X=null,F=null,u.stop(),Y.isPresenting=!1,D.setPixelRatio(H),D.setSize(A.width,A.height,!1),P!==null){let b=P.camera;b.fov=P.fov,b.zoom=P.zoom,b.updateProjectionMatrix(),P=null}Y.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(b){if(N=b,Y.isPresenting===!0)Q7("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(b){if(M=b,Y.isPresenting===!0)Q7("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return L||K},this.setReferenceSpace=function(b){L=b},this.getBaseLayer=function(){return W!==null?W:G},this.getBinding=function(){if(U===null&&O)U=new XRWebGLBinding(X,$);return U},this.getFrame=function(){return C},this.getSession=function(){return X},this.setSession=async function(b){if(X=b,X!==null){if(q=D.getRenderTarget(),X.addEventListener("select",z),X.addEventListener("selectstart",z),X.addEventListener("selectend",z),X.addEventListener("squeeze",z),X.addEventListener("squeezestart",z),X.addEventListener("squeezeend",z),X.addEventListener("end",f),X.addEventListener("inputsourceschange",p),Z.xrCompatible!==!0)await $.makeXRCompatible();if(H=D.getPixelRatio(),D.getSize(A),!(O&&("createProjectionLayer"in XRWebGLBinding.prototype))){let x={antialias:Z.antialias,alpha:!0,depth:Z.depth,stencil:Z.stencil,framebufferScaleFactor:N};G=new XRWebGLLayer(X,$,x),X.updateRenderState({baseLayer:G}),D.setPixelRatio(1),D.setSize(G.framebufferWidth,G.framebufferHeight,!1),F=new Y3(G.framebufferWidth,G.framebufferHeight,{format:J3,type:$3,colorSpace:D.outputColorSpace,stencilBuffer:Z.stencil,resolveDepthBuffer:G.ignoreDepthValues===!1,resolveStencilBuffer:G.ignoreDepthValues===!1,storeMultisampledDepthBuffer:G.ignoreDepthValues===!1,storeMultisampledStencilBuffer:G.ignoreDepthValues===!1})}else{let x=null,G6=null,A6=null;if(Z.depth)A6=Z.stencil?$.DEPTH24_STENCIL8:$.DEPTH_COMPONENT24,x=Z.stencil?a5:J0,G6=Z.stencil?U2:o5;let O6={colorFormat:$.RGBA8,depthFormat:A6,scaleFactor:N};U=this.getBinding(),W=U.createProjectionLayer(O6),X.updateRenderState({layers:[W]}),D.setPixelRatio(1),D.setSize(W.textureWidth,W.textureHeight,!1),F=new Y3(W.textureWidth,W.textureHeight,{format:J3,type:$3,depthTexture:new e5(W.textureWidth,W.textureHeight,G6,void 0,void 0,void 0,void 0,void 0,void 0,x),stencilBuffer:Z.stencil,colorSpace:D.outputColorSpace,samples:Z.antialias?4:0,resolveDepthBuffer:W.ignoreDepthValues===!1,resolveStencilBuffer:W.ignoreDepthValues===!1,storeMultisampledDepthBuffer:W.ignoreDepthValues===!1,storeMultisampledStencilBuffer:W.ignoreDepthValues===!1})}F.isXRRenderTarget=!0,this.setFoveation(J),L=null,K=await X.requestReferenceSpace(M),u.setContext(X),u.start(),Y.isPresenting=!0,Y.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(X!==null)return X.environmentBlendMode},this.getDepthTexture=function(){return R.getDepthTexture()};function p(b){for(let n=0;n<b.removed.length;n++){let x=b.removed[n],G6=V.indexOf(x);if(G6>=0)V[G6]=null,B[G6].disconnect(x)}for(let n=0;n<b.added.length;n++){let x=b.added[n],G6=V.indexOf(x);if(G6===-1){for(let O6=0;O6<B.length;O6++)if(O6>=V.length){V.push(x),G6=O6;break}else if(V[O6]===null){V[O6]=x,G6=O6;break}if(G6===-1)break}let A6=B[G6];if(A6)A6.connect(x)}}function a(b,n){if(n===null)b.matrixWorld.copy(b.matrix);else b.matrixWorld.multiplyMatrices(n.matrixWorld,b.matrix);b.matrixWorldInverse.copy(b.matrixWorld).invert()}this.updateCamera=function(b){if(X===null)return;let{near:n,far:x}=b;if(R.texture!==null){if(R.depthNear>0)n=R.depthNear;if(R.depthFar>0)x=R.depthFar}if(T.near=j.near=w.near=n,T.far=j.far=w.far=x,_!==T.near||k!==T.far)X.updateRenderState({depthNear:T.near,depthFar:T.far}),_=T.near,k=T.far;T.layers.mask=b.layers.mask|6,w.layers.mask=T.layers.mask&-5,j.layers.mask=T.layers.mask&-3;let G6=b.parent,A6=T.cameras;a(T,G6);for(let O6=0;O6<A6.length;O6++)a(A6[O6],G6);if(T.projectionMatrix.copy(w.projectionMatrix),T.projectionMatrixInverse.copy(w.projectionMatrixInverse),P===null&&b.isPerspectiveCamera)P={camera:b,fov:b.fov,zoom:b.zoom};g(b,T,G6)};function g(b,n,x){if(x===null)b.matrix.copy(n.matrixWorld);else b.matrix.copy(x.matrixWorld),b.matrix.invert(),b.matrix.multiply(n.matrixWorld);if(b.matrix.decompose(b.position,b.quaternion,b.scale),b.updateMatrixWorld(!0),b.projectionMatrix.copy(n.projectionMatrix),b.projectionMatrixInverse.copy(n.projectionMatrixInverse),b.isPerspectiveCamera)b.fov=hD*2*Math.atan(1/b.projectionMatrix.elements[5]),b.zoom=1}this.getCamera=function(){return T},this.getFoveation=function(){if(W===null&&G===null)return;return J},this.setFoveation=function(b){if(J=b,W!==null)W.fixedFoveation=b;if(G!==null&&G.fixedFoveation!==void 0)G.fixedFoveation=b},this.hasDepthSensing=function(){return R.texture!==null},this.getDepthSensingMesh=function(){return R.getMesh(T)},this.getCameraTexture=function(b){return Q[b]};let i=null;function d(b,n){if(E=n.getViewerPose(L||K),C=n,E!==null){let x=E.views;if(G!==null)D.setRenderTargetFramebuffer(F,G.framebuffer),D.setRenderTarget(F);let G6=!1;if(x.length!==T.cameras.length)T.cameras.length=0,G6=!0;for(let _6=0;_6<x.length;_6++){let c6=x[_6],y6=null;if(G!==null)y6=G.getViewport(c6);else{let g6=U.getViewSubImage(W,c6);if(y6=g6.viewport,_6===0)D.setRenderTargetTextures(F,g6.colorTexture,g6.depthStencilTexture),D.setRenderTarget(F)}let m6=I[_6];if(m6===void 0)m6=new d3,m6.layers.enable(_6),m6.viewport=new d7,I[_6]=m6;if(m6.matrix.fromArray(c6.transform.matrix),m6.matrix.decompose(m6.position,m6.quaternion,m6.scale),m6.projectionMatrix.fromArray(c6.projectionMatrix),m6.projectionMatrixInverse.copy(m6.projectionMatrix).invert(),m6.viewport.set(y6.x,y6.y,y6.width,y6.height),_6===0)T.matrix.copy(m6.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale);if(G6===!0)T.cameras.push(m6)}let A6=X.enabledFeatures;if(A6&&A6.includes("depth-sensing")&&X.depthUsage=="gpu-optimized"&&O){U=Y.getBinding();let _6=U.getDepthInformation(x[0]);if(_6&&_6.isValid&&_6.texture)R.init(_6,X.renderState)}if(A6&&A6.includes("camera-access")&&O){D.state.unbindTexture(),U=Y.getBinding();for(let _6=0;_6<x.length;_6++){let c6=x[_6].camera;if(c6){let y6=Q[c6];if(!y6)y6=new X4,Q[c6]=y6;let m6=U.getCameraImage(c6);y6.sourceTexture=m6}}}}for(let x=0;x<B.length;x++){let G6=V[x],A6=B[x];if(G6!==null&&A6!==void 0)A6.update(G6,n,L||K)}if(i)i(b,n);if(n.detectedPlanes)Y.dispatchEvent({type:"planesdetected",data:n});C=null}let u=new H8;u.setAnimationLoop(d),this.setAnimationLoop=function(b){i=b},this.dispose=function(){}}}var AE=new Z7,w8=new O7;w8.set(-1,0,0,0,1,0,0,0,1);function VE(D,$){function Y(Q,Z){if(Q.matrixAutoUpdate===!0)Q.updateMatrix();Z.value.copy(Q.matrix)}function X(Q,Z){if(Z.color.getRGB(Q.fogColor.value,HY(D)),Z.isFog)Q.fogNear.value=Z.near,Q.fogFar.value=Z.far;else if(Z.isFogExp2)Q.fogDensity.value=Z.density}function N(Q,Z,q,F,B){if(Z.isNodeMaterial)Z.uniformsNeedUpdate=!1;else if(Z.isMeshBasicMaterial)K(Q,Z);else if(Z.isMeshLambertMaterial){if(K(Q,Z),Z.envMap)Q.envMapIntensity.value=Z.envMapIntensity}else if(Z.isMeshToonMaterial)K(Q,Z),W(Q,Z);else if(Z.isMeshPhongMaterial){if(K(Q,Z),U(Q,Z),Z.envMap)Q.envMapIntensity.value=Z.envMapIntensity}else if(Z.isMeshStandardMaterial){if(K(Q,Z),G(Q,Z),Z.isMeshPhysicalMaterial)C(Q,Z,B)}else if(Z.isMeshMatcapMaterial)K(Q,Z),O(Q,Z);else if(Z.isMeshDepthMaterial)K(Q,Z);else if(Z.isMeshDistanceMaterial)K(Q,Z),R(Q,Z);else if(Z.isMeshNormalMaterial)K(Q,Z);else if(Z.isLineBasicMaterial){if(M(Q,Z),Z.isLineDashedMaterial)J(Q,Z)}else if(Z.isPointsMaterial)L(Q,Z,q,F);else if(Z.isSpriteMaterial)E(Q,Z);else if(Z.isShadowMaterial)Q.color.value.copy(Z.color),Q.opacity.value=Z.opacity;else if(Z.isShaderMaterial)Z.uniformsNeedUpdate=!1}function K(Q,Z){if(Q.opacity.value=Z.opacity,Z.color)Q.diffuse.value.copy(Z.color);if(Z.emissive)Q.emissive.value.copy(Z.emissive).multiplyScalar(Z.emissiveIntensity);if(Z.map)Q.map.value=Z.map,Y(Z.map,Q.mapTransform);if(Z.alphaMap)Q.alphaMap.value=Z.alphaMap,Y(Z.alphaMap,Q.alphaMapTransform);if(Z.bumpMap){if(Q.bumpMap.value=Z.bumpMap,Y(Z.bumpMap,Q.bumpMapTransform),Q.bumpScale.value=Z.bumpScale,Z.side===w3)Q.bumpScale.value*=-1}if(Z.normalMap){if(Q.normalMap.value=Z.normalMap,Y(Z.normalMap,Q.normalMapTransform),Q.normalScale.value.copy(Z.normalScale),Z.side===w3)Q.normalScale.value.negate()}if(Z.displacementMap)Q.displacementMap.value=Z.displacementMap,Y(Z.displacementMap,Q.displacementMapTransform),Q.displacementScale.value=Z.displacementScale,Q.displacementBias.value=Z.displacementBias;if(Z.emissiveMap)Q.emissiveMap.value=Z.emissiveMap,Y(Z.emissiveMap,Q.emissiveMapTransform);if(Z.specularMap)Q.specularMap.value=Z.specularMap,Y(Z.specularMap,Q.specularMapTransform);if(Z.alphaTest>0)Q.alphaTest.value=Z.alphaTest;let q=$.get(Z),F=q.envMap,B=q.envMapRotation;if(F){if(Q.envMap.value=F,Q.envMapRotation.value.setFromMatrix4(AE.makeRotationFromEuler(B)).transpose(),F.isCubeTexture&&F.isRenderTargetTexture===!1)Q.envMapRotation.value.premultiply(w8);Q.reflectivity.value=Z.reflectivity,Q.ior.value=Z.ior,Q.refractionRatio.value=Z.refractionRatio}if(Z.lightMap)Q.lightMap.value=Z.lightMap,Q.lightMapIntensity.value=Z.lightMapIntensity,Y(Z.lightMap,Q.lightMapTransform);if(Z.aoMap)Q.aoMap.value=Z.aoMap,Q.aoMapIntensity.value=Z.aoMapIntensity,Y(Z.aoMap,Q.aoMapTransform)}function M(Q,Z){if(Q.diffuse.value.copy(Z.color),Q.opacity.value=Z.opacity,Z.map)Q.map.value=Z.map,Y(Z.map,Q.mapTransform)}function J(Q,Z){Q.dashSize.value=Z.dashSize,Q.totalSize.value=Z.dashSize+Z.gapSize,Q.scale.value=Z.scale}function L(Q,Z,q,F){if(Q.diffuse.value.copy(Z.color),Q.opacity.value=Z.opacity,Q.size.value=Z.size*q,Q.scale.value=F*0.5,Z.map)Q.map.value=Z.map,Y(Z.map,Q.uvTransform);if(Z.alphaMap)Q.alphaMap.value=Z.alphaMap,Y(Z.alphaMap,Q.alphaMapTransform);if(Z.alphaTest>0)Q.alphaTest.value=Z.alphaTest}function E(Q,Z){if(Q.diffuse.value.copy(Z.color),Q.opacity.value=Z.opacity,Q.rotation.value=Z.rotation,Z.map)Q.map.value=Z.map,Y(Z.map,Q.mapTransform);if(Z.alphaMap)Q.alphaMap.value=Z.alphaMap,Y(Z.alphaMap,Q.alphaMapTransform);if(Z.alphaTest>0)Q.alphaTest.value=Z.alphaTest}function U(Q,Z){Q.specular.value.copy(Z.specular),Q.shininess.value=Math.max(Z.shininess,0.0001)}function W(Q,Z){if(Z.gradientMap)Q.gradientMap.value=Z.gradientMap}function G(Q,Z){if(Q.metalness.value=Z.metalness,Z.metalnessMap)Q.metalnessMap.value=Z.metalnessMap,Y(Z.metalnessMap,Q.metalnessMapTransform);if(Q.roughness.value=Z.roughness,Z.roughnessMap)Q.roughnessMap.value=Z.roughnessMap,Y(Z.roughnessMap,Q.roughnessMapTransform);if(Z.envMap)Q.envMapIntensity.value=Z.envMapIntensity}function C(Q,Z,q){if(Q.ior.value=Z.ior,Z.diffuseRoughness>0){if(Q.diffuseRoughness.value=Z.diffuseRoughness,Z.diffuseRoughnessMap)Q.diffuseRoughnessMap.value=Z.diffuseRoughnessMap,Y(Z.diffuseRoughnessMap,Q.diffuseRoughnessMapTransform)}if(Z.sheen>0){if(Q.sheenColor.value.copy(Z.sheenColor).multiplyScalar(Z.sheen),Q.sheenRoughness.value=Z.sheenRoughness,Z.sheenColorMap)Q.sheenColorMap.value=Z.sheenColorMap,Y(Z.sheenColorMap,Q.sheenColorMapTransform);if(Z.sheenRoughnessMap)Q.sheenRoughnessMap.value=Z.sheenRoughnessMap,Y(Z.sheenRoughnessMap,Q.sheenRoughnessMapTransform)}if(Z.clearcoat>0){if(Q.clearcoat.value=Z.clearcoat,Q.clearcoatRoughness.value=Z.clearcoatRoughness,Z.clearcoatMap)Q.clearcoatMap.value=Z.clearcoatMap,Y(Z.clearcoatMap,Q.clearcoatMapTransform);if(Z.clearcoatRoughnessMap)Q.clearcoatRoughnessMap.value=Z.clearcoatRoughnessMap,Y(Z.clearcoatRoughnessMap,Q.clearcoatRoughnessMapTransform);if(Z.clearcoatNormalMap){if(Q.clearcoatNormalMap.value=Z.clearcoatNormalMap,Y(Z.clearcoatNormalMap,Q.clearcoatNormalMapTransform),Q.clearcoatNormalScale.value.copy(Z.clearcoatNormalScale),Z.side===w3)Q.clearcoatNormalScale.value.negate()}}if(Z.dispersion>0)Q.dispersion.value=Z.dispersion;if(Z.retroreflectivity>0)Q.retroreflectivity.value=Z.retroreflectivity;if(Z.iridescence>0){if(Q.iridescence.value=Z.iridescence,Q.iridescenceIOR.value=Z.iridescenceIOR,Q.iridescenceThicknessMinimum.value=Z.iridescenceThicknessMinimum,Q.iridescenceThicknessMaximum.value=Z.iridescenceThicknessMaximum,Z.iridescenceMap)Q.iridescenceMap.value=Z.iridescenceMap,Y(Z.iridescenceMap,Q.iridescenceMapTransform);if(Z.iridescenceThicknessMap)Q.iridescenceThicknessMap.value=Z.iridescenceThicknessMap,Y(Z.iridescenceThicknessMap,Q.iridescenceThicknessMapTransform)}if(Z.transmission>0){if(Q.transmission.value=Z.transmission,Q.transmissionSamplerMap.value=q.texture,Q.transmissionSamplerSize.value.set(q.width,q.height),Z.transmissionMap)Q.transmissionMap.value=Z.transmissionMap,Y(Z.transmissionMap,Q.transmissionMapTransform);if(Q.thickness.value=Z.thickness,Z.thicknessMap)Q.thicknessMap.value=Z.thicknessMap,Y(Z.thicknessMap,Q.thicknessMapTransform);Q.attenuationDistance.value=Z.attenuationDistance,Q.attenuationColor.value.copy(Z.attenuationColor)}if(Z.anisotropy>0){if(Q.anisotropyVector.value.set(Z.anisotropy*Math.cos(Z.anisotropyRotation),Z.anisotropy*Math.sin(Z.anisotropyRotation)),Z.anisotropyMap)Q.anisotropyMap.value=Z.anisotropyMap,Y(Z.anisotropyMap,Q.anisotropyMapTransform)}if(Q.specularIntensity.value=Z.specularIntensity,Q.specularColor.value.copy(Z.specularColor),Z.specularColorMap)Q.specularColorMap.value=Z.specularColorMap,Y(Z.specularColorMap,Q.specularColorMapTransform);if(Z.specularIntensityMap)Q.specularIntensityMap.value=Z.specularIntensityMap,Y(Z.specularIntensityMap,Q.specularIntensityMapTransform)}function O(Q,Z){if(Z.matcap)Q.matcap.value=Z.matcap}function R(Q,Z){let q=$.get(Z).light;Q.referencePosition.value.setFromMatrixPosition(q.matrixWorld),Q.nearDistance.value=q.shadow.camera.near,Q.farDistance.value=q.shadow.camera.far}return{refreshFogUniforms:X,refreshMaterialUniforms:N}}function IE(D,$,Y,X){let N={},K={};function M(q,F){let B=F.program;X.uniformBlockBinding(q,B,N[q.id])}function J(q,F){let B=N[q.id];if(B===void 0)O(q),B=L(q),N[q.id]=B,q.addEventListener("dispose",Q);let V=F.program;X.updateUBOMapping(q,V);let A=$.render.frame;if(K[q.id]!==A)E(q),K[q.id]=A}function L(q){let F=D.createBuffer(),B=q.__size,V=q.usage;return D.bindBuffer(D.UNIFORM_BUFFER,F),D.bufferData(D.UNIFORM_BUFFER,B,V),D.bindBuffer(D.UNIFORM_BUFFER,null),F}function E(q){let F=N[q.id],B=q.uniforms,V=q.__cache;D.bindBuffer(D.UNIFORM_BUFFER,F);for(let A=0,H=B.length;A<H;A++){let P=B[A];if(Array.isArray(P))for(let w=0,j=P.length;w<j;w++)U(P[w],A,w,V);else U(P,A,0,V)}D.bindBuffer(D.UNIFORM_BUFFER,null)}function U(q,F,B,V){if(G(q,F,B,V)===!0){let{__offset:A,value:H}=q;if(Array.isArray(H)){let P=0;for(let w=0;w<H.length;w++){let j=H[w],I=R(j,!0);W(j,q.__data,P),P+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else W(H,q.__data,0);D.bufferSubData(D.UNIFORM_BUFFER,A,q.__data)}}function W(q,F,B){if(typeof q==="number"||typeof q==="boolean")F[B]=q;else if(q.isMatrix3)F[B]=q.elements[0],F[B+1]=q.elements[1],F[B+2]=q.elements[2],F[B+3]=0,F[B+4]=q.elements[3],F[B+5]=q.elements[4],F[B+6]=q.elements[5],F[B+7]=0,F[B+8]=q.elements[6],F[B+9]=q.elements[7],F[B+10]=q.elements[8],F[B+11]=0;else if(ArrayBuffer.isView(q))F.set(q.subarray(0,F.length-B),B);else q.toArray(F,B)}function G(q,F,B,V){let A=q.value,H=F+"_"+B;if(Array.isArray(A)){if(V[H]===void 0)V[H]=[];let P=V[H],w=!1;for(let j=0;j<A.length;j++)if(C(A[j],P,j)===!0)w=!0;return w}return C(A,V,H)}function C(q,F,B){if(F[B]===void 0){if(typeof q==="number"||typeof q==="boolean")F[B]=q;else if(ArrayBuffer.isView(q))F[B]=q.slice();else F[B]=q.clone();return!0}else{let V=F[B];if(typeof q==="number"||typeof q==="boolean"){if(V!==q)return F[B]=q,!0}else if(ArrayBuffer.isView(q))return!0;else if(V.equals(q)===!1)return V.copy(q),!0}return!1}function O(q){let F=q.uniforms,B=0,V=16;for(let H=0,P=F.length;H<P;H++){let w=Array.isArray(F[H])?F[H]:[F[H]];for(let j=0,I=w.length;j<I;j++){let T=w[j],_=Array.isArray(T.value)?T.value:[T.value],k=Array.isArray(F[H])||Array.isArray(T.value),z=B;for(let p=0,a=_.length;p<a;p++){let g=_[p],i=R(g,k),d=B%V,u=d%i.boundary,b=d+u;if(B+=u,b!==0&&V-b<i.storage)B+=V-b;if(p===0)z=B;B+=i.storage}let f=T.type==="int"?Int32Array:T.type==="uint"?Uint32Array:Float32Array;T.__data=new f((B-z)/Float32Array.BYTES_PER_ELEMENT),T.__offset=z}}let A=B%V;if(A>0)B+=V-A;return q.__size=B,q.__cache={},this}function R(q,F){let B={boundary:0,storage:0};if(typeof q==="number"||typeof q==="boolean")B.boundary=4,B.storage=4;else if(q.isVector2)B.boundary=8,B.storage=8;else if(q.isVector3||q.isColor)B.boundary=16,B.storage=12;else if(q.isVector4)B.boundary=16,B.storage=16;else if(q.isMatrix3)B.boundary=16,B.storage=48;else if(q.isMatrix4)B.boundary=16,B.storage=64;else if(q.isTexture)Q7("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(q))B.boundary=16,B.storage=q.byteLength;else Q7("WebGLRenderer: Unsupported uniform value type.",q);if(F===!0)B.boundary=16,B.storage=Math.ceil(B.storage/16)*16;return B}function Q(q){let F=q.target;F.removeEventListener("dispose",Q),D.deleteBuffer(N[F.id]),delete N[F.id],delete K[F.id]}function Z(){for(let q in N)D.deleteBuffer(N[q]);N={},K={}}return{bind:M,update:J,dispose:Z}}var kE=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),F5=null;function TE(){if(F5===null)F5=new a3(kE,16,16,C2,_3),F5.name="DFG_LUT",F5.minFilter=r7,F5.magFilter=r7,F5.wrapS=w5,F5.wrapT=w5,F5.generateMipmaps=!1,F5.needsUpdate=!0;return F5}class bY{constructor(D={}){let{canvas:$=vN(),context:Y=null,depth:X=!0,stencil:N=!1,alpha:K=!1,antialias:M=!1,premultipliedAlpha:J=!0,preserveDrawingBuffer:L=!1,powerPreference:E="default",failIfMajorPerformanceCaveat:U=!1,reversedDepthBuffer:W=!1,outputBufferType:G=$3}=D;this.isWebGLRenderer=!0;let C;if(Y!==null){if(typeof WebGLRenderingContext<"u"&&Y instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");C=Y.getContextAttributes().alpha}else C=K;let O=G,R=new Set([V$,A$,_$]),Q=new Set([$3,o5,m0,U2,R$,P$]),Z=new Uint32Array(4),q=new Int32Array(4),F={textures:[],min:[],max:[],resolution:[]},B=null,V=null,A=[],H=[],P=null;this.domElement=$,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=U5,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,j=!1,I=null,T=null,_=null,k=null;this._outputColorSpace=L0;let z=0,f=0,p=null,a=-1,g=null,i=new d7,d=new d7,u=null,b=new E7(0),n=0,x=$.width,G6=$.height,A6=1,O6=null,b6=null,_6=new d7(0,0,x,G6),c6=new d7(0,0,x,G6),y6=!1,m6=new T5,g6=new D4,l=!1,$6=!1,E6=new Z7,r=new c,q6=new d7,R6={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},s=!1;function K6(){return p===null?A6:1}let y=Y;function Z6(h,N6){return $.getContext(h,N6)}let F6,h6,D6,P6,H6,u6,j6,v,S,t,U6,L6,I6,V6,J6,o,Q6,m,M6,Y6,X6,w6,v6;try{let h={alpha:!0,depth:X,stencil:N,antialias:M,premultipliedAlpha:J,preserveDrawingBuffer:L,powerPreference:E,failIfMajorPerformanceCaveat:U};if("setAttribute"in $)$.setAttribute("data-engine",`three.js r${pX}`);if($.addEventListener("webglcontextlost",x6,!1),$.addEventListener("webglcontextrestored",e,!1),$.addEventListener("webglcontextcreationerror",f6,!1),y===null){if(y=Z6("webgl2",h),y===null)if(Z6("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}p6()}catch(h){throw $.removeEventListener("webglcontextlost",x6,!1),$.removeEventListener("webglcontextrestored",e,!1),$.removeEventListener("webglcontextcreationerror",f6,!1),U7("WebGLRenderer: "+h.message),h}function p6(){if(F6=new gJ(y),F6.init(),X6=new RE(y,F6),h6=new TJ(y,F6,D,X6),D6=new OE(y,F6),h6.reversedDepthBuffer&&W)D6.buffers.depth.setReversed(!0);T=y.createFramebuffer(),_=y.createFramebuffer(),k=y.createFramebuffer(),P6=new uJ(y),H6=new KE,u6=new qE(y,F6,D6,H6,h6,X6,P6),j6=new xJ(w),v=new d1(y),w6=new IJ(y,v),S=new mJ(y,v,P6,w6),t=new dJ(y,S,v,w6,P6),m=new lJ(y,h6,u6),J6=new zJ(H6),U6=new NE(w,j6,F6,h6,w6,J6),L6=new VE(w,H6),I6=new JE,V6=new ZE(F6),Q6=new VJ(w,j6,D6,t,C,J),o=new FE(w,t,h6),v6=new IE(y,P6,h6,D6),M6=new kJ(y,F6,P6),Y6=new pJ(y,F6,P6),P6.programs=U6.programs,w.capabilities=h6,w.extensions=F6,w.properties=H6,w.renderLists=I6,w.shadowMap=o,w.state=D6,w.info=P6}if(O!==$3)P=new nJ(O,$.width,$.height,M,X,N);let l6=new S8(w,y);this.xr=l6,this.getContext=function(){return y},this.getContextAttributes=function(){return y.getContextAttributes()},this.forceContextLoss=function(){let h=F6.get("WEBGL_lose_context");if(h)h.loseContext()},this.forceContextRestore=function(){let h=F6.get("WEBGL_lose_context");if(h)h.restoreContext()},this.getPixelRatio=function(){return A6},this.setPixelRatio=function(h){if(h===void 0)return;A6=h,this.setSize(x,G6,!1)},this.getSize=function(h){return h.set(x,G6)},this.setSize=function(h,N6,k6=!0){if(l6.isPresenting){Q7("WebGLRenderer: Can't change size while VR device is presenting.");return}if(x=h,G6=N6,$.width=Math.floor(h*A6),$.height=Math.floor(N6*A6),k6===!0)$.style.width=h+"px",$.style.height=N6+"px";if(P!==null)P.setSize($.width,$.height);this.setViewport(0,0,h,N6)},this.getDrawingBufferSize=function(h){return h.set(x*A6,G6*A6).floor()},this.setDrawingBufferSize=function(h,N6,k6){x=h,G6=N6,A6=k6,$.width=Math.floor(h*k6),$.height=Math.floor(N6*k6),this.setViewport(0,0,h,N6)},this.setEffects=function(h){if(O===$3){U7("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(h){for(let N6=0;N6<h.length;N6++)if(h[N6].isOutputPass===!0){Q7("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(h||[])},this.getCurrentViewport=function(h){return h.copy(i)},this.getViewport=function(h){return h.copy(_6)},this.setViewport=function(h,N6,k6,B6){if(h.isVector4)_6.set(h.x,h.y,h.z,h.w);else _6.set(h,N6,k6,B6);D6.viewport(i.copy(_6).multiplyScalar(K6()).round())},this.getScissor=function(h){return h.copy(c6)},this.setScissor=function(h,N6,k6,B6){if(h.isVector4)c6.set(h.x,h.y,h.z,h.w);else c6.set(h,N6,k6,B6);D6.scissor(d.copy(c6).multiplyScalar(K6()).round())},this.getScissorTest=function(){return y6},this.setScissorTest=function(h){D6.setScissorTest(y6=h)},this.setOpaqueSort=function(h){O6=h},this.setTransparentSort=function(h){b6=h},this.getClearColor=function(h){return h.copy(Q6.getClearColor())},this.setClearColor=function(){Q6.setClearColor(...arguments)},this.getClearAlpha=function(){return Q6.getClearAlpha()},this.setClearAlpha=function(){Q6.setClearAlpha(...arguments)},this.clear=function(h=!0,N6=!0,k6=!0){let B6=0;if(h){let C6=!1;if(p!==null){let o6=p.texture.format;C6=R.has(o6)}if(C6){let o6=p.texture.type,$7=Q.has(o6),a6=Q6.getClearColor(),D7=Q6.getClearAlpha(),N7=a6.r,R7=a6.g,v7=a6.b;if($7)Z[0]=N7,Z[1]=R7,Z[2]=v7,Z[3]=D7,y.clearBufferuiv(y.COLOR,0,Z);else q[0]=N7,q[1]=R7,q[2]=v7,q[3]=D7,y.clearBufferiv(y.COLOR,0,q)}else B6|=y.COLOR_BUFFER_BIT}if(N6)B6|=y.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(k6)B6|=y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(B6!==0)y.clear(B6)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(h){h.setRenderer(this),I=h},this.dispose=function(){$.removeEventListener("webglcontextlost",x6,!1),$.removeEventListener("webglcontextrestored",e,!1),$.removeEventListener("webglcontextcreationerror",f6,!1),Q6.dispose(),I6.dispose(),V6.dispose(),u6.dispose(),H6.dispose(),j6.dispose(),t.dispose(),S.dispose(),w6.dispose(),v6.dispose(),U6.dispose(),l6.dispose(),l6.removeEventListener("sessionstart",_7),l6.removeEventListener("sessionend",q7),j7.stop()};function x6(h){h.preventDefault(),f0("WebGLRenderer: Context Lost."),j=!0}function e(){f0("WebGLRenderer: Context Restored."),j=!1;let h=P6.autoReset,N6=o.enabled,k6=o.autoUpdate,B6=o.needsUpdate,C6=o.type;p6(),P6.autoReset=h,o.enabled=N6,o.autoUpdate=k6,o.needsUpdate=B6,o.type=C6}function f6(h){U7("WebGLRenderer: A WebGL context could not be created. Reason: ",h.statusMessage)}function W6(h){let N6=h.target;N6.removeEventListener("dispose",W6),z6(N6)}function z6(h){S6(h),H6.remove(h)}function S6(h){let N6=H6.get(h).programs;if(N6!==void 0){if(N6.forEach(function(k6){U6.releaseProgram(k6)}),h.isShaderMaterial)U6.releaseShaderCache(h)}}this.renderBufferDirect=function(h,N6,k6,B6,C6,o6){if(N6===null)N6=R6;let $7=C6.isMesh&&C6.matrixWorld.determinantAffine()<0,a6=X3(h,N6,k6,B6,C6);D6.setMaterial(B6,$7);let D7=k6.index,N7=1;if(B6.wireframe===!0){if(D7=S.getWireframeAttribute(k6),D7===void 0)return;N7=2}let R7=k6.drawRange,v7=k6.attributes.position,Y7=R7.start*N7,f7=(R7.start+R7.count)*N7;if(o6!==null)Y7=Math.max(Y7,o6.start*N7),f7=Math.min(f7,(o6.start+o6.count)*N7);if(D7!==null)Y7=Math.max(Y7,0),f7=Math.min(f7,D7.count);else if(v7!==void 0&&v7!==null)Y7=Math.max(Y7,0),f7=Math.min(f7,v7.count);let N3=f7-Y7;if(N3<0||N3===1/0)return;w6.setup(C6,B6,a6,k6,D7);let a7,i7=M6;if(D7!==null)a7=v.get(D7),i7=Y6,i7.setIndex(a7);if(C6.isMesh)if(B6.wireframe===!0)D6.setLineWidth(B6.wireframeLinewidth*K6()),i7.setMode(y.LINES);else i7.setMode(y.TRIANGLES);else if(C6.isLine){let k3=B6.linewidth;if(k3===void 0)k3=1;if(D6.setLineWidth(k3*K6()),C6.isLineSegments)i7.setMode(y.LINES);else if(C6.isLineLoop)i7.setMode(y.LINE_LOOP);else i7.setMode(y.LINE_STRIP)}else if(C6.isPoints)i7.setMode(y.POINTS);else if(C6.isSprite)i7.setMode(y.TRIANGLES);if(C6.isBatchedMesh)if(!F6.get("WEBGL_multi_draw")){let{_multiDrawStarts:k3,_multiDrawCounts:X7,_multiDrawCount:h3}=C6,m7=D7?v.get(D7).bytesPerElement:1,E2=H6.get(B6).currentProgram.getUniforms();for(let T3=0;T3<h3;T3++)E2.setValue(y,"_gl_DrawID",T3),i7.render(k3[T3]/m7,X7[T3])}else i7.renderMultiDraw(C6._multiDrawStarts,C6._multiDrawCounts,C6._multiDrawCount);else if(C6.isInstancedMesh)i7.renderInstances(Y7,N3,C6.count);else if(k6.isInstancedBufferGeometry){let k3=k6._maxInstanceCount!==void 0?k6._maxInstanceCount:1/0,X7=Math.min(k6.instanceCount,k3);i7.renderInstances(Y7,N3,X7)}else i7.render(Y7,N3)};function d6(h,N6,k6,B6){if(I!==null&&h.isNodeMaterial)I.setObject(B6,h);if(l===!0)J6.setState(h,k6,!1);if(h.transparent===!0&&h.side===W3&&h.forceSinglePass===!1)h.side=w3,h.needsUpdate=!0,T7(h,N6,B6),h.side=K0,h.needsUpdate=!0,T7(h,N6,B6),h.side=W3;else T7(h,N6,B6)}this.compile=function(h,N6,k6=null){if(k6===null)k6=h;if(I!==null)I.renderStart(h,N6,k6);if(V=V6.get(k6),V.init(N6),H.push(V),k6.traverseVisible(function(C6){if(C6.isLight&&C6.layers.test(N6.layers)){if(V.pushLight(C6),C6.castShadow)V.pushShadow(C6)}}),h!==k6)h.traverseVisible(function(C6){if(C6.isLight&&C6.layers.test(N6.layers)){if(V.pushLight(C6),C6.castShadow)V.pushShadow(C6)}});if(V.setupLights(),I!==null)I.updateLights(V.state.lightsArray);if($6=this.localClippingEnabled,l=J6.init(this.clippingPlanes,$6),l===!0)J6.setGlobalState(this.clippingPlanes,N6);if(I!==null)o.render(V.state.shadowsArray,k6,N6);let B6=new Set;if(h.traverse(function(C6){if(!(C6.isMesh||C6.isPoints||C6.isLine||C6.isSprite))return;let o6=C6.material;if(o6)if(Array.isArray(o6))for(let $7=0;$7<o6.length;$7++){let a6=o6[$7];d6(a6,k6,N6,C6),B6.add(a6)}else d6(o6,k6,N6,C6),B6.add(o6)}),V=H.pop(),I!==null)I.renderEnd();return B6},this.compileAsync=function(h,N6,k6=null){let B6=this.compile(h,N6,k6);return new Promise((C6)=>{function o6(){if(B6.forEach(function($7){let D7=H6.get($7).currentProgram;if(D7===void 0||D7.isReady())B6.delete($7)}),B6.size===0){C6(h);return}setTimeout(o6,10)}if(F6.get("KHR_parallel_shader_compile")!==null)o6();else setTimeout(o6,10)})};let t6=null;function L7(h){if(t6)t6(h)}function _7(){j7.stop()}function q7(){j7.start()}let j7=new H8;if(j7.setAnimationLoop(L7),typeof self<"u")j7.setContext(self);this.setAnimationLoop=function(h){t6=h,l6.setAnimationLoop(h),h===null?j7.stop():j7.start()},l6.addEventListener("sessionstart",_7),l6.addEventListener("sessionend",q7),this.render=function(h,N6){if(N6!==void 0&&N6.isCamera!==!0){U7("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(j===!0)return;if(I!==null)I.renderStart(h,N6);let k6=l6.enabled===!0&&l6.isPresenting===!0,B6=P!==null&&(p===null||k6)&&P.begin(w,p);if(h.matrixWorldAutoUpdate===!0)h.updateMatrixWorld();if(N6.parent===null&&N6.matrixWorldAutoUpdate===!0)N6.updateMatrixWorld();if(l6.enabled===!0&&l6.isPresenting===!0&&(P===null||P.isCompositing()===!1)){if(l6.cameraAutoUpdate===!0)l6.updateCamera(N6);N6=l6.getCamera()}if(h.isScene===!0)h.onBeforeRender(w,h,N6,p);if(V=V6.get(h,H.length),V.init(N6),V.state.textureUnits=u6.getTextureUnits(),H.push(V),E6.multiplyMatrices(N6.projectionMatrix,N6.matrixWorldInverse),N6.isArrayCamera)g6.setFromArrayCamera(N6);else m6.setFromProjectionMatrix(E6,EY,N6.reversedDepth);if($6=this.localClippingEnabled,l=J6.init(this.clippingPlanes,$6),B=I6.get(h,A.length),B.init(),A.push(B),this.info.render.frame++,l6.enabled===!0&&l6.isPresenting===!0){let $7=w.xr.getDepthSensingMesh();if($7!==null)F7($7,N6,-1/0,w.sortObjects)}if(F7(h,N6,0,w.sortObjects),B.finish(),I!==null)I.updateLights(V.state.lightsArray);if(w.sortObjects===!0)B.sort(O6,b6);if(s=l6.enabled===!1||l6.isPresenting===!1||l6.hasDepthSensing()===!1,s)Q6.addToRenderList(B,h);if(this.info.autoReset===!0)this.info.reset();if(l===!0)J6.beginShadows();let C6=V.state.shadowsArray;if(o.render(C6,h,N6),l===!0)J6.endShadows();if((B6&&P.hasRenderPass())===!1){let{opaque:$7,transmissive:a6}=B;if(V.setupLights(),N6.isArrayCamera){let D7=N6.cameras;if(a6.length>0)for(let N7=0,R7=D7.length;N7<R7;N7++){let v7=D7[N7];G7($7,a6,h,v7)}if(s)Q6.render(h);for(let N7=0,R7=D7.length;N7<R7;N7++){let v7=D7[N7];A7(B,h,v7,v7.viewport)}}else{if(a6.length>0)G7($7,a6,h,N6);if(s)Q6.render(h);A7(B,h,N6)}}if(p!==null&&f===0)u6.updateMultisampleRenderTarget(p),u6.updateRenderTargetMipmap(p);if(B6)P.end(w);if(h.isScene===!0)h.onAfterRender(w,h,N6);if(w6.resetDefaultState(),a=-1,g=null,H.pop(),H.length>0){if(V=H[H.length-1],u6.setTextureUnits(V.state.textureUnits),l===!0)J6.setGlobalState(w.clippingPlanes,V.state.camera)}else V=null;if(A.pop(),A.length>0)B=A[A.length-1];else B=null;if(I!==null)I.renderEnd()};function F7(h,N6,k6,B6){if(h.visible===!1)return;if(h.layers.test(N6.layers)){if(h.isGroup)k6=h.renderOrder;else if(h.isLOD){if(h.autoUpdate===!0)h.update(N6)}else if(h.isLight){if(V.pushLight(h),h.castShadow)V.pushShadow(h)}else if(h.isSprite){let $7=N6.isArrayCamera?g6:m6;if(!h.frustumCulled||h.intersectsFrustum($7)){if(B6)q6.setFromMatrixPosition(h.matrixWorld).applyMatrix4(E6);let a6=t.update(h),D7=h.material;if(D7.visible)B.push(h,a6,D7,k6,q6.z,null,N6)}}else if(h.isMesh||h.isLine||h.isPoints){let $7=N6.isArrayCamera?g6:m6;if(!h.frustumCulled||h.intersectsFrustum($7)){let a6=t.update(h),D7=h.material;if(B6){if(h.boundingSphere!==void 0){if(h.boundingSphere===null)h.computeBoundingSphere();q6.copy(h.boundingSphere.center)}else{if(a6.boundingSphere===null)a6.computeBoundingSphere();q6.copy(a6.boundingSphere.center)}q6.applyMatrix4(h.matrixWorld).applyMatrix4(E6)}if(Array.isArray(D7)){let N7=a6.groups;for(let R7=0,v7=N7.length;R7<v7;R7++){let Y7=N7[R7],f7=D7[Y7.materialIndex];if(f7&&f7.visible)B.push(h,a6,f7,k6,q6.z,Y7,N6)}}else if(D7.visible)B.push(h,a6,D7,k6,q6.z,null,N6)}}}let o6=h.children;for(let $7=0,a6=o6.length;$7<a6;$7++)F7(o6[$7],N6,k6,B6)}function A7(h,N6,k6,B6){let{opaque:C6,transmissive:o6,transparent:$7}=h;if(V.setupLightsView(k6),l===!0)J6.setGlobalState(w.clippingPlanes,k6);if(B6)D6.viewport(i.copy(B6));if(C6.length>0)P7(C6,N6,k6);if(o6.length>0)P7(o6,N6,k6);if($7.length>0)P7($7,N6,k6);D6.buffers.depth.setTest(!0),D6.buffers.depth.setMask(!0),D6.buffers.color.setMask(!0),D6.setPolygonOffset(!1)}function G7(h,N6,k6,B6){if((k6.isScene===!0?k6.overrideMaterial:null)!==null)return;if(V.state.transmissionRenderTarget[B6.id]===void 0){let Y7=F6.has("EXT_color_buffer_half_float")||F6.has("EXT_color_buffer_float");V.state.transmissionRenderTarget[B6.id]=new Y3(1,1,{generateMipmaps:!0,type:Y7?_3:$3,minFilter:j3,samples:Math.max(4,h6.samples),stencilBuffer:N,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:y7.workingColorSpace})}let o6=V.state.transmissionRenderTarget[B6.id],$7=B6.viewport||i;o6.setSize($7.z*w.transmissionResolutionScale,$7.w*w.transmissionResolutionScale);let a6=w.getRenderTarget(),D7=w.getActiveCubeFace(),N7=w.getActiveMipmapLevel();if(w.setRenderTarget(o6),w.getClearColor(b),n=w.getClearAlpha(),n<1)w.setClearColor(16777215,0.5);if(w.clear(),s)Q6.render(k6);let R7=w.toneMapping;w.toneMapping=U5;let v7=B6.viewport;if(B6.viewport!==void 0)B6.viewport=void 0;if(V.setupLightsView(B6),l===!0)J6.setGlobalState(w.clippingPlanes,B6);if(P7(h,k6,B6),u6.updateMultisampleRenderTarget(o6),u6.updateRenderTargetMipmap(o6),F6.has("WEBGL_multisampled_render_to_texture")===!1){let Y7=!1;for(let f7=0,N3=N6.length;f7<N3;f7++){let a7=N6[f7],{object:i7,geometry:k3,material:X7,group:h3}=a7;if(X7.side===W3&&i7.layers.test(B6.layers)){let m7=X7.side;X7.side=w3,X7.needsUpdate=!0,i6(i7,k6,B6,k3,X7,h3),X7.side=m7,X7.needsUpdate=!0,Y7=!0}}if(Y7===!0)u6.updateMultisampleRenderTarget(o6),u6.updateRenderTargetMipmap(o6)}if(w.setRenderTarget(a6,D7,N7),w.setClearColor(b,n),v7!==void 0)B6.viewport=v7;w.toneMapping=R7}function P7(h,N6,k6){let B6=N6.isScene===!0?N6.overrideMaterial:null;for(let C6=0,o6=h.length;C6<o6;C6++){let $7=h[C6],{object:a6,geometry:D7,group:N7}=$7,R7=$7.material;if(R7.allowOverride===!0&&B6!==null)R7=B6;if(a6.layers.test(k6.layers))i6(a6,N6,k6,D7,R7,N7)}}function i6(h,N6,k6,B6,C6,o6){if(I!==null&&C6.isNodeMaterial)I.setObject(h,C6);if(h.onBeforeRender(w,N6,k6,B6,C6,o6),h.modelViewMatrix.multiplyMatrices(k6.matrixWorldInverse,h.matrixWorld),h.normalMatrix.getNormalMatrix(h.modelViewMatrix),C6.onBeforeRender(w,N6,k6,B6,h,o6),C6.transparent===!0&&C6.side===W3&&C6.forceSinglePass===!1)C6.side=w3,C6.needsUpdate=!0,w.renderBufferDirect(k6,N6,B6,C6,h,o6),C6.side=K0,C6.needsUpdate=!0,w.renderBufferDirect(k6,N6,B6,C6,h,o6),C6.side=W3;else w.renderBufferDirect(k6,N6,B6,C6,h,o6);h.onAfterRender(w,N6,k6,B6,C6,o6)}function H7(h){let N6=0;for(let k6 of h)if(k6.texture!==null)N6++;return N6}function T7(h,N6,k6){if(N6.isScene!==!0)N6=R6;let B6=H6.get(h),C6=V.state.lights,o6=V.state.shadowsArray,$7=C6.state.version,a6=U6.getParameters(h,C6.state,o6,N6,k6,V.state.lightProbeGridArray),D7=U6.getProgramCacheKey(a6),N7=B6.programs;B6.environment=h.isMeshStandardMaterial||h.isMeshLambertMaterial||h.isMeshPhongMaterial?N6.environment:null,B6.fog=N6.fog;let R7=h.isMeshStandardMaterial||h.isMeshLambertMaterial&&!h.envMap||h.isMeshPhongMaterial&&!h.envMap;if(B6.envMap=j6.get(h.envMap||B6.environment,R7),B6.envMapRotation=B6.environment!==null&&h.envMap===null?N6.environmentRotation:h.envMapRotation,N7===void 0)h.addEventListener("dispose",W6),N7=new Map,B6.programs=N7,B6.programVariants=new Map;let v7=N7.get(D7);if(v7!==void 0){if(B6.currentProgram===v7&&B6.lightsStateVersion===$7)return o7(h,a6),v7}else{if(a6.uniforms=U6.getUniforms(h),I!==null&&h.isNodeMaterial)I.build(h,k6,a6);h.onBeforeCompile(a6,w),v7=U6.acquireProgram(a6,D7),N7.set(D7,v7),B6.uniforms=a6.uniforms}let Y7=B6.uniforms;if(!h.isShaderMaterial&&!h.isRawShaderMaterial||h.clipping===!0)Y7.clippingPlanes=J6.uniform;if(o7(h,a6),B6.needsLights=i3(h),B6.lightsStateVersion=$7,B6.needsLights)Y7.ambientLightColor.value=C6.state.ambient,Y7.lightProbe.value=C6.state.probe,Y7.sunLights.value=C6.state.sun,Y7.sunLightShadows.value=C6.state.sunShadow,Y7.directionalLights.value=C6.state.directional,Y7.directionalLightShadows.value=C6.state.directionalShadow,Y7.spotLights.value=C6.state.spot,Y7.spotLightShadows.value=C6.state.spotShadow,Y7.rectAreaLights.value=C6.state.rectArea,Y7.ltc_1.value=C6.state.rectAreaLTC1,Y7.ltc_2.value=C6.state.rectAreaLTC2,Y7.pointLights.value=C6.state.point,Y7.pointLightShadows.value=C6.state.pointShadow,Y7.hemisphereLights.value=C6.state.hemi,Y7.sunShadowMatrix.value=C6.state.sunShadowMatrix,Y7.sunShadowCascade.value=C6.state.sunShadowCascade,Y7.directionalShadowMatrix.value=C6.state.directionalShadowMatrix,Y7.spotLightMatrix.value=C6.state.spotLightMatrix,Y7.spotLightMap.value=C6.state.spotLightMap,Y7.pointShadowMatrix.value=C6.state.pointShadowMatrix;return B6.numLightProbeGrids=H7(V.state.lightProbeGridArray),B6.currentProgram=v7,B6.uniformsList=null,v7}function I7(h,N6,k6,B6,C6){let o6=H6.get(h),$7=o6.currentProgram.id+","+B6+","+C6,a6=o6.programVariants.get($7);if(a6===void 0)a6=T7(h,N6,k6),o6.programVariants.set($7,a6);else o6.currentProgram=a6,o6.uniformsList=null,o6.outputColorSpace=B6,o6.toneMapping=C6;return a6}function z7(h){if(h.uniformsList===null){let N6=h.currentProgram.getUniforms();h.uniformsList=t0.seqWithValue(N6.seq,h.uniforms)}return h.uniformsList}function o7(h,N6){let k6=H6.get(h);k6.outputColorSpace=N6.outputColorSpace,k6.batching=N6.batching,k6.batchingColor=N6.batchingColor,k6.instancing=N6.instancing,k6.instancingColor=N6.instancingColor,k6.instancingMorph=N6.instancingMorph,k6.skinning=N6.skinning,k6.morphTargets=N6.morphTargets,k6.morphNormals=N6.morphNormals,k6.morphColors=N6.morphColors,k6.morphTargetsCount=N6.morphTargetsCount,k6.numClippingPlanes=N6.numClippingPlanes,k6.numIntersection=N6.numClipIntersection,k6.vertexAlphas=N6.vertexAlphas,k6.vertexTangents=N6.vertexTangents,k6.toneMapping=N6.toneMapping}function X3(h,N6,k6,B6,C6){if(N6.isScene!==!0)N6=R6;u6.resetTextureUnits();let o6=N6.fog,$7=B6.isMeshStandardMaterial||B6.isMeshLambertMaterial||B6.isMeshPhongMaterial?N6.environment:null,a6=p===null?w.outputColorSpace:p.isXRRenderTarget===!0?p.texture.colorSpace:y7.workingColorSpace,D7=B6.isMeshStandardMaterial||B6.isMeshLambertMaterial&&!B6.envMap||B6.isMeshPhongMaterial&&!B6.envMap,N7=j6.get(B6.envMap||$7,D7),R7=B6.vertexColors===!0&&!!k6.attributes.color&&k6.attributes.color.itemSize===4,v7=!!k6.attributes.tangent&&(!!B6.normalMap||B6.anisotropy>0),Y7=!!k6.morphAttributes.position,f7=!!k6.morphAttributes.normal,N3=!!k6.morphAttributes.color,a7=U5;if(B6.toneMapped){if(p===null||p.isXRRenderTarget===!0)a7=w.toneMapping}let i7=k6.morphAttributes.position||k6.morphAttributes.normal||k6.morphAttributes.color,k3=i7!==void 0?i7.length:0,X7=H6.get(B6),h3=V.state.lights;if(l===!0){if($6===!0||h!==g){let e7=h===g&&B6.id===a;J6.setState(B6,h,e7)}}let m7=!1,E2=!1;if(B6.version===X7.__version){if(X7.needsLights&&X7.lightsStateVersion!==h3.state.version)m7=!0;else if(C6.isBatchedMesh&&X7.batching===!1)m7=!0;else if(!C6.isBatchedMesh&&X7.batching===!0)m7=!0;else if(C6.isBatchedMesh&&X7.batchingColor===!0&&C6._colorsTexture===null)m7=!0;else if(C6.isBatchedMesh&&X7.batchingColor===!1&&C6._colorsTexture!==null)m7=!0;else if(C6.isInstancedMesh&&X7.instancing===!1)m7=!0;else if(!C6.isInstancedMesh&&X7.instancing===!0)m7=!0;else if(C6.isSkinnedMesh&&X7.skinning===!1)m7=!0;else if(!C6.isSkinnedMesh&&X7.skinning===!0)m7=!0;else if(C6.isInstancedMesh&&X7.instancingColor===!0&&C6.instanceColor===null)m7=!0;else if(C6.isInstancedMesh&&X7.instancingColor===!1&&C6.instanceColor!==null)m7=!0;else if(C6.isInstancedMesh&&X7.instancingMorph===!0&&C6.morphTexture===null)m7=!0;else if(C6.isInstancedMesh&&X7.instancingMorph===!1&&C6.morphTexture!==null)m7=!0;else if(X7.envMap!==N7)m7=!0;else if(B6.fog===!0&&X7.fog!==o6)m7=!0;else if(X7.numClippingPlanes!==void 0&&(X7.numClippingPlanes!==J6.numPlanes||X7.numIntersection!==J6.numIntersection))m7=!0;else if(X7.vertexAlphas!==R7)m7=!0;else if(X7.vertexTangents!==v7)m7=!0;else if(X7.morphTargets!==Y7)m7=!0;else if(X7.morphNormals!==f7)m7=!0;else if(X7.morphColors!==N3)m7=!0;else if(X7.morphTargetsCount!==k3)m7=!0;else if(X7.numLightProbeGrids!==H7(V.state.lightProbeGridArray))m7=!0;else if(X7.outputColorSpace!==a6||X7.toneMapping!==a7)E2=!0}else m7=!0,X7.__version=B6.version;let T3=X7.currentProgram;if(m7===!0||E2===!0){if(T3=E2===!0?I7(B6,N6,C6,a6,a7):T7(B6,N6,C6),I&&B6.isNodeMaterial)I.onUpdateProgram(B6,T3,X7)}let HD=!1,m5=!1,G2=!1,x7=T3.getUniforms(),R3=X7.uniforms;if(D6.useProgram(T3.program))HD=!0,m5=!0,G2=!0;if(B6.id!==a)a=B6.id,m5=!0;if(HD||g!==h){if(D6.buffers.depth.getReversed()&&h.reversedDepth!==!0)h._reversedDepth=!0,h.updateProjectionMatrix();x7.setValue(y,"projectionMatrix",h.projectionMatrix),x7.setValue(y,"viewMatrix",h.matrixWorldInverse);let B3=x7.map.cameraPosition;if(B3!==void 0)B3.setValue(y,r.setFromMatrixPosition(h.matrixWorld));if(h6.logarithmicDepthBuffer)x7.setValue(y,"logDepthBufFC",2/(Math.log(h.far+1)/Math.LN2));if(B6.isMeshPhongMaterial||B6.isMeshToonMaterial||B6.isMeshLambertMaterial||B6.isMeshBasicMaterial||B6.isMeshStandardMaterial||B6.isShaderMaterial)x7.setValue(y,"isOrthographic",h.isOrthographicCamera===!0);if(g!==h)g=h,m5=!0,G2=!0}if(X7.needsLights){if(h3.state.sunShadowMap.length>0)x7.setValue(y,"sunShadowMap",h3.state.sunShadowMap,u6);if(h3.state.directionalShadowMap.length>0)x7.setValue(y,"directionalShadowMap",h3.state.directionalShadowMap,u6);if(h3.state.spotShadowMap.length>0)x7.setValue(y,"spotShadowMap",h3.state.spotShadowMap,u6);if(h3.state.pointShadowMap.length>0)x7.setValue(y,"pointShadowMap",h3.state.pointShadowMap,u6)}if(C6.isSkinnedMesh){x7.setOptional(y,C6,"bindMatrix"),x7.setOptional(y,C6,"bindMatrixInverse");let e7=C6.skeleton;if(e7){if(e7.boneTexture===null)e7.computeBoneTexture();x7.setValue(y,"boneTexture",e7.boneTexture,u6)}}if(C6.isBatchedMesh){if(x7.setOptional(y,C6,"batchingTexture"),x7.setValue(y,"batchingTexture",C6._matricesTexture,u6),x7.setOptional(y,C6,"batchingIdTexture"),x7.setValue(y,"batchingIdTexture",C6._indirectTexture,u6),x7.setOptional(y,C6,"batchingColorTexture"),C6._colorsTexture!==null)x7.setValue(y,"batchingColorTexture",C6._colorsTexture,u6)}let M5=k6.morphAttributes;if(M5.position!==void 0||M5.normal!==void 0||M5.color!==void 0)m.update(C6,k6,T3);if(m5||X7.receiveShadow!==C6.receiveShadow)X7.receiveShadow=C6.receiveShadow,x7.setValue(y,"receiveShadow",C6.receiveShadow);if((B6.isMeshStandardMaterial||B6.isMeshLambertMaterial||B6.isMeshPhongMaterial)&&B6.envMap===null&&N6.environment!==null)R3.envMapIntensity.value=N6.environmentIntensity;if(R3.dfgLUT!==void 0)R3.dfgLUT.value=TE();if(m5){if(x7.setValue(y,"toneMappingExposure",w.toneMappingExposure),X7.needsLights)E3(R3,G2);if(o6&&B6.fog===!0)L6.refreshFogUniforms(R3,o6);if(L6.refreshMaterialUniforms(R3,B6,A6,G6,V.state.transmissionRenderTarget[h.id]),X7.needsLights&&X7.numLightProbeGrids>0){let e7=F,B3=0;for(let R5 of V.state.lightProbeGridArray){if(R5.texture===null)continue;e7.textures[B3]=R5.texture,e7.min[B3]=R5.boundingBox.min,e7.max[B3]=R5.boundingBox.max,e7.resolution[B3]=R5.resolution,B3++}for(let R5 in e7)e7[R5].length=B3;R3.probesSH.value=e7.textures,R3.probesMin.value=e7.min,R3.probesMax.value=e7.max,R3.probesResolution.value=e7.resolution}t0.upload(y,z7(X7),R3,u6)}if(B6.isShaderMaterial&&B6.uniformsNeedUpdate===!0)t0.upload(y,z7(X7),R3,u6),B6.uniformsNeedUpdate=!1;if(B6.isSpriteMaterial)x7.setValue(y,"center",C6.center);if(x7.setValue(y,"modelViewMatrix",C6.modelViewMatrix),x7.setValue(y,"normalMatrix",C6.normalMatrix),x7.setValue(y,"modelMatrix",C6.matrixWorld),B6.uniformsGroups!==void 0){let e7=B6.uniformsGroups;for(let B3=0,R5=e7.length;B3<R5;B3++){let EX=e7[B3];v6.update(EX,T3),v6.bind(EX,T3)}}return T3}function E3(h,N6){h.ambientLightColor.needsUpdate=N6,h.lightProbe.needsUpdate=N6,h.sunLights.needsUpdate=N6,h.sunLightShadows.needsUpdate=N6,h.directionalLights.needsUpdate=N6,h.directionalLightShadows.needsUpdate=N6,h.pointLights.needsUpdate=N6,h.pointLightShadows.needsUpdate=N6,h.spotLights.needsUpdate=N6,h.spotLightShadows.needsUpdate=N6,h.rectAreaLights.needsUpdate=N6,h.hemisphereLights.needsUpdate=N6}function i3(h){return h.isMeshLambertMaterial||h.isMeshToonMaterial||h.isMeshPhongMaterial||h.isMeshStandardMaterial||h.isShadowMaterial||h.isShaderMaterial&&h.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return f},this.getRenderTarget=function(){return p},this.setRenderTargetTextures=function(h,N6,k6){let B6=H6.get(h);if(B6.__autoAllocateDepthBuffer=h.resolveDepthBuffer===!1,B6.__autoAllocateDepthBuffer===!1)B6.__useRenderToTexture=!1;H6.get(h.texture).__webglTexture=N6,H6.get(h.depthTexture).__webglTexture=B6.__autoAllocateDepthBuffer?void 0:k6,B6.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(h,N6){let k6=H6.get(h);k6.__webglFramebuffer=N6,k6.__useDefaultFramebuffer=N6===void 0},this.setRenderTarget=function(h,N6=0,k6=0){p=h,z=N6,f=k6;let B6=null,C6=!1,o6=!1;if(h){let a6=H6.get(h);if(a6.__useDefaultFramebuffer!==void 0){D6.bindFramebuffer(y.FRAMEBUFFER,a6.__webglFramebuffer),i.copy(h.viewport),d.copy(h.scissor),u=h.scissorTest,D6.viewport(i),D6.scissor(d),D6.setScissorTest(u),a=-1;return}else if(a6.__webglFramebuffer===void 0)u6.setupRenderTarget(h);else if(a6.__hasExternalTextures)u6.rebindTextures(h,H6.get(h.texture).__webglTexture,H6.get(h.depthTexture).__webglTexture);else if(h.depthBuffer){let R7=h.depthTexture;if(a6.__boundDepthTexture!==R7){if(R7!==null&&H6.has(R7)&&(h.width!==R7.image.width||h.height!==R7.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");u6.setupDepthRenderbuffer(h)}}let D7=h.texture;if(D7.isData3DTexture||D7.isDataArrayTexture||D7.isCompressedArrayTexture)o6=!0;let N7=H6.get(h).__webglFramebuffer;if(h.isWebGLCubeRenderTarget){if(Array.isArray(N7[N6]))B6=N7[N6][k6];else B6=N7[N6];C6=!0}else if(h.samples>0&&u6.useMultisampledRTT(h)===!1)B6=H6.get(h).__webglMultisampledFramebuffer;else if(Array.isArray(N7))B6=N7[k6];else B6=N7;i.copy(h.viewport),d.copy(h.scissor),u=h.scissorTest}else i.copy(_6).multiplyScalar(A6).floor(),d.copy(c6).multiplyScalar(A6).floor(),u=y6;if(k6!==0)B6=T;if(D6.bindFramebuffer(y.FRAMEBUFFER,B6))D6.drawBuffers(h,B6);if(D6.viewport(i),D6.scissor(d),D6.setScissorTest(u),C6){let a6=H6.get(h.texture);y.framebufferTexture2D(y.FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_CUBE_MAP_POSITIVE_X+N6,a6.__webglTexture,k6)}else if(o6){let a6=N6;for(let D7=0;D7<h.textures.length;D7++){let N7=H6.get(h.textures[D7]);y.framebufferTextureLayer(y.FRAMEBUFFER,y.COLOR_ATTACHMENT0+D7,N7.__webglTexture,k6,a6)}}else if(h!==null&&k6!==0){let a6=H6.get(h.texture);y.framebufferTexture2D(y.FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_2D,a6.__webglTexture,k6)}a=-1};function A0(h){let N6=H6.get(h);if(N6.__readFormat!==h.format||N6.__readType!==h.type)N6.__readFormat=h.format,N6.__readType=h.type,N6.__formatReadable=h6.textureFormatReadable(h.format),N6.__typeReadable=h6.textureTypeReadable(h.type);return N6}if(this.readRenderTargetPixels=function(h,N6,k6,B6,C6,o6,$7,a6=0){if(!(h&&h.isWebGLRenderTarget)){U7("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let D7=H6.get(h).__webglFramebuffer;if(h.isWebGLCubeRenderTarget&&$7!==void 0){if(D7=D7[$7],Array.isArray(D7))D7=D7[0]}if(D7){D6.bindFramebuffer(y.FRAMEBUFFER,D7);try{let N7=h.textures[a6],R7=N7.format,v7=N7.type;if(h.textures.length>1)y.readBuffer(y.COLOR_ATTACHMENT0+a6);let Y7=A0(N7);if(Y7.__formatReadable===!1){U7("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Y7.__typeReadable===!1){U7("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(N6>=0&&N6<=h.width-B6&&(k6>=0&&k6<=h.height-C6))y.readPixels(N6,k6,B6,C6,X6.convert(R7),X6.convert(v7),o6)}finally{let N7=p!==null?H6.get(p).__webglFramebuffer:null;D6.bindFramebuffer(y.FRAMEBUFFER,N7)}}},this.readRenderTargetPixelsAsync=async function(h,N6,k6,B6,C6,o6,$7,a6=0){if(!(h&&h.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let D7=H6.get(h).__webglFramebuffer;if(h.isWebGLCubeRenderTarget&&$7!==void 0){if(D7=D7[$7],Array.isArray(D7))D7=D7[0]}if(D7)if(N6>=0&&N6<=h.width-B6&&(k6>=0&&k6<=h.height-C6)){D6.bindFramebuffer(y.FRAMEBUFFER,D7);let N7=h.textures[a6],R7=N7.format,v7=N7.type;if(h.textures.length>1)y.readBuffer(y.COLOR_ATTACHMENT0+a6);let Y7=A0(N7);if(Y7.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Y7.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let f7=y.createBuffer();y.bindBuffer(y.PIXEL_PACK_BUFFER,f7),y.bufferData(y.PIXEL_PACK_BUFFER,o6.byteLength,y.STREAM_READ),y.readPixels(N6,k6,B6,C6,X6.convert(R7),X6.convert(v7),0),y.bindBuffer(y.PIXEL_PACK_BUFFER,null);let N3=p!==null?H6.get(p).__webglFramebuffer:null;D6.bindFramebuffer(y.FRAMEBUFFER,N3);let a7=y.fenceSync(y.SYNC_GPU_COMMANDS_COMPLETE,0);return y.flush(),await yN(y,a7,4),y.bindBuffer(y.PIXEL_PACK_BUFFER,f7),y.getBufferSubData(y.PIXEL_PACK_BUFFER,0,o6),y.bindBuffer(y.PIXEL_PACK_BUFFER,null),y.deleteBuffer(f7),y.deleteSync(a7),o6}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(h,N6=null,k6=0){let B6=Math.pow(2,-k6),C6=Math.floor(h.image.width*B6),o6=Math.floor(h.image.height*B6),$7=N6!==null?N6.x:0,a6=N6!==null?N6.y:0;u6.setTexture2D(h,0),y.copyTexSubImage2D(y.TEXTURE_2D,k6,0,0,$7,a6,C6,o6),D6.unbindTexture()},this.copyTextureToTexture=function(h,N6,k6=null,B6=null,C6=0,o6=0){let $7,a6,D7,N7,R7,v7,Y7,f7,N3,a7=h.isCompressedTexture?h.mipmaps[o6]:h.image;if(k6!==null)$7=k6.max.x-k6.min.x,a6=k6.max.y-k6.min.y,D7=k6.isBox3?k6.max.z-k6.min.z:1,N7=k6.min.x,R7=k6.min.y,v7=k6.isBox3?k6.min.z:0;else{let x7=Math.pow(2,-C6);if($7=Math.floor(a7.width*x7),a6=Math.floor(a7.height*x7),h.isDataArrayTexture)D7=a7.depth;else if(h.isData3DTexture)D7=Math.floor(a7.depth*x7);else D7=1;N7=0,R7=0,v7=0}if(B6!==null)Y7=B6.x,f7=B6.y,N3=B6.z;else Y7=0,f7=0,N3=0;let i7=X6.convert(N6.format),k3=X6.convert(N6.type),X7;if(N6.isData3DTexture)u6.setTexture3D(N6,0),X7=y.TEXTURE_3D;else if(N6.isDataArrayTexture||N6.isCompressedArrayTexture)u6.setTexture2DArray(N6,0),X7=y.TEXTURE_2D_ARRAY;else u6.setTexture2D(N6,0),X7=y.TEXTURE_2D;D6.activeTexture(y.TEXTURE0),D6.pixelStorei(y.UNPACK_FLIP_Y_WEBGL,N6.flipY),D6.pixelStorei(y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N6.premultiplyAlpha),D6.pixelStorei(y.UNPACK_ALIGNMENT,N6.unpackAlignment);let h3=D6.getParameter(y.UNPACK_ROW_LENGTH),m7=D6.getParameter(y.UNPACK_IMAGE_HEIGHT),E2=D6.getParameter(y.UNPACK_SKIP_PIXELS),T3=D6.getParameter(y.UNPACK_SKIP_ROWS),HD=D6.getParameter(y.UNPACK_SKIP_IMAGES);D6.pixelStorei(y.UNPACK_ROW_LENGTH,a7.width),D6.pixelStorei(y.UNPACK_IMAGE_HEIGHT,a7.height),D6.pixelStorei(y.UNPACK_SKIP_PIXELS,N7),D6.pixelStorei(y.UNPACK_SKIP_ROWS,R7),D6.pixelStorei(y.UNPACK_SKIP_IMAGES,v7);let m5=h.isDataArrayTexture||h.isData3DTexture,G2=N6.isDataArrayTexture||N6.isData3DTexture;if(h.isDepthTexture){let x7=H6.get(h),R3=H6.get(N6),M5=H6.get(x7.__renderTarget),e7=H6.get(R3.__renderTarget);D6.bindFramebuffer(y.READ_FRAMEBUFFER,M5.__webglFramebuffer),D6.bindFramebuffer(y.DRAW_FRAMEBUFFER,e7.__webglFramebuffer);for(let B3=0;B3<D7;B3++){if(m5)y.framebufferTextureLayer(y.READ_FRAMEBUFFER,y.COLOR_ATTACHMENT0,H6.get(h).__webglTexture,C6,v7+B3),y.framebufferTextureLayer(y.DRAW_FRAMEBUFFER,y.COLOR_ATTACHMENT0,H6.get(N6).__webglTexture,o6,N3+B3);y.blitFramebuffer(N7,R7,N7+$7,R7+a6,Y7,f7,Y7+$7,f7+a6,y.DEPTH_BUFFER_BIT,y.NEAREST)}D6.bindFramebuffer(y.READ_FRAMEBUFFER,null),D6.bindFramebuffer(y.DRAW_FRAMEBUFFER,null)}else if(C6!==0||h.isRenderTargetTexture||H6.has(h)){let x7=H6.get(h),R3=H6.get(N6);D6.bindFramebuffer(y.READ_FRAMEBUFFER,_),D6.bindFramebuffer(y.DRAW_FRAMEBUFFER,k);for(let M5=0;M5<D7;M5++){if(m5)y.framebufferTextureLayer(y.READ_FRAMEBUFFER,y.COLOR_ATTACHMENT0,x7.__webglTexture,C6,v7+M5);else y.framebufferTexture2D(y.READ_FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_2D,x7.__webglTexture,C6);if(G2)y.framebufferTextureLayer(y.DRAW_FRAMEBUFFER,y.COLOR_ATTACHMENT0,R3.__webglTexture,o6,N3+M5);else y.framebufferTexture2D(y.DRAW_FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_2D,R3.__webglTexture,o6);if(C6!==0)y.blitFramebuffer(N7,R7,N7+$7,R7+a6,Y7,f7,Y7+$7,f7+a6,y.COLOR_BUFFER_BIT,y.NEAREST);else if(G2)y.copyTexSubImage3D(X7,o6,Y7,f7,N3+M5,N7,R7,$7,a6);else y.copyTexSubImage2D(X7,o6,Y7,f7,N7,R7,$7,a6)}D6.bindFramebuffer(y.READ_FRAMEBUFFER,null),D6.bindFramebuffer(y.DRAW_FRAMEBUFFER,null)}else if(G2)if(h.isDataTexture||h.isData3DTexture)y.texSubImage3D(X7,o6,Y7,f7,N3,$7,a6,D7,i7,k3,a7.data);else if(N6.isCompressedArrayTexture)y.compressedTexSubImage3D(X7,o6,Y7,f7,N3,$7,a6,D7,i7,a7.data);else y.texSubImage3D(X7,o6,Y7,f7,N3,$7,a6,D7,i7,k3,a7);else if(h.isDataTexture)y.texSubImage2D(y.TEXTURE_2D,o6,Y7,f7,$7,a6,i7,k3,a7.data);else if(h.isCompressedTexture)y.compressedTexSubImage2D(y.TEXTURE_2D,o6,Y7,f7,a7.width,a7.height,i7,a7.data);else y.texSubImage2D(y.TEXTURE_2D,o6,Y7,f7,$7,a6,i7,k3,a7);if(D6.pixelStorei(y.UNPACK_ROW_LENGTH,h3),D6.pixelStorei(y.UNPACK_IMAGE_HEIGHT,m7),D6.pixelStorei(y.UNPACK_SKIP_PIXELS,E2),D6.pixelStorei(y.UNPACK_SKIP_ROWS,T3),D6.pixelStorei(y.UNPACK_SKIP_IMAGES,HD),o6===0&&N6.generateMipmaps===!0&&N6.mipmapsAutoUpdate===!0)y.generateMipmap(X7);D6.unbindTexture()},this.initRenderTarget=function(h){if(H6.get(h).__webglFramebuffer===void 0)u6.setupRenderTarget(h)},this.initTexture=function(h){if(h.isCubeTexture)u6.setTextureCube(h,0);else if(h.isData3DTexture)u6.setTexture3D(h,0);else if(h.isDataArrayTexture||h.isCompressedArrayTexture)u6.setTexture2DArray(h,0);else u6.setTexture2D(h,0);D6.unbindTexture()},this.resetState=function(){z=0,f=0,p=null,D6.reset(),w6.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return EY}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(D){this._outputColorSpace=D;let $=this.getContext();$.drawingBufferColorSpace=y7._getDrawingBufferColorSpace(D),$.unpackColorSpace=y7._getUnpackColorSpace()}}var A3={sim:{hz:60,maxSteps:8},world:{sunAzimuthDeg:24,sunElevationDeg:9,defaultSpot:"goldenHour"},camera:{fov:55,near:0.1,far:2000},render:{exposure:1,toneMapping:"aces"},debug:{warmupFrames:30}},hY={low:{tier:"low",dprCap:1.25,antialias:!1,shadows:!0,shadowMapSize:1024,waterGrid:128,maxParticles:600,post:!1,bloom:!1},medium:{tier:"medium",dprCap:1.5,antialias:!1,shadows:!0,shadowMapSize:1024,waterGrid:192,maxParticles:1500,post:!0,bloom:!0},high:{tier:"high",dprCap:2,antialias:!0,shadows:!0,shadowMapSize:2048,waterGrid:256,maxParticles:3000,post:!0,bloom:!0}};function j8(){if(typeof navigator>"u")return"high";let D=navigator.userAgent,$=navigator.maxTouchPoints>0,Y=/iPhone|iPod/.test(D),X=/iPad/.test(D)||/Macintosh/.test(D)&&navigator.maxTouchPoints>1;if(Y)return(typeof screen<"u"?Math.max(screen.width,screen.height):844)<800?"low":"medium";if(X)return"medium";if($||/Android|Mobile/i.test(D)){let N=navigator.deviceMemory,K=navigator.hardwareConcurrency||4;return N!==void 0&&N<4||K<=4?"low":"medium"}return"high"}function f5(){let D=A3.world.sunAzimuthDeg*Math.PI/180,$=A3.world.sunElevationDeg*Math.PI/180;return{x:Math.sin(D)*Math.cos($),y:Math.sin($),z:Math.cos(D)*Math.cos($)}}function t7(D){let $=D>>>0||2654435769;return()=>{$=$+1831565813>>>0;let Y=$;return Y=Math.imul(Y^Y>>>15,Y|1),Y^=Y+Math.imul(Y^Y>>>7,Y|61),((Y^Y>>>14)>>>0)/4294967296}}var T6=(D,$,Y)=>D<$?$:D>Y?Y:D,w7=(D,$,Y)=>D+($-D)*Y,s6=(D,$,Y)=>{let X=T6((Y-D)/($-D),0,1);return X*X*(3-2*X)},zE=(D=0,$=0)=>({x:D,y:$}),f3=(D=0,$=0,Y=0)=>({x:D,y:$,z:Y}),DD=()=>({x:0,y:0,z:0,w:1});function $D(D,$=DD()){return $.x=0,$.y=Math.sin(D/2),$.z=0,$.w=Math.cos(D/2),$}function $2(D,$,Y,X=DD()){let N=Math.cos(D/2),K=Math.sin(D/2),M=Math.cos($/2),J=Math.sin($/2),L=Math.cos(Y/2),E=Math.sin(Y/2);return X.w=N*M*L+K*J*E,X.x=N*J*L+K*M*E,X.y=K*M*L-N*J*E,X.z=N*M*E-K*J*L,X}function v8(D,$,Y,X){return X.x=D.x+($.x-D.x)*Y,X.y=D.y+($.y-D.y)*Y,X.z=D.z+($.z-D.z)*Y,X}function f8(D,$,Y,X){let K=D.x*$.x+D.y*$.y+D.z*$.z+D.w*$.w<0?-1:1;X.x=D.x+($.x*K-D.x)*Y,X.y=D.y+($.y*K-D.y)*Y,X.z=D.z+($.z*K-D.z)*Y,X.w=D.w+($.w*K-D.w)*Y;let M=Math.hypot(X.x,X.y,X.z,X.w)||1;return X.x/=M,X.y/=M,X.z/=M,X.w/=M,X}function k2(){return{count:0,front:null,back:null,center:zE(0.5,0.6),spread:0,angle:0}}function xY(D,$="state"){if(typeof D==="number")return Number.isFinite(D)?null:$;if(D&&typeof D==="object")for(let[Y,X]of Object.entries(D)){let N=xY(X,`${$}.${Y}`);if(N)return N}return null}function y8(D,$,Y,X){X.t=D.t+($.t-D.t)*Y,X.tick=$.tick,X.run=$.run,X.score=$.score,X.input=$.input,X.events=$.events;let N=X.board.pos,K=X.board.quat,M=X.rider.pos,J=X.rider.quat;return Object.assign(X.board,$.board),Object.assign(X.rider,$.rider),X.board.pos=v8(D.board.pos,$.board.pos,Y,N),X.board.quat=f8(D.board.quat,$.board.quat,Y,K),X.rider.pos=v8(D.rider.pos,$.rider.pos,Y,M),X.rider.quat=f8(D.rider.quat,$.rider.quat,Y,J),X}var SE=["menu","runup","throw","mount","skim","wave","air","wipeout","summary"],wE=["low","medium","high"],jE={runup:2,throw:6,mount:7,skim:9,wave:14,air:16,summary:24};function b8(D){let $=new URLSearchParams(D),Y=(L)=>$.get(L)==="1"||$.get(L)==="true",X=(L,E)=>{let U=$.get(L);if(U===null||U==="")return E;let W=Number(U);return Number.isFinite(W)?W:E},N=$.get("phase"),K=N&&SE.includes(N)?N:null,M=$.get("q"),J=M&&wE.includes(M)?M:null;return{phase:K,t:X("t",K?jE[K]??0:0),seed:Math.floor(X("seed",1)),autopilot:Y("autopilot"),freeze:Y("freeze"),quality:J,stats:Y("stats"),timescale:Math.max(0.05,X("timescale",1)),warmup:Math.max(0,Math.floor(X("warmup",A3.debug.warmupFrames))),nohud:Y("nohud"),adapt:$.get("adapt")==="1"||$.get("adapt")!=="0"&&!Y("freeze")&&!Y("autopilot")&&!Y("manual")&&!$.get("dpr"),dpr:$.get("dpr")?Math.max(0.5,Math.min(4,X("dpr",1))):null,manual:Y("manual")}}function vE(D){window.addEventListener("error",($)=>D.push(String($.error?.stack??$.message))),window.addEventListener("unhandledrejection",($)=>D.push(`unhandledrejection: ${String($.reason?.stack??$.reason)}`))}function h8(D,$){let Y=[];vE(Y);let X={ready:!1,frame:0,get state(){return $.getState()},options:D,fps:0,errors:Y,setPhase:(N,K)=>$.setPhase(N,K),setPaused:(N)=>$.setPaused(N),renderStats:()=>$.renderStats(),nanPath:()=>xY($.getState()),phaseLog:[],advance:(N)=>$.advance?$.advance(N):Promise.resolve(),eventCounts:{}};return window.__skim=X,X}function x8(){let D=new Float32Array(240),$=new Float32Array(240),Y=new Float32Array(240),X=0,N=0,K=(J,L,E)=>{let U=Math.min(E,N);if(U===0)return 0;for(let G=0;G<U;G++)Y[G]=J[(X-1-G+240)%240];let W=Y.subarray(0,U);return W.sort(),W[Math.min(U-1,Math.max(0,Math.round(L*(U-1))))]},M=(J,L)=>{let E=Math.min(L,N);if(E===0)return 0;let U=0;for(let W=0;W<E;W++)U+=J[(X-1-W+240)%240];return U/E};return{push(J,L){D[X]=J,$[X]=L,X=(X+1)%240,N=Math.min(N+1,240)},reset(){N=0},interval:(J,L=240)=>K(D,J,L),meanInterval:(J=240)=>M(D,J),cpu:(J,L=240)=>K($,J,L),meanCpu:(J=240)=>M($,J),count:()=>N}}var fE=20,yE=17.6,C4=[2,1.75,1.5,1.33,1.25,1.1,1];function g8(D,$){let Y=new Float32Array(60),X=0,N=0,K=D.maxDpr(),M=K,J=90,L=0,E=0,U=300,W=0,G=M,C=null,O=0,R=!1,Q=0,Z=1200,q="ok",F=()=>K>=1.5?1.25:Math.min(K,1),B=(w,j)=>{let I=w;for(let T=0;T<j;T++){let _=F();for(let k of C4)if(k<I-0.01){_=Math.max(k,F());break}I=_}return I},V=(w)=>{for(let j=C4.length-1;j>=0;j--)if(C4[j]>w+0.01)return Math.min(C4[j],K);return K},A=()=>{N=0,X=0,L=0,E=0},H=(w)=>{M=w,D.setDpr(w),A(),J=45},P=()=>{let w=0;for(let j=0;j<N;j++)w+=Y[j];return N?w/N:0};return{enabled:$.enabled,frame(w){if(!$.enabled)return;if(w>250||w<=0)return;let j=D.maxDpr();if(Math.abs(j-K)>0.01)K=j,C=null,H(K);if(J>0){J--;return}if(Y[X]=w,X=(X+1)%Y.length,N=Math.min(N+1,Y.length),N<Y.length)return;if(Q>0){Q--,q="hold (not fill-bound)";return}let I=P();if(I>fE){if(E=0,L++,W>0){W=0,U=Math.min(U*2,3600),H(G),q="probe undone";return}if(L<30)return;if(C===null)C=M,O=I,R=!1;else if(I<O*0.93)R=!0;if(M>F()+0.01){H(B(M,I>30?2:1)),q="dpr ↓";return}if(!R){H(C),C=null,Q=Z,Z=Math.min(Z*2,14400),q="hold (not fill-bound)";return}if(L>=90&&!$.tierPinned&&D.tier()!=="low")D.setTier(D.tier()==="high"?"medium":"low"),K=D.maxDpr(),C=null,H(K),J=120,q="tier ↓";return}if(L=0,C=null,W>0)W--;if(I<yE){if(E++,E>=U&&M<K-0.01){G=M,W=180,H(V(M)),q="probe ↑";return}if(W===0)q="ok"}else E=0},reset(){A(),J=Math.max(J,60),C=null},dpr:()=>M,status:()=>$.enabled?q:"off"}}function m8(){let D=document.createElement("div");D.id="skim-stats",D.style.cssText="position:fixed;left:calc(env(safe-area-inset-left) + 76px);top:calc(env(safe-area-inset-top) + 6px);z-index:99;font:600 12px/1.35 ui-monospace,Menlo,monospace;color:#fff;background:rgba(0,0,0,.62);padding:6px 8px;border-radius:6px;white-space:pre;pointer-events:auto;-webkit-user-select:none;user-select:none",document.body.appendChild(D);let $=!0;D.addEventListener("pointerdown",(X)=>{X.stopPropagation(),$=!$,D.style.fontSize=$?"12px":"9px"});let Y=0;return{update(X){let N=performance.now();if(N-Y<500)return;Y=N;let{stats:K,gpu:M}=X,J=M&&M.total!==void 0?`gpu ${M.total.toFixed(1)}ms (scene ${(M.scene??0).toFixed(1)} post ${(M.post??0).toFixed(1)})
`:"";D.textContent=`${X.fps.toFixed(0).padStart(3)} fps   ${X.tier.toUpperCase()}  dpr ${X.dpr.toFixed(2)}
frame p50 ${K.interval(0.5).toFixed(1)}  p95 ${K.interval(0.95).toFixed(1)}  max ${K.interval(1).toFixed(0)} ms
cpu   p50 ${K.cpu(0.5).toFixed(1)}  p95 ${K.cpu(0.95).toFixed(1)} ms
`+J+`calls ${X.calls}  tris ${(X.triangles/1000).toFixed(0)}k  tex ${X.textures}  prog ${X.programs}
${X.width}×${X.height}px  adapt: ${X.adaptive}
${X.phase}${X.extra?"  "+X.extra:""}`}}}var T2=4,r3=8,c3=0.293,bE=14.5,hE=-5.3,Q0=9.6,F4=(D,$)=>Math.sqrt(D*D+$*$)-$,gY=14,xE=37,p8=1.3,gE=6.1,mE=-12,pE=-16,uE=0.6,u8=3.3,lE=[0.4,1,0.9,0.62,0.8,0.5],l8={morningGlass:{size:0.85,chop:0.55},goldenHour:{size:1,chop:1},southSwell:{size:1.12,chop:1.35}};function d8(D,$){let Y=l8[$]??l8.goldenHour,X=t7(D*7919+13),N=Math.PI*2,K=[{id:0,amplitude:0.055*Y.chop,wavelength:31,phase:X()*N,dirX:0.14,dirZ:-0.99,tStart:-1e9,tEnd:1e9},{id:1,amplitude:0.04*Y.chop,wavelength:13,phase:X()*N,dirX:-0.31,dirZ:-0.95,tStart:-1e9,tEnd:1e9},{id:2,amplitude:0.026*Y.chop,wavelength:7.3,phase:X()*N,dirX:0.5,dirZ:-0.866,tStart:-1e9,tEnd:1e9},{id:3,amplitude:0.016*Y.chop,wavelength:4.1,phase:X()*N,dirX:-0.64,dirZ:-0.768,tStart:-1e9,tEnd:1e9}],M=(B,V)=>t7((Math.imul(D|0,73856093)^Math.imul(B|0,19349663)^Math.imul(V,83492791))>>>0)(),J=(B)=>(B%6+6)%6===0,L=(B)=>-3.6-1.8*M(B,3),E=(B)=>Math.sqrt(xE-L(B)),U=(B)=>gY+B*Q0,W=U(0)+E(0)/c3,G=new Map;function C(B){let V=G.get(B);if(V)return V;let A=J(B),H=J(B-1),P=((B+1)%6+6)%6,w=Math.min(1,lE[P]*(A?1:0.88+0.24*M(B,1))),j=(0.4+1.5*w*w)*Y.size*(A?0.95+0.1*M(B,2):1),I=A?L(B):-2.2-3.4*w-1.2*M(B,3),T=A?0.58+0.08*M(B,4):H?uE+0.06*M(B,4):0.4+0.3*M(B,4),_=A?26+8*M(B,5):H?pE-6*M(B,5):(M(B,5)-0.5)*150,k=E(B)-p8*c3,z=A?I+k*k+T*F4(_,6):20+15*j+4*M(B,6),f;if(A)f=U(B)+E(B)/c3;else if(H){let p=z-T*F4(mE-_,6);f=U(B-1)+p8+gE+Math.sqrt(Math.max(p-I,1))/c3}else f=W+B*Q0+(M(B,7)-0.5)*2.4;if(V={id:B,tApex:f,height:j,size:w,peakX:_,breakZ:z,breakZMin:14+4*j,peelSlope:T,apexZ:I,oblique:A?0.0015:H?0:(M(B,8)-0.5)*0.012,phase:B===0?0:M(B,9)*N},G.size>256)G.clear();return G.set(B,V),V}let O=6,R=new Float64Array(O).fill(NaN),Q=Array(O).fill([]),Z=0;function q(B){for(let j=0;j<O;j++)if(R[j]===B)return Q[j];let V=B+hE/c3,A=B+bE/c3,H=Math.floor((V-W-8)/Q0),P=Math.ceil((A-W+8)/Q0),w=[];for(let j=H;j<=P;j++){let I=C(j);if(I.tApex>V&&I.tApex<A)w.push(I)}w.sort((j,I)=>j.tApex-I.tApex);while(w.length>r3)w.pop();return R[Z]=B,Q[Z]=w,Z=(Z+1)%O,w}let F=(B)=>B.tApex-Math.sqrt(B.breakZ-B.apexZ)/c3;return{seed:D,spot:$,trains:()=>K,setWaves:q,runStart(B){let V=6*Q0,A=Math.ceil((B-(gY-u8))/V-0.000000001);return gY-u8+A*V},nextSetIn(B){let V=Math.floor((B-W)/Q0)-1;for(let A=V;A<V+14;A++){let H=C(A);if(H.size<0.8)continue;let P=F(H);if(P>=B)return P-B}return 0}}}var dE=`
#ifndef SKIM_WATER_CHUNK
#define SKIM_WATER_CHUNK
#define WATER_MAX_TRAINS ${T2}
#define WATER_MAX_WAVES ${r3}
#define WATER_B ${c3.toFixed(4)}
#define WATER_R_BACK 0.55
#define WATER_LIP_JOIN 0.559
uniform float uWaterTime;
uniform vec4 uTrainA[WATER_MAX_TRAINS]; // amplitude, k, omega, phase
uniform vec2 uTrainD[WATER_MAX_TRAINS]; // direction (x, z)
uniform vec4 uWaveA[WATER_MAX_WAVES];   // q at uWaterTime, peakX, height, apexZ
uniform vec4 uWaveB[WATER_MAX_WAVES];   // breakZ, peelSlope, oblique, phase
uniform vec4 uWaveC[WATER_MAX_WAVES];   // breakZMin, strength, active, id mod 64

// smoothstep that is well defined when e0 > e1 (GLSL's builtin is not)
float waterSS(float e0, float e1, float x) {
  float k = clamp((x - e0) / (e1 - e0), 0.0, 1.0);
  return k * k * (3.0 - 2.0 * k);
}
float waterSech2(float u) {
  float a = exp(-abs(u));
  float a2 = a * a;
  return 4.0 * a2 / ((1.0 + a2) * (1.0 + a2));
}
float waterSoftplus(float u) { return max(u, 0.0) + log(1.0 + exp(-abs(u))); }
float waterSabs(float v, float k) { return sqrt(v * v + k * k) - k; }

float waterSeabed(vec2 xz) {
  float z = xz.y;
  float y = -0.006 * z + 0.058 * waterSoftplus(-z / 2.0) - 0.0402 - 0.276 * waterSoftplus((z - 24.0) / 6.0);
  return clamp(y, -9.0, 3.0);
}

struct WaterWave {
  float q; float zA; float zc; float d; float zBk; float tauB; float sB;
  float Hc; float Hpre; float Lf; float Lb; float toe;
  float hump; float film; float u; float fade; float c;
};

// Evaluate set wave i at (xz, t). still = still-water depth at z (−seabed).
WaterWave waterWave(int i, vec2 xz, float t, float still) {
  vec4 A = uWaveA[i];
  vec4 Bp = uWaveB[i];
  vec4 C = uWaveC[i];
  float x = xz.x;
  float z = xz.y;
  float ph = Bp.w;
  WaterWave o;
  float q = A.x - WATER_B * (t - uWaterTime) + Bp.z * x;
  float zA = A.w + waterSS(5.0, 1.5, q) * (1.2 * sin(0.19 * x + ph) + 0.6 * sin(0.47 * x + 2.3 * ph));
  float qp = max(q, 0.0);
  float zc = zA + qp * qp;
  float d = z - zc;
  float zb = Bp.x - Bp.y * waterSabs(x - A.y, 6.0);
  float zBk = 0.5 * (zb + C.x + sqrt((zb - C.x) * (zb - C.x) + 4.0));
  float qB = sqrt(zBk - zA);
  float tauB = (qB - q) / WATER_B;
  float ex = (x - A.y) / 70.0;
  float env = 0.55 + 0.45 * exp(-ex * ex);
  float fadeIn = waterSS(14.5, 13.0, q);
  float fadeOut = waterSS(-5.3, -4.2, q);
  float grow = 0.5 + 0.5 * waterSS(170.0, zBk + 3.0, zc);
  float sB = waterSS(0.55, 1.6, tauB);
  float shore = mix(0.3, 1.0, waterSS(zA + 8.0, zBk, zc)) * waterSS(zA + 0.5, zA + 7.0, zc);
  float Hpre = A.z * env * fadeIn * grow;
  float Hc = Hpre * mix(1.0, 0.58, sB) * shore;
  float sP = waterSS(-7.0, -0.6, tauB);
  float sC = waterSS(-0.8, 0.05, tauB);
  float Lf = mix(mix(7.0, 0.85 * Hc + 0.15, sP), 0.34 * Hc + 0.06, sC);
  Lf = mix(Lf, Hc + 0.3, sB);
  float Lb = mix(9.0, 3.0 + 1.5 * Hc, sP);
  float f = waterSech2(d / (d < 0.0 ? Lf : Lb));
  float pulse = waterSS(0.7, 1.3, tauB) * (1.0 - waterSS(1.6, 3.6, tauB));
  float pile = 0.16 * Hpre * shore * pulse * waterSech2((d + 0.9 * Hpre) / (0.7 * Hpre + 0.2));
  float trough = -0.13 * Hc * sP * (1.0 - sB) * waterSech2((d + 1.7 * Lf + 1.6) / 2.6) * waterSS(0.25, 0.9, still);
  float lead = min(1.2, 0.35 * (zc - zA));
  float zf = q > 0.0 ? zc - lead : zA + WATER_R_BACK * q * q;
  float u = z - zf;
  float thMax = (0.035 + 0.07 * C.y) * (q > 0.0 ? 1.0 : exp(0.45 * q));
  float filmRaw = u > 0.0 ? thMax * (1.0 - exp(-u / 2.0)) : max(thMax * u / 2.0, -0.3);
  o.q = q; o.zA = zA; o.zc = zc; o.d = d; o.zBk = zBk; o.tauB = tauB; o.sB = sB;
  o.Hc = Hc; o.Hpre = Hpre; o.Lf = Lf; o.Lb = Lb; o.toe = 2.0 * Lf + 0.4 + 1.3 * Hpre * pulse;
  o.hump = Hc * f + pile + trough;
  o.fade = fadeOut * fadeIn * C.z;
  o.film = mix(-0.3, filmRaw, o.fade);
  o.hump *= C.z;
  o.u = u; o.c = 2.0 * qp * WATER_B;
  return o;
}

// Cheap kinematics of wave i at x: (crest z, q, apex-line z). Same formulas as waterWave.
vec3 waterCrest(int i, float x, float t) {
  vec4 A = uWaveA[i];
  vec4 Bp = uWaveB[i];
  float q = A.x - WATER_B * (t - uWaterTime) + Bp.z * x;
  float zA = A.w + waterSS(5.0, 1.5, q) * (1.2 * sin(0.19 * x + Bp.w) + 0.6 * sin(0.47 * x + 2.3 * Bp.w));
  float qp = max(q, 0.0);
  return vec3(zA + qp * qp, q, zA);
}
// Swash front of wave i: (metres behind the front (>0 = film side), q, fade). Same formulas as waterWave.
vec3 waterFront(int i, vec2 xz, float t) {
  vec3 c = waterCrest(i, xz.x, t);
  float lead = min(1.2, 0.35 * (c.x - c.z));
  float zf = c.y > 0.0 ? c.x - lead : c.z + WATER_R_BACK * c.y * c.y;
  return vec3(xz.y - zf, c.y, waterSS(14.5, 13.0, c.y) * waterSS(-5.3, -4.2, c.y) * uWaveC[i].z);
}

float waterLipKappa(WaterWave v) {
  return waterSS(-0.5, -0.1, v.tauB) * (1.0 - waterSS(1.25, 1.75, v.tauB)) * waterSS(0.2, 0.45, v.Hc);
}
float waterLipTheta(WaterWave v) { return mix(1.75, -0.75, waterSS(-0.35, 0.85, v.tauB)); }

// The thrown lip. For a vertex at rest offset v.d from the crest returns the
// displacement (shoreward, up) that folds the sheet over the tube; zero outside the
// lip band d ∈ (−0.8·Lf, Hc). lipU: 0 off the lip, → 1 at the tip (top side > 0, underside < 0).
vec2 waterLip(WaterWave v, out float lipU) {
  lipU = 0.0;
  float kappa = waterLipKappa(v);
  float wf = 0.8 * v.Lf;
  float wb = v.Hc;
  if (kappa < 0.002 || v.d <= -wf || v.d >= wb) return vec2(0.0);
  float thTip = waterLipTheta(v);
  float yJ = WATER_LIP_JOIN * v.Hc;
  float rin = 0.78 * (v.Hc - yJ);
  vec2 ct = vec2(wf + rin, yJ);
  vec2 rest = vec2(-v.d, v.Hc * waterSech2(v.d / (v.d < 0.0 ? v.Lf : v.Lb)));
  vec2 tgt;
  if (v.d <= 0.0) {
    // underside: tip → tube ceiling → joins the face at polar angle π
    float uu = -v.d / wf;
    float th = mix(thTip, 3.14159265, uu);
    tgt = ct + rin * vec2(cos(th), sin(th));
    lipU = -(1.0 - uu);
  } else {
    float vv = v.d / wb;
    const float thTop = 1.92;
    float th0 = 0.14 * v.Hc;
    float rA = rin + th0 * waterSS(0.0, 0.9, thTop - thTip);
    vec2 pA = ct + rA * vec2(cos(thTop), sin(thTop));
    if (vv < 0.55) {
      // top side: arc from the tip back over the tube, thickening
      float th = mix(thTip, thTop, vv / 0.55);
      float r = rin + th0 * waterSS(0.0, 0.9, th - thTip);
      tgt = ct + r * vec2(cos(th), sin(th));
    } else {
      // blend back into the wave's back
      float a = (vv - 0.55) / 0.45;
      vec2 pJ = vec2(-wb, v.Hc * waterSech2(wb / v.Lb));
      vec2 pK = pA + vec2(-0.94, -0.34) * clamp((pA.y - pJ.y) / 0.34, 0.0, 0.5 * wb);
      tgt = (1.0 - a) * (1.0 - a) * pA + 2.0 * a * (1.0 - a) * pK + a * a * pJ;
    }
    lipU = 1.0 - vv;
  }
  lipU *= kappa;
  return kappa * (tgt - rest);
}

float waterChop(vec2 xz, float t, float still) {
  float h = 0.0;
  for (int i = 0; i < WATER_MAX_TRAINS; i++) {
    vec4 a = uTrainA[i];
    h += a.x * sin(a.y * dot(uTrainD[i], xz) - a.z * t + a.w);
  }
  return h * waterSS(0.15, 1.6, still);
}

// Unclamped surface (dips below the sand where dry, so meshes cut cleanly at the edge).
float waterRaw(vec2 xz, float t) {
  float b = waterSeabed(xz);
  float still = -b;
  float film = -0.3;
  float humps = 0.0;
  for (int i = 0; i < WATER_MAX_WAVES; i++) {
    if (uWaveC[i].z < 0.5) continue;
    WaterWave v = waterWave(i, xz, t, still);
    film = max(film, v.film);
    humps += v.hump;
  }
  float base = max(waterChop(xz, t, still), b + film);
  return base + clamp((base - b) / 0.12, 0.0, 1.0) * humps;
}
float waterHeight(vec2 xz, float t) { return max(waterRaw(xz, t), waterSeabed(xz)); }
float waterDepth(vec2 xz, float t) { return waterRaw(xz, t) - waterSeabed(xz); }
vec3 waterNormal(vec2 xz, float t) {
  const float e = 0.08;
  float hx = waterHeight(xz + vec2(e, 0.0), t) - waterHeight(xz - vec2(e, 0.0), t);
  float hz = waterHeight(xz + vec2(0.0, e), t) - waterHeight(xz - vec2(0.0, e), t);
  return normalize(vec3(-hx, 2.0 * e, -hz));
}

struct WaterSurf {
  float raw;       // unclamped surface height
  float height;    // max(raw, seabed)
  float depth;     // raw − seabed (≤ 0 = dry)
  float seabed;
  float foam;      // 0..1 (contract foam)
  float breaking;  // 0..1
  float wetness;   // 0..1
  float white;     // 0..1 whitewash coverage (broken water + its decaying trail)
  float front;     // 0..1 foam line at the swash front
  float gate;      // 0..1 enough water for waves
};

WaterSurf waterSurf(vec2 xz, float t) {
  float z = xz.y;
  float b = waterSeabed(xz);
  float still = -b;
  float film = -0.3;
  float humps = 0.0;
  float noFoam = 1.0;
  float brk = 0.0;
  float front = 0.0;
  float wet = 0.7 * waterSS(-5.0, 0.5, z);
  for (int i = 0; i < WATER_MAX_WAVES; i++) {
    if (uWaveC[i].z < 0.5) continue;
    WaterWave v = waterWave(i, xz, t, still);
    film = max(film, v.film);
    humps += v.hump;
    float tp = (sqrt(max(z - v.zA, 0.0)) - v.q) / WATER_B;
    float tauLoc = v.d > 0.0 ? v.tauB - tp : v.tauB;
    float W = waterSS(0.55, 1.0, tauLoc) * waterSS(-v.toe, -v.toe + 0.4, v.d) * exp(-max(tp, 0.0) / 4.5) * v.fade;
    noFoam *= 1.0 - W;
    float bw = v.d < 0.0 ? v.toe : 0.8 * v.Lb;
    float bk = waterSS(-0.6, 0.0, v.tauB) * (1.0 - 0.6 * waterSS(1.5, 6.0, v.tauB)) * exp(-(v.d / bw) * (v.d / bw)) * waterSS(0.08, 0.3, v.Hc);
    brk = max(brk, bk);
    float fl = v.u > 0.0 ? exp(-v.u / 0.7) * (v.q > 0.0 ? 1.0 : exp(0.6 * v.q)) * v.fade * waterSS(0.4, 1.4, v.tauB) : 0.0;
    front = max(front, fl);
    float reached = v.q > 0.0 ? waterSS(0.0, 0.3, v.u) : waterSS(v.zA - 0.3, v.zA + 0.5, z);
    float ts = (-sqrt(max(z - v.zA, 0.0) / WATER_R_BACK) - v.q) / WATER_B;
    wet = max(wet, reached * (1.0 - 0.85 * waterSS(0.0, 16.0, ts)) * v.fade);
  }
  float base = max(waterChop(xz, t, still), b + film);
  WaterSurf s;
  s.gate = clamp((base - b) / 0.12, 0.0, 1.0);
  s.raw = base + s.gate * humps;
  s.seabed = b;
  s.height = max(s.raw, b);
  s.depth = s.raw - b;
  float wetD = clamp(s.depth / 0.02, 0.0, 1.0);
  s.breaking = s.depth > 0.0 ? brk * s.gate : 0.0;
  s.white = 1.0 - noFoam;
  s.front = front;
  s.foam = s.depth > 0.0 ? clamp(s.white + 0.5 * brk + 0.8 * front, 0.0, 1.0) * wetD : 0.0;
  s.wetness = max(wet, wetD);
  return s;
}

float waterFoam(vec2 xz, float t) { return waterSurf(xz, t).foam; }
float waterBreaking(vec2 xz, float t) { return waterSurf(xz, t).breaking; }
float waterWetness(vec2 xz, float t) { return waterSurf(xz, t).wetness; }

// Signed distance (m, along z) behind the nearest live swash front: > 0 on the film
// side, < 0 on sand the front has not reached. For wet-sand sheen / foam-edge effects.
float waterSwashEdge(vec2 xz, float t) {
  float e = -1e3;
  for (int i = 0; i < WATER_MAX_WAVES; i++) {
    if (uWaveC[i].z < 0.5) continue;
    WaterWave v = waterWave(i, xz, t, 1.0);
    if (v.fade > 0.5 && v.q < 4.0) e = max(e, v.u);
  }
  return e;
}
#endif
`;function c8(){let D={uWaterTime:{value:0},uTrainA:{value:Array(T2*4).fill(0)},uTrainD:{value:Array(T2*2).fill(0)},uWaveA:{value:Array(r3*4).fill(0)},uWaveB:{value:Array(r3*4).fill(0)},uWaveC:{value:Array(r3*4).fill(0)}};return{glsl:dE,uniforms:D}}var n8=9.81,z2=c3,pY=0.55,YD=0.08,i8=0.559,y5=(D,$,Y)=>D+($-D)*Y;function mY(D){let $=Math.exp(-Math.abs(D)),Y=$*$;return 4*Y/((1+Y)*(1+Y))}function s8(D){return Math.max(D,0)+Math.log(1+Math.exp(-Math.abs(D)))}function XD(D,$){let Y=-0.006*$+0.058*s8(-$/2)-0.0402-0.276*s8(($-24)/6);return T6(Y,-9,3)}var cE=()=>({q:0,zA:0,zc:0,d:0,zBk:0,tauB:0,sB:0,Hc:0,Hpre:0,Lf:1,Lb:1,toe:1,hump:0,film:0,u:0,fade:0,c:0});function ND(D,$,Y,X,N,K){let M=D.phase,J=z2*(D.tApex-X)+D.oblique*$,L=D.apexZ+s6(5,1.5,J)*(1.2*Math.sin(0.19*$+M)+0.6*Math.sin(0.47*$+2.3*M)),E=Math.max(J,0),U=L+E*E,W=Y-U,G=D.breakZ-D.peelSlope*F4($-D.peakX,6),C=0.5*(G+D.breakZMin+Math.sqrt((G-D.breakZMin)*(G-D.breakZMin)+4)),R=(Math.sqrt(C-L)-J)/z2,Q=0.55+0.45*Math.exp(-(($-D.peakX)/70)*(($-D.peakX)/70)),Z=s6(14.5,13,J),q=s6(-5.3,-4.2,J),F=0.5+0.5*s6(170,C+3,U),B=s6(0.55,1.6,R),V=y5(0.3,1,s6(L+8,C,U))*s6(L+0.5,L+7,U),A=D.height*Q*Z*F,H=A*y5(1,0.58,B)*V,P=s6(-7,-0.6,R),w=s6(-0.8,0.05,R),j=y5(y5(7,0.85*H+0.15,P),0.34*H+0.06,w);j=y5(j,H+0.3,B);let I=y5(9,3+1.5*H,P),T=mY(W/(W<0?j:I)),_=s6(0.7,1.3,R)*(1-s6(1.6,3.6,R)),k=0.16*A*V*_*mY((W+0.9*A)/(0.7*A+0.2)),z=-0.13*H*P*(1-B)*mY((W+1.7*j+1.6)/2.6)*s6(0.25,0.9,N),f=Math.min(1.2,0.35*(U-L)),p=J>0?U-f:L+pY*J*J,a=Y-p,i=(0.035+0.07*T6(D.height/1.4,0,1))*(J>0?1:Math.exp(0.45*J)),d=a>0?i*(1-Math.exp(-a/2)):Math.max(i*a/2,-0.3);return K.q=J,K.zA=L,K.zc=U,K.d=W,K.zBk=C,K.tauB=R,K.sB=B,K.Hc=H,K.Hpre=A,K.Lf=j,K.Lb=I,K.toe=2*j+0.4+1.3*A*_,K.hump=H*T+k+z,K.film=y5(-0.3,d,q*Z),K.u=a,K.fade=q*Z,K.c=2*E*z2,K}function o8(D){return s6(-0.5,-0.1,D.tauB)*(1-s6(1.25,1.75,D.tauB))*s6(0.2,0.45,D.Hc)}function nE(D){return y5(1.75,-0.75,s6(-0.35,0.85,D.tauB))}var a8=(D,$)=>{let Y=c8(),X=cE(),N=[],K=6,M=new Float64Array(6).fill(NaN),J=[,,,,,,].fill(N),L=0,E=(q)=>{for(let V=0;V<6;V++)if(M[V]===q)return J[V];let F=$.setWaves?$.setWaves(q):N,B=F.length>r3?F.slice(0,r3):F;return M[L]=q,J[L]=B,L=(L+1)%6,B};function U(q,F,B,V){let A=$.trains(B),H=0;for(let P=0;P<A.length&&P<T2;P++){let w=A[P],j=2*Math.PI/w.wavelength;H+=w.amplitude*Math.sin(j*(w.dirX*q+w.dirZ*F)-Math.sqrt(n8*j)*B+w.phase)}return H*s6(0.15,1.6,V)}function W(q,F,B){let V=XD(q,F),A=-V,H=E(B),P=-0.3,w=0;for(let I=0;I<H.length;I++){let T=ND(H[I],q,F,B,A,X);if(T.film>P)P=T.film;w+=T.hump}let j=Math.max(U(q,F,B,A),V+P);return j+T6((j-V)/0.12,0,1)*w}function G(q,F,B){return Math.max(W(q,F,B),XD(q,F))}function C(q,F,B,V){let A=(w,j)=>{let I=ND(q,F,0,w,1,X),T=I.zc,_=W(F,T,w);I=ND(q,F,T,w,-XD(F,T),X);let k=o8(I),z=nE(I),f=0.78*(1-i8)*I.Hc,p=0.8*I.Lf+f+f*Math.cos(z),a=i8*I.Hc+f*Math.sin(z);return j.x=F,j.z=T-k*p,j.y=_+k*(a-I.Hc),I},H=0.02;A(B+0.02,O);let P=A(B,V.pos);return V.vel.x=0,V.vel.y=(O.y-V.pos.y)/0.02,V.vel.z=(O.z-V.pos.z)/0.02,V.waveId=q.id,V.strength=o8(P),V.whitewash=s6(0.55,1,P.tauB)*P.fade,V.crestZ=P.zc,V.height=P.Hc,V.speed=P.c,V.sinceBreak=P.tauB,V}let O={x:0,y:0,z:0},R=()=>({waveId:-1,strength:0,whitewash:0,pos:{x:0,y:0,z:0},vel:{x:0,y:0,z:0},crestZ:0,height:0,speed:0,sinceBreak:-1000});function Q(q,F,B,V){let A=V??{height:0,normal:{x:0,y:1,z:0},velocity:{x:0,y:0,z:0},foam:0,breaking:0,depth:0,wetness:0,seabed:0},H=XD(q,F),P=-H,w=E(B),j=-0.3,I=0,T=1,_=0,k=0,z=0.7*s6(-5,0.5,F),f=0,p=0,a=0,g=null,i=1e9;for(let _6=0;_6<w.length;_6++){let c6=w[_6],y6=ND(c6,q,F,B,P,X);if(y6.film>j)j=y6.film;I+=y6.hump;let m6=(Math.sqrt(Math.max(F-y6.zA,0))-y6.q)/z2,g6=y6.d>0?y6.tauB-m6:y6.tauB,l=s6(0.55,1,g6)*s6(-y6.toe,-y6.toe+0.4,y6.d)*Math.exp(-Math.max(m6,0)/4.5)*y6.fade;T*=1-l;let $6=y6.d<0?y6.toe:0.8*y6.Lb,E6=s6(-0.6,0,y6.tauB)*(1-0.6*s6(1.5,6,y6.tauB))*Math.exp(-(y6.d/$6)*(y6.d/$6))*s6(0.08,0.3,y6.Hc);if(E6>_)_=E6;let r=y6.u>0?Math.exp(-y6.u/0.7)*(y6.q>0?1:Math.exp(0.6*y6.q))*y6.fade*s6(0.4,1.4,y6.tauB):0;if(r>k)k=r;let q6=y6.q>0?s6(0,0.3,y6.u):s6(y6.zA-0.3,y6.zA+0.5,F),R6=(-Math.sqrt(Math.max(F-y6.zA,0)/pY)-y6.q)/z2,s=q6*(1-0.85*s6(0,16,R6))*y6.fade;if(s>z)z=s;let K6=Math.max(P,0.25)+Math.max(y6.hump,0);f-=y6.c*Math.min(Math.max(y6.hump,0)/K6,1.1);let y=y6.u>0?Math.exp(-y6.u/6)*y6.fade:0;if(y>a)a=y,p=y6.q>0?-y6.c:-2*pY*y6.q*z2;let Z6=Math.abs(y6.d)+(y6.q>0?0:1000);if(Z6<i)i=Z6,g=c6}let d=Math.max(U(q,F,B,P),H+j),u=T6((d-H)/0.12,0,1),b=d+u*I,n=b-H,x=T6(n/0.02,0,1);A.height=Math.max(b,H),A.depth=n,A.seabed=H,A.breaking=n>0?_*u:0,A.foam=n>0?T6(1-T+0.5*_+0.8*k,0,1)*x:0,A.wetness=Math.max(z,x);let G6=G(q+YD,F,B)-G(q-YD,F,B),A6=G(q,F+YD,B)-G(q,F-YD,B);iE(A.normal,-G6,2*YD,-A6);let O6=s6(0.5,0.1,P)*x;A.velocity.x=0,A.velocity.y=n>0?(G(q,F,B+0.02)-A.height)/0.02:0,A.velocity.z=n>0?y5(f*u,p*a+f*u,O6):0;let b6=A.lip??(A.lip=R());if(g)C(g,q,B,b6);else b6.waveId=-1,b6.strength=0,b6.whitewash=0,b6.sinceBreak=-1000;return A}function Z(q,F){let B=E(F),V=[];for(let A of B){let H=ND(A,q,0,F,1,X);if(H.q<=0.3||H.fade<=0)continue;let P=A.apexZ+H.q*H.q,w=(A.breakZ-P)/A.peelSlope,j=w>0?Math.sqrt((w+6)*(w+6)-36):-1,I=P<A.breakZMin+0.5;V.push({id:A.id,crestZ:H.zc,height:H.Hc,speed:H.c,breaking:s6(-0.6,0.2,H.tauB),xMin:-1e4,xMax:1e4,peakX:A.peakX,breakXMin:I?-1e4:j>=0?A.peakX-j:1,breakXMax:I?1e4:j>=0?A.peakX+j:-1,atX:q})}return V.sort((A,H)=>A.crestZ-H.crestZ),V}return{seed:D,sets:$,sample:Q,heightAt:G,seabedAt:XD,waves:(q)=>Z(0,q),wavesAt:Z,lipAt(q,F,B,V){let A=E(B);for(let H=0;H<A.length;H++)if(A[H].id===q)return C(A[H],F,B,V??R());return null},shader:Y,updateUniforms(q){let F=Y.uniforms;F.uWaterTime.value=q;let B=$.trains(q),V=F.uTrainA.value,A=F.uTrainD.value;for(let I=0;I<T2;I++){let T=B[I],_=T?2*Math.PI/T.wavelength:1;V[I*4+0]=T?T.amplitude:0,V[I*4+1]=_,V[I*4+2]=Math.sqrt(n8*_),V[I*4+3]=T?T.phase:0,A[I*2+0]=T?T.dirX:0,A[I*2+1]=T?T.dirZ:-1}let H=E(q),P=F.uWaveA.value,w=F.uWaveB.value,j=F.uWaveC.value;for(let I=0;I<r3;I++){let T=H[I];P[I*4+0]=T?z2*(T.tApex-q):0,P[I*4+1]=T?T.peakX:0,P[I*4+2]=T?T.height:0,P[I*4+3]=T?T.apexZ:0,w[I*4+0]=T?T.breakZ:40,w[I*4+1]=T?T.peelSlope:0.5,w[I*4+2]=T?T.oblique:0,w[I*4+3]=T?T.phase:0,j[I*4+0]=T?T.breakZMin:20,j[I*4+1]=T?T6(T.height/1.4,0,1):0,j[I*4+2]=T?1:0,j[I*4+3]=T?(T.id%64+64)%64:0}}}};function iE(D,$,Y,X){let N=Math.hypot($,Y,X)||1;D.x=$/N,D.y=Y/N,D.z=X/N}var n7={input:{defaultAspect:1.7777777777777777,flickWindowMs:120,velWindowMs:80,staleMs:70,historyMs:320,palmPx:110,roleDy:0.07,strideMin:0.05,strideFull:0.2,reverse:0.025,strideMinMs:110,strideMaxMs:650,flickMin:0.045,flickMinSpeed:0.3,throwGuardMs:350,mountSoloMs:140,pumpBackHeldMs:110,popV:0.9,popVFull:2.6,popTravel:0.045,popCooldownMs:450,popReleaseV:0.7,popPairMs:160,tapTravel:0.03,tapMs:300,keySteerRate:5,keyFront:{x:0.5,y:0.42},keyBack:{x:0.5,y:0.72},keyThrowSpeed:2.6},control:{maxTwist:0.5,maxSlide:0.13,slideRecenter:2.2,deadzone:0.07,maxTrim:0.12,steerRate:14,spreadNeutral:0.3,spreadWide:0.55},run:{startZ:-22,jog:2.5,capSloppy:7.2,capMax:9.4,strideKick:1.3,decay:1,strideLength:4.4,autoThrowDepth:0.06,autoThrowZ:4},throw:{softSpeed:0.8,perfectSpeed:1.6,perfectAngle:0.3,digAngle:0.85,ahead:1.6,side:-0.35,perfectBoost:0.9,flatBoost:0.5,softFactor:0.72,digSpeed:2.6,bufferDist:5,wetness:0.75,chase:1.1},mount:{minTime:0.12,perfectMin:0.3,perfectMax:1.25,goodMin:-0.35,goodMax:2,reachMax:3.3,lateGrace:0.9,lateSketchy:0.25,spreadMin:0.12,spreadMax:0.8,keepPerfect:1,keepGood:0.93,keepSketchy:0.74,perfectBonus:0.7,jumpTime:0.2,jumpHeight:0.32,timeout:4},board:{g:9.81,rideHeight:0.04,maxSpeed:22,slopeGain:0.85,maxSlope:1.3,dragBase:0.24,dragQuad:0.0075,dragSlow:1.4,slowSpeed0:3.4,slowSpeed1:1.2,dragDamp:2.4,dragDry:9.5,dryDepth:0.004,dragFree:1.25,planeSpeed:3.7,sinkSpeed:1.6,sinkDepth0:0.3,sinkDepth1:1,dragSink:2.2,deepDepth0:2.15,deepDepth1:3.8,dragDeep:4.5,pushBase:0.12,pushBreak:1.5,pushLow:0.35,pushLift0:0.35,pushLift1:0.9,grip:7.5,gripFree:1.6,carveKeep:0.9,carveDrag:0.55,turnRate:2.3,turnRateFast:1.7,pivotBoost:0.45,edgeRate:9,edgeLean:0.5,trimDrag:0.25,pumpDeadband:0.015,pumpDrive:0.95,pumpMash:0.8,pumpFloat:0.55,pumpKick:1,pumpKickSlope:0.22,pumpBog:0.6,pumpFlat:0.14,pumpRhythm:0.42,pumpMashPenalty:0.12,gAir:9.2,launchMinVy:2,launchRelV:1.8,popBase:1.5,popStrength:1.2,popKeep:1,popLip:1.2,popMemory:0.3,popMaxVy:6.2,popHold:0.45,popClimbMax:4.2,popClimbDecay:11,airPitchRange:0.55,airPitchRate:7,airAssist:0.6,airPush:1.6,airYawRate:1.1,airDrag:0.02,wobbleDecay:0.6,wobbleRecover:0.25,wobbleWipe:0.45,wobbleSteerWipe:0.9,wobbleSteerTime:0.35,slamBreaking:0.7,slamClosing:6,slamSpeed:6,slamCooldown:1.6},landing:{pitchTol:0.24,yawTol:0.7,impactFree:6.5,impactScale:7,zoneWhitewash:1.6,zoneDry:0.6,perfect:0.45,good:1,sketchy:1.9,hopTime:0.4,boostPerfect:1.6,boostGood:0.6,sketchyKeep:0.78,transition:0.45},state:{waveLift:0.28,waveSlope:0.14,waveDepth:0.25,waveOff:0.7,stallSpeed:1.5,wipeoutTime:1.6,restartDelay:0.25,airPhaseTime:0.7,airPhaseLate:0.85,slowMoVy0:4.6,slowMoVy1:5.8,slowMoScale:0.42,slowMoApex0:1.4,slowMoApex1:3.4},score:{perMetre:3,maxMultiplier:9,flowSpeedMin:5.5,flowSpeedFull:10,flowRate:0.17,flowDrainSpeed:4,flowDrain:0.07,flowPerfectLanding:1,flowGoodLanding:0.6,flowBonus:0.25,flowWrap:0.5,perfectThrow:100,goodThrow:40,cleanMount:100,goodMount:40,airPerMetreHigh:120,airMinHeight:0.35,landPerfect:100,landGood:55,landSketchy:20,landPerMetre:10,comboStep:0.5,wrap:300,wrapMinOut:14,wrapBack:8,wrapWaveTime:0.9,soulCarve:150,soulTime:1.4,soulLift:0.35,soulVy:0.9,soulSpeed:6,soulCooldown:3.5,storageKey:"skimline.bests.v1"},auto:{strideEvery:0.26,front:{x:0.5,y:0.42},back:{x:0.5,y:0.72},aspect:1.7777777777777777,steerGain:2.2,faceAngle:0.5,cruiseWeave:0.3,faceTime:1.1,pocketAir:5,pocketWrap:13,lineMax:0.5,minWave:0.3,airsBeforeWrap:1,wrapDepth:2,wrapSpeed:4.2,wrapZ:62,meetDepth:1.95,meetTime:4.4,meetSpeed:3.2,wrapLead:0.4,wrapMinWave:0.75,surfTheta:0.85,surfGain:2.2,surfFrac:0.5,pocketDist:4.5,pocketGain:0.03,surfFast:7.5,surfSlow:4.5,surfSlowDrop:0.25,surfMin:0.9,surfMax:4.5,surfMaxX:30,bigAirTime:0.75,ollieMax:0.65,ollieLook:0.2,airMinSpeed:6.2,homeDepth:1.55,popMinRise:0.9,popFall:0.45,popLook:0.14}};var n6=n7.board,X5=n7.control,C3=n7.landing;function N5(D){if(!Number.isFinite(D))return 0;if(D=(D+Math.PI)%(2*Math.PI),D<0)D+=2*Math.PI;return D-Math.PI}function O4(D,$,Y,X,N,K=0.4){let M=Math.sin(X)*K,J=Math.cos(X)*K;return T6((D.heightAt($+M,Y+J,N)-D.heightAt($-M,Y-J,N))/(2*K),-n6.maxSlope*2,n6.maxSlope*2)}function KD(D,$,Y,X,N,K,M=0.05){return(D.heightAt($+X*M,Y+N*M,K+M)-D.heightAt($,Y,K))/M}function S2(D,$){let{board:Y,rider:X,run:N}=D;if(N.phase==="wipeout"||N.phase==="summary")return;for(let K of D.events)if(K.type==="wipeout")return;if(X.onBoard)X.vel.x=Y.vel.x*0.75,X.vel.y=2.4,X.vel.z=Y.vel.z*0.75;if(X.onBoard=!1,Y.attach==="ridden")Y.attach="free";Y.airborne=!1,Y.airTime=0,Y.pumping=!1,Y.wobble=0,D.events.push({type:"wipeout",t:D.t,pos:{...X.pos},reason:$}),D.events.push({type:"splash",t:D.t,pos:{...X.pos},vel:{x:X.vel.x*0.4,y:4,z:X.vel.z*0.4},intensity:1,kind:"wipeout"})}function sE(D){if(D.airTime<C3.hopTime)return"good";let $=D.dry?C3.zoneDry:D.whitewash?C3.zoneWhitewash:1,Y=Math.abs(D.pitchErr)/(C3.pitchTol*$)+0.5*Math.abs(D.yawErr)/(C3.yawTol*$)+Math.max(0,D.impact-C3.impactFree)/C3.impactScale;if(D.placed===0)return Y<C3.good?"sketchy":"bad";if(D.dry)return Y<C3.sketchy?"sketchy":"bad";if(Y<C3.perfect&&D.placed===2)return"perfect";if(Y<C3.good)return"good";if(Y<C3.sketchy)return"sketchy";return"bad"}var r8=(D)=>{let{water:$}=D,Y=$.sample(0,0,0),X=!1,N=0,K=0.5,M=0.6,J=0,L=0,E=0,U=0,W=0,G=0,C=0,O=-10,R=0,Q=null,Z=-10,q=!1,F=-10,B=!1,V=0.6,A=0,H=0,P=0,w=0,j=0,I=0,T=0,_=-10,k=-10,z=0,f=0;function p(){X=!1,J=0,L=E=U=0,W=G=C=0,O=-10,R=0,Q=null,Z=-10,q=!1,F=-10,B=!1,I=T=0,_=-10,k=-10,z=0,f=0}function a(u,b,n){let x=u.board;if((x.wobble??0)>n6.wobbleWipe){S2(u,n);return}x.wobble=Math.max(x.wobble??0,b)}function g(u,b){let n=u.pair,x=0;if(n.count>=2&&n.front&&n.back){if(!X||J===0)N=n.angle,K=n.center.x,M=n.center.y,X=!0;else if(J===1)N=n.angle-W,K=n.center.x-G,M=n.center.y+C;let G6=N5(n.angle-N),A6=n.center.x-K;W=G6,G=A6,C=M-n.center.y,K+=A6*Math.min(1,b/X5.slideRecenter);let O6=G6/X5.maxTwist+A6/X5.maxSlide;O6=Math.abs(O6)<X5.deadzone?0:(O6-Math.sign(O6)*X5.deadzone)/(1-X5.deadzone),E=T6(O6,-1,1),U=T6((M-n.center.y)/X5.maxTrim,-1,1),x=1}else if(n.count===1)x=n.front?1:-1;else X=!1,E=0,U=0,W=G=C=0;if(n.steer!==void 0&&Number.isFinite(n.steer))E=T6(n.steer,-1,1);return J=n.count,x}function i(u,b,n){let{board:x}=u,G6=u.t,A6=b.pair;x.airTime+=n;let O6=0;if(A6.count>=2&&x.attach==="ridden"){if(F=G6,!B)B=!0,V=A6.center.y,A=A6.angle;O6=T6((V-A6.center.y)/X5.maxTrim,-1,1);let s=A6.steer!==void 0?T6(A6.steer,-1,1):T6(N5(A6.angle-A)/X5.maxTwist,-1,1);x.yaw=N5(x.yaw-s*n6.airYawRate*n)}else B=!1;let b6=Math.sin(x.yaw),_6=Math.cos(x.yaw);x.vel.x+=b6*n6.airPush*O6*n,x.vel.z+=_6*n6.airPush*O6*n,x.vel.y-=n6.gAir*n;let c6=Math.max(0,1-n6.airDrag*n);x.vel.x*=c6,x.vel.z*=c6;let y6=x.pos.x,m6=x.pos.z;if(x.pos.x+=x.vel.x*n,x.pos.y+=x.vel.y*n,x.pos.z+=x.vel.z*n,x.pos.y>j)j=x.pos.y;x.speed=Math.hypot(x.vel.x,x.vel.z),u.run.distance+=x.speed*n;let g6=0.12,l=O4($,x.pos.x+x.vel.x*g6,x.pos.z+x.vel.z*g6,x.yaw,G6),$6=-Math.atan(l),E6=n6.airAssist*$6+O6*n6.airPitchRange;I+=(E6-I)*Math.min(1,n6.airPitchRate*n),T+=(0-T)*Math.min(1,6*n),x.edge*=Math.max(0,1-5*n),$2(x.yaw,I,T,x.quat);let r=$.heightAt(x.pos.x,x.pos.z,G6)+n6.rideHeight,q6=$.heightAt(y6,m6,G6-n)+n6.rideHeight,R6=n>0?T6((r-q6)/n,-15,15):0;if(x.pos.y<=r&&x.vel.y-R6<=0&&x.airTime>0.04){$.sample(x.pos.x,x.pos.z,G6,Y);let s=O4($,x.pos.x,x.pos.z,x.yaw,G6),K6=Math.abs(I- -Math.atan(s)),y=x.speed>1.5?Math.abs(N5(Math.atan2(x.vel.x,x.vel.z)-x.yaw)):0,Z6=Math.max(0,R6-x.vel.y),h6=x.attach==="ridden"&&G6-F<=0.1?q?2:1:0,D6=Y.depth<=n6.dryDepth,P6=x.airTime,H6=x.attach==="ridden"?sE({pitchErr:K6,yawErr:y,impact:Z6,airTime:P6,placed:h6,dry:D6,whitewash:Y.breaking>0.5||Y.foam>0.6}):"good";x.airborne=!1,x.pos.y=r;let u6=KD($,x.pos.x,x.pos.z,x.vel.x,x.vel.z,G6),j6=T6(-u6/Math.max(x.speed,2.5),0,0.6),v=x.speed+C3.transition*Z6*j6;if(H6==="perfect")v+=C3.boostPerfect;else if(H6==="good")v+=P6>=C3.hopTime?C3.boostGood:0;else if(H6==="sketchy")v*=C3.sketchyKeep;v=T6(v,0,n6.maxSpeed);let S=x.speed>0.001?v/x.speed:0;x.vel.x*=S,x.vel.z*=S,x.vel.y=T6(R6,-6,6),x.speed=v,x.depth=Y.depth;let t=Math.max(0,j-P),U6=Math.hypot(x.pos.x-H,x.pos.z-w);if(x.airTime=0,k=G6,X=!1,L=E=0,R=0,q=!1,x.attach==="ridden"){if(u.events.push({type:"land",t:G6,pos:{...x.pos},grade:H6,airTime:P6,height:t,distance:U6}),P6>=C3.hopTime||H6==="sketchy"||H6==="bad")u.events.push({type:"judgement",t:G6,what:"landing",grade:H6});if(u.events.push({type:"splash",t:G6,pos:{...x.pos},vel:{x:x.vel.x*0.3,y:2+Z6*0.4,z:x.vel.z*0.3},intensity:T6(0.35+Z6/8,0,1),kind:"land"}),H6==="bad")S2(u,h6===0?"no feet down":"bad landing");else if(H6==="sketchy")a(u,1,"lost it")}}}function d(u,b,n,x){let{board:G6}=u;G6.airborne=!0,G6.airTime=0,G6.vel.y=T6(b,0.5,n6.popMaxVy),H=G6.pos.x,P=G6.pos.y,w=G6.pos.z,j=G6.pos.y,q=!1,F=n?u.t:-10,B=!1,G6.pumping=!1,u.events.push({type:"launch",t:u.t,pos:{...G6.pos},vel:{...G6.vel}}),u.events.push({type:"splash",t:u.t,pos:{...G6.pos},vel:{x:G6.vel.x*0.35,y:2+b*0.5,z:G6.vel.z*0.35},intensity:T6(0.4+b/8+x*0.3,0,1),kind:"lip"})}return{reset(u){p(),u.board.wobble=0,H=u.board.pos.x,P=u.board.pos.y,w=u.board.pos.z,j=P},step(u,b,n){let{board:x,rider:G6}=u,A6=u.t;if(x.wobble===void 0)x.wobble=0;if(x.attach==="held"){x.pos.x=G6.pos.x-0.35,x.pos.y=G6.pos.y+0.95,x.pos.z=G6.pos.z+0.1,x.vel.x=G6.vel.x,x.vel.y=G6.vel.y,x.vel.z=G6.vel.z,x.speed=0,x.airborne=!1,x.depth=0,x.edge=0,x.pumping=!1,$2(0,-0.25,1.35,x.quat);return}if(n<=0)return;let O6=x.attach==="ridden",b6=null,_6=0;if(O6){if(!x.airborne)_6=g(b,n);for(let X6 of b.events)if(X6.type==="pumpPress"){if(x.airborne)continue;let v6=KD($,x.pos.x,x.pos.z,x.vel.x,x.vel.z,A6)/Math.max(x.speed,2.5),p6;if(v6<-n6.pumpDeadband*2)p6=0.2+n6.pumpKick*s6(0.02,n6.pumpKickSlope,-v6);else if(v6>n6.pumpDeadband*3)p6=-n6.pumpBog*s6(0.03,n6.pumpKickSlope,v6);else p6=A6-O>=n6.pumpRhythm?n6.pumpFlat:-n6.pumpMashPenalty;O=A6;let l6=Math.max(0,x.speed+p6),x6=x.speed>0.001?l6/x.speed:1;if(x.vel.x*=x6,x.vel.z*=x6,(x.wobble??0)>0)x.wobble=(x.wobble??0)*n6.wobbleRecover;if(u.events.push({type:"pump",t:A6,down:!0}),p6>0.3&&Y.depth>n6.dryDepth)u.events.push({type:"splash",t:A6,pos:{...x.pos},vel:{x:0,y:1.5,z:0},intensity:T6(p6*0.5,0,0.7),kind:"board"})}else if(X6.type==="pumpRelease"){if(!x.airborne)u.events.push({type:"pump",t:A6,down:!1})}else if(X6.type==="pop"){if(!x.airborne)b6=T6(X6.strength,0,1)}else if(X6.type==="land"){if(x.airborne)q=!0}}if(x.airborne){i(u,b,n);return}$.sample(x.pos.x,x.pos.z,A6,Y),x.depth=Y.depth;let c6=Math.max(Y.normal.y,0.25),y6=-Y.normal.x/c6,m6=-Y.normal.z/c6,g6=Math.hypot(y6,m6);if(g6>n6.maxSlope)y6*=n6.maxSlope/g6,m6*=n6.maxSlope/g6;if(!Number.isFinite(y6)||!Number.isFinite(m6))y6=m6=0;let l=x.vel.x,$6=x.vel.z,E6=Math.hypot(l,$6),r=x.wobble??0,q6=Y.depth<=n6.dryDepth;if(O6){L+=(E-L)*Math.min(1,X5.steerRate*n);let X6=T6(L+r*0.55*Math.sin(A6*13.7),-1.2,1.2),w6=w7(n6.turnRate,n6.turnRateFast,s6(7,14,E6))*s6(0.3,3,E6)*(1+n6.pivotBoost*Math.max(0,-U));x.yaw=N5(x.yaw-X6*w6*n);let v6=T6(-X6,-1,1)*(0.35+0.65*s6(2,8,E6));if(x.edge+=(v6-x.edge)*Math.min(1,n6.edgeRate*n),x.trim+=(U-x.trim)*Math.min(1,10*n),x.pumping=_6===1&&A6-O<0.4,r>0.35&&Math.abs(E)>n6.wobbleSteerWipe){if(z+=n,z>n6.wobbleSteerTime)S2(u,"caught a rail")}else z=0}else if(x.edge*=Math.max(0,1-5*n),x.trim*=Math.max(0,1-5*n),x.pumping=!1,E6>1){let X6=Math.atan2(l,$6);x.yaw=N5(x.yaw+N5(X6-x.yaw)*Math.min(1,2*n))}let R6=Math.sin(x.yaw),s=Math.cos(x.yaw),K6=Math.cos(x.yaw),y=-Math.sin(x.yaw),Z6=-n6.g*n6.slopeGain*y6,F6=-n6.g*n6.slopeGain*m6;if(!q6){let X6=Y.velocity.x,w6=Y.velocity.z;if(!Number.isFinite(X6)||!Number.isFinite(w6))X6=w6=0;let v6=Math.hypot(X6,w6);if(v6>12)X6*=12/v6,w6*=12/v6;let p6=T6(Y.breaking,0,1),l6=l*X6+$6*w6<0,x6=l6&&Y.lip&&Y.lip.waveId>=0?s6(0.05,0.7,Y.lip.sinceBreak):1,e=p6*(l6?w7(n6.pushLow,1,s6(n6.pushLift0,n6.pushLift1,Y.height))*x6:1);if(Z6+=n6.pushBase*X6+n6.pushBreak*e*(X6-l),F6+=n6.pushBase*w6+n6.pushBreak*e*(w6-$6),O6&&p6>n6.slamBreaking&&A6-_>n6.slamCooldown){if((l-X6)*R6+($6-w6)*s>n6.slamClosing&&-(X6*R6+w6*s)>1.5&&E6<n6.slamSpeed&&A6-k>0.5)_=A6,l*=0.85,$6*=0.85,u.events.push({type:"splash",t:A6,pos:{...x.pos},vel:{x:X6*0.5,y:3.5,z:w6*0.5},intensity:0.9,kind:"board"}),a(u,0.7,"eaten by whitewash")}}let h6=x.vel.y,D6=T6(h6/Math.max(E6,2.5),-0.3,0.3);if(O6&&E6>1.2&&Math.abs(D6)>n6.pumpDeadband){let X6=0;if(_6===1)X6=D6<0?-n6.g*n6.pumpDrive*D6:-n6.g*n6.pumpMash*D6;else if(_6===-1)X6=n6.g*n6.slopeGain*n6.pumpFloat*D6;Z6+=X6*l/E6,F6+=X6*$6/E6}l+=Z6*n,$6+=F6*n;let P6=l*R6+$6*s,H6=l*K6+$6*y,u6=Math.hypot(P6,H6);H6*=Math.exp(-(O6?n6.grip*(1-0.6*r):n6.gripFree)*n);let j6=Math.hypot(P6,H6);if(O6&&j6>0.0001){let X6=(j6+(u6-j6)*n6.carveKeep)/j6;P6*=X6,H6*=X6}let v=Math.hypot(P6,H6),S;if(q6)S=w7(n6.dragDry,n6.dragDamp,s6(0.3,0.9,Y.wetness));else S=n6.dragBase+n6.dragQuad*v*v+n6.dragSlow*s6(n6.slowSpeed0,n6.slowSpeed1,v),S+=n6.dragSink*s6(n6.sinkDepth0,n6.sinkDepth1,Y.depth)*s6(n6.planeSpeed,n6.sinkSpeed,v),S+=n6.dragDeep*s6(n6.deepDepth0,n6.deepDepth1,-Y.seabed);if(O6)S+=n6.carveDrag*x.edge*x.edge+1.2*r,S+=n6.trimDrag*(x.trim<0?-x.trim:-x.trim*s6(4,9,v));else S+=n6.dragFree;if(v>0.00001){let X6=Math.max(0,1-Math.max(S,0)*n/v);P6*=X6,H6*=X6,v*=X6}if(v>n6.maxSpeed)P6*=n6.maxSpeed/v,H6*=n6.maxSpeed/v,v=n6.maxSpeed;if(l=P6*R6+H6*K6,$6=P6*s+H6*y,!Number.isFinite(l)||!Number.isFinite($6))l=$6=v=0;let t=x.pos.x+l*n,U6=x.pos.z+$6*n,L6=$.heightAt(t,U6,A6)+n6.rideHeight,I6=T6((L6-x.pos.y)/n,-15,15),V6=x.vel.y;x.vel.x=l,x.vel.z=$6,x.speed=v;let J6=x.attach==="ridden",o=J6&&v>3&&u.run.phase!=="mount"&&V6>n6.launchMinVy&&V6-n6.gAir*n-I6>n6.launchRelV;if(b6!==null)Q=b6,Z=A6;let Q6=T6(Y.breaking,0,1),m=0;if(Q!==null&&J6)if(A6-Z>n6.popHold)Q=null;else{let X6=r>0.5?0.5:1,w6=T6(R,0,n6.popClimbMax);m=Math.min((n6.popBase+n6.popStrength*Q)*X6+n6.popKeep*w6+n6.popLip*Q6*s6(0.5,2.5,w6),n6.popMaxVy);let v6=I6<m-0.3;for(let p6=1;v6&&p6<=4;p6++){let l6=0.07*p6;v6=$.heightAt(t+l*l6,U6+$6*l6,A6+l6)+n6.rideHeight<L6+m*l6-0.5*n6.gAir*l6*l6}b6=v6?Q:null}else b6=null;if(J6&&(b6!==null||o)){let X6=V6;if(b6!==null||Q!==null)X6=Math.max(m,o?V6:0);Q=null,x.pos.x=t,x.pos.z=U6,d(u,X6,b.pair.count>=2,Q6),x.pos.y=Math.max(L6,x.pos.y+x.vel.y*n),j=x.pos.y,I=-Math.atan(y6*R6+m6*s),u.run.distance+=v*n;return}x.pos.x=t,x.pos.y=L6,x.pos.z=U6,x.vel.y=w7(V6,I6,0.6),R=Math.max(x.vel.y,R-n6.popClimbDecay*n);let M6=-Math.atan(y6*R6+m6*s)+x.trim*0.05,Y6=Math.atan(y6*K6+m6*y)*0.85-x.edge*n6.edgeLean+r*0.2*Math.sin(A6*17.3);if(I+=(M6-I)*Math.min(1,18*n),T+=(Y6-T)*Math.min(1,18*n),$2(x.yaw,I,T,x.quat),r>0)x.wobble=Math.max(0,r-n6.wobbleDecay*(1+0.5*s6(X5.spreadNeutral,X5.spreadWide,b.pair.spread))*n);if(J6){if(u.run.distance+=v*n,v>u.run.topSpeed)u.run.topSpeed=v;if(f-=n,f<=0&&!q6&&v>4&&Math.abs(x.edge)>0.3){f=0.2;let X6=x.edge>0?1:-1;u.events.push({type:"splash",t:A6,pos:{x:x.pos.x+K6*0.25*X6,y:x.pos.y,z:x.pos.z+y*0.25*X6},vel:{x:-K6*X6*v*0.35,y:1.2+v*0.12,z:-y*X6*v*0.35},intensity:T6(Math.abs(x.edge)*s6(4,11,v),0,0.8),kind:"rail"})}}}}};var B7=n7.auto,q4=n7.control,R4=n7.mount,uY=n7.throw,Z0=n7.board,t8=(D)=>{let{water:$}=D,Y=k2(),X=$.sample(0,0,0),N=(B7.back.y-B7.front.y)/2,K=(B7.front.x+B7.back.x)/2,M=(B7.front.y+B7.back.y)/2,J=-1,L=-1,E="left",U=-10,W=!1,G=0,C=0,O=0,R=0,Q="out",Z=1,q=0,F=0,B=0,V=0,A=0,H=!1,P=0,w=0,j=!1,I=-10,T=-10,_=!1;function k(){L=-1,E="left",U=-10,W=!1,G=0,C=0,O=0,R=0,Q="out",Z=1,F=B=V=0,A=0,H=!1,P=0,w=0,j=!1,I=T=-10,_=!1}let z=(g,i,d,u)=>({id:g,x:i,y:d,vx:0,vy:0,startX:i,startY:d,startT:u,force:0.5});function f(g){let i=O,d=Math.sin(i)*N/B7.aspect,u=Math.cos(i)*N,b=M+R;if(Y.count=G,Y.front=G===2?z(1,K+d,b-u,g):null,Y.back=G>=1?z(2,K-d,b+u,g):null,G===2)Y.center.x=K,Y.center.y=b,Y.spread=N*2,Y.angle=i;else if(G===1)Y.center.x=K-d,Y.center.y=b+u}function p(g,i,d){let u=$.heightAt(g,i,d),b=u;for(let x=1;x<=16;x+=1)b=Math.min(b,$.heightAt(g,i-x,d));let n=b+B7.surfFrac*(u-b);for(let x=0.25;x<=16;x+=0.25)if($.heightAt(g,i-x,d)<=n)return x;return 3}function a(g,i){let d=g.board,u=null;for(let b of i){if(b.height<B7.minWave||b.crestZ<d.pos.z+0.5||d.pos.x<b.xMin||d.pos.x>b.xMax)continue;let n=(b.crestZ-d.pos.z)/Math.max(d.vel.z+b.speed,1);if(!u||n<u.tMeet)u={w:b,tMeet:n}}return u}return{kind:"autopilot",poll(g,i){let d=[],{run:u,board:b,rider:n}=i;if(u.runTime<J)k();J=u.runTime;let x=b.attach==="ridden"&&(u.phase==="throw"||u.phase==="mount"||u.phase==="skim"||u.phase==="wave"||u.phase==="air");if(u.phase==="runup"){if(G=0,g-L>=B7.strideEvery)L=g,E=E==="left"?"right":"left",d.push({type:"stride",t:g,foot:E,strength:1,rhythm:1});if($.sample(n.pos.x+uY.side,n.pos.z+uY.ahead+0.4,g,X),(X.depth>0.004||X.wetness>=uY.wetness)&&g-U>0.6)U=g,d.push({type:"throwFlick",t:g,speed:2.4,angle:0,vx:0,vy:-2.4})}else if(u.phase==="throw"&&!x){let G6=b.pos.z-n.pos.z,A6=(R4.perfectMin+R4.perfectMax)/2;if(!W&&u.phaseTime>=R4.minTime+0.02&&G6<=A6+0.25&&G6>=R4.perfectMin+0.05)W=!0,G=2,O=0,R=0,C=3,f(g),d.push({type:"mountPlace",t:g,front:{x:Y.front.x,y:Y.front.y},back:{x:Y.back.x,y:Y.back.y}})}else if(x&&b.airborne){if(!j)_=!1,G=0;if(!_&&b.airTime>0.12&&b.vel.y<1.2)_=!0,G=2,O=0,R=0,C=1,f(g),d.push({type:"land",t:g,front:{x:Y.front.x,y:Y.front.y},back:{x:Y.back.x,y:Y.back.y}});else if(_&&C<=0){let A6=O4($,b.pos.x+b.vel.x*0.12,b.pos.z+b.vel.z*0.12,b.yaw,g),O6=T6((1-Z0.airAssist)*-Math.atan(A6)/Z0.airPitchRange,-1,1);R+=T6(-O6*q4.maxTrim-R,-0.008333333333333333,0.008333333333333333)}}else if(x){if(j){for(let s of i.events)if(s.type==="land"&&(s.airTime??0)>=B7.bigAirTime)A+=1;O=0,R=0,C=2,G=2,P=0}if(G===0)G=2,O=0,R=0,C=2;let G6=b.speed,A6=-$.seabedAt(b.pos.x,b.pos.z),O6=$.wavesAt?$.wavesAt(b.pos.x,g):$.waves(g);$.sample(b.pos.x,b.pos.z,g,X);let b6=X.breaking,_6=Q==="out"?a(i,O6):null,c6=_6?b.pos.z+Math.max(b.vel.z,0)*_6.tMeet:0,y6=_6!==null&&-$.seabedAt(b.pos.x,c6)<B7.meetDepth&&_6.tMeet<B7.meetTime&&G6-0.55*_6.tMeet>B7.meetSpeed;if(Q==="out"){let s=_6!==null&&G6-0.55*_6.tMeet<B7.airMinSpeed&&-$.seabedAt(b.pos.x,c6)>1.1,K6=A>=B7.airsBeforeWrap||s;if(H=K6&&(_6===null||_6.w.height>=B7.wrapMinWave),A6>B7.wrapDepth||b.pos.z>B7.wrapZ||A>=1&&!y6||A6>B7.homeDepth&&!y6||G6<B7.wrapSpeed&&b.pos.z>10&&u.phase!=="mount"&&(!_6||_6.tMeet>0.8))Q="home",Z=b.pos.x>0?-1:1;else if(_6&&K6&&y6&&_6.w.height>=B7.wrapMinWave){let y=_6.w.peakX;Z=y!==void 0?b.pos.x>=y?1:-1:b.pos.x>0?-1:1;let Z6=Z0.turnRate*0.85,F6=_6.w.crestZ-p(b.pos.x,_6.w.crestZ,g)-b.pos.z,h6=G6/Z6+_6.w.speed*(Math.PI/2/Z6)+B7.wrapLead;if(F6<=h6)Q="turn",q=_6.w.id,F=0,B=0,V=0}}let m6=Q==="turn"||Q==="surf"?O6.find((s)=>s.id===q)??null:null;if((Q==="turn"||Q==="surf")&&!m6)Q="home";let g6,l=0;if(Q==="home")if(g6=Math.PI,Math.abs(N5(g6-b.yaw))>1.2)l=Z;else g6=N5(Math.PI+0.22*Math.sin(u.runTime*1.6)*(b.depth>0.12?1:0));else if(Q==="turn"&&m6)if(g6=Z*(Math.PI-B7.surfTheta),Math.abs(N5(g6-b.yaw))>0.3)l=Z;else Q="surf";else if(Q==="surf"&&m6){let s=(b.pos.y-Z0.rideHeight)/Math.max(m6.height,0.3),K6=m6.breakXMin??1,y=m6.breakXMax??-1,Z6=K6<=y?Z>0?y:K6:m6.peakX??b.pos.x-Z*B7.pocketDist,F6=Z*(b.pos.x-Z6),h6=B7.surfFrac+T6((F6-B7.pocketDist)*B7.pocketGain,-0.2,0.1)-B7.surfSlowDrop*T6((B7.surfFast-G6)/(B7.surfFast-B7.surfSlow),0,1),D6=T6(B7.surfTheta+B7.surfGain*(h6-s),0.15,1.45);if(g6=Z*(Math.PI-D6),F+=0.016666666666666666,B=m6.crestZ<b.pos.z-0.3||s<0.08?B+0.016666666666666666:0,B>0.6)Q="home";V=s>0.82&&G6<m6.speed+1.2?V+0.016666666666666666:0}else if(_6&&_6.tMeet<B7.faceTime)if(H)g6=Z*0.35;else{let s=_6.w.breakXMin??1,K6=_6.w.breakXMax??-1,y=_6.w.peakX;g6=(s<=K6&&b.pos.x>s-1&&b.pos.x<K6+1?b.pos.x-s<K6-b.pos.x?-1:1:y!==void 0?b.pos.x>=y?1:-1:(_6.w.id+i.run.seed)%2===0?1:-1)*B7.faceAngle}else if(_6&&_6.w.peakX!==void 0&&_6.w.height>=B7.wrapMinWave&&_6.tMeet<6){let s=($.wavesAt?$.wavesAt(b.pos.x,g+_6.tMeet):O6).find((P6)=>P6.id===_6.w.id)??_6.w,K6=_6.w.peakX,y=b.pos.x>=K6?1:-1,Z6=s.breakXMin??1,F6=s.breakXMax??-1,D6=(Z6<=F6?y>0?F6:Z6:K6)+y*(H?B7.pocketWrap:B7.pocketAir);g6=T6(Math.atan2(D6-b.pos.x,Math.max(c6-b.pos.z,4)),-B7.lineMax,B7.lineMax)}else g6=B7.cruiseWeave*Math.sin(u.runTime*1.25+i.run.seed);let $6=l!==0?-l:T6(-B7.steerGain*N5(g6-b.yaw),-1,1);if((b.wobble??0)>0.3)$6*=0.5;let E6=KD($,b.pos.x,b.pos.z,b.vel.x,b.vel.z,g),r=E6/Math.max(G6,2.5),q6=G===2;if(G===2&&r>0.05&&g-I>0.12)q6=!1;else if(G===1&&r<0.02&&g-T>0.1)q6=!0;if(G===2&&Math.abs(r)<0.02&&g-I>Z0.pumpRhythm+0.2&&G6>2.5&&G6<9&&C<=0&&l===0)q6=!1;if((b.wobble??0)>0.2&&G===2&&g-I>0.15)q6=!1;if(G===1&&(b.wobble??0)>0.2&&g-T>0.08)q6=!0;if(u.phase==="mount"||C>0)q6=G===2;if(l!==0&&Math.abs(O-$6*q4.maxTwist)>0.05)q6=!0;if((Q==="surf"||Q==="turn")&&Math.abs(O-$6*q4.maxTwist)>0.08)q6=!0;let R6=!1;if(Q==="out"&&G6>4.5&&C<=0&&!(H&&_6!==null&&_6.tMeet<2)){if(E6>P)P=E6;let s=B7.popLook,K6=b.pos.x+b.vel.x*s,y=b.pos.z+b.vel.z*s,Z6=KD($,K6,y,b.vel.x,b.vel.z,g+s);if((b.pos.y-Z0.rideHeight>0.3*(_6?_6.w.height:1)||b.pos.y>0.45)&&P>B7.popMinRise&&E6>0.05&&Z6<B7.popFall*P)R6=!0;let h6=B7.ollieLook;if($.sample(b.pos.x+b.vel.x*h6,b.pos.z+b.vel.z*h6,g+h6,X),X.breaking>0.55&&X.height-b.pos.y<B7.ollieMax&&-X.velocity.z*Math.cos(b.yaw)>1.2&&b6<0.5)R6=!0;if(E6<=0){if(w+=0.016666666666666666,w>0.25)P=0}else w=0}else P=0;if(Q==="surf"&&m6&&F>B7.surfMin&&C<=0){if(b6>0.3||m6.breaking>0.9&&F>1.6||F>B7.surfMax||A6<0.4||Math.abs(b.pos.x)>B7.surfMaxX||V>0.5)R6=!0,Q="home"}if(R6)d.push({type:"pop",t:g,strength:1}),G=0,P=0;else if(q6&&G===1)G=2,I=g,d.push({type:"pumpPress",t:g});else if(!q6&&G===2)G=1,T=g,d.push({type:"pumpRelease",t:g});if(G===2&&C<=0){let s=$6*q4.maxTwist;O+=T6(s-O,-0.058333333333333334,0.058333333333333334),R+=T6(0-R,-0.005,0.005)}}else G=0;if(C>0)C--;if(j=x&&b.airborne,G===0)Y.count=0,Y.front=Y.back=null;else f(g);return{pair:Y,events:d}},dispose(){}}};var b5=n7.run,y3=n7.throw,F3=n7.mount,lY=b5.startZ;function oE(D,$){let Y=Math.abs($);if(Y>y3.digAngle)return"noseDig";if(D<y3.softSpeed)return"soft";if(D>=y3.perfectSpeed&&Y<=y3.perfectAngle)return"perfect";return"flat"}function aE(D,$,Y){if(D>F3.reachMax)return null;let X;if($>F3.lateSketchy)X="sketchy";else if(D>=F3.perfectMin&&D<=F3.perfectMax)X="perfect";else if(D>=F3.goodMin&&D<=F3.goodMax)X="good";else X="sketchy";if(Y<F3.spreadMin||Y>F3.spreadMax)X=X==="perfect"?"good":"sketchy";return X}var e8=(D)=>{let{water:$}=D,Y=$.sample(0,0,0),X=0.6,N=null,K=null,M=0,J=-1,L=0,E=0,U=!1,W=0;function G(){W=0,X=0.6,N=null,K=null,M=0,J=-1,U=!1}function C(Q,Z,q){for(let F=0;F<=12;F+=0.5)if($.sample(Q,Z+F,q,Y),Y.depth>0.004||Y.wetness>=y3.wetness)return F;return 1/0}function O(Q,Z,q,F){let{board:B,rider:V}=Q;K=q,W=Z,B.attach="free",B.airborne=!1,B.pos.x=V.pos.x+y3.side,B.pos.z=V.pos.z+(q==="soft"?y3.ahead*0.75:y3.ahead),B.pos.y=$.heightAt(B.pos.x,B.pos.z,Q.t)+n7.board.rideHeight;let A=q==="perfect"?Z+y3.perfectBoost:q==="flat"?Z+y3.flatBoost:q==="soft"?Z*y3.softFactor:y3.digSpeed,H=q==="perfect"?0:T6(-F*0.3,-0.22,0.22);B.yaw=H,B.speed=A,B.vel.x=Math.sin(H)*A,B.vel.y=0,B.vel.z=Math.cos(H)*A,B.edge=0,B.trim=0;let P=q==="perfect"?"perfect":q==="flat"?"good":q==="soft"?"sketchy":"bad";Q.events.push({type:"judgement",t:Q.t,what:"throw",grade:P}),Q.events.push({type:"splash",t:Q.t,pos:{...B.pos},vel:{x:0,y:1.2,z:A*0.3},intensity:q==="noseDig"?0.9:0.45,kind:"board"})}function R(Q,Z){if(Q.rider.pose!==Z)Q.rider.pose=Z,Q.rider.poseTime=0}return{reset:G,step(Q,Z,q){let{rider:F,board:B,run:V}=Q;F.poseTime+=q;let A=Q.t;if(!F.onBoard&&(V.phase==="runup"||V.phase==="throw")){let H=F.vel.z;for(let P of Z.events)if(P.type==="stride"&&V.phase==="runup"){X=w7(X,T6(P.rhythm,0,1),0.45);let w=w7(b5.capSloppy,b5.capMax,X);if(H<w)H=Math.min(w,H+b5.strideKick*T6(P.strength,0,1)*(0.55+0.45*P.rhythm))}else if(P.type==="throwFlick"&&V.phase==="runup"&&B.attach==="held")N=P;else if(P.type==="mountPlace"&&V.phase==="throw"&&B.attach==="free"&&V.phaseTime>=F3.minTime&&K!=="noseDig"){let w=B.pos.z-F.pos.z,j=Math.hypot((P.front.x-P.back.x)*n7.input.defaultAspect,P.front.y-P.back.y),I=aE(w,M,j);if(I){B.attach="ridden";let T=I==="perfect"?F3.keepPerfect:I==="good"?F3.keepGood:F3.keepSketchy,_=Math.max(B.speed,0.5*(B.speed+H))*T+(I==="perfect"?F3.perfectBonus:0),k=B.speed>0.001?_/B.speed:0;if(B.vel.x*=k,B.vel.z*=k,B.speed=_,I!=="sketchy")B.yaw*=0.3,B.vel.x=Math.sin(B.yaw)*_,B.vel.z=Math.cos(B.yaw)*_;if(F.onBoard=!0,J=0,L=F.pos.x-B.pos.x,E=F.pos.z-B.pos.z,R(Q,I==="sketchy"?"stumble":"jumpOn"),I==="sketchy")B.wobble=Math.max(B.wobble??0,0.4);Q.events.push({type:"judgement",t:A,what:"mount",grade:I}),Q.events.push({type:"splash",t:A,pos:{...B.pos},vel:{x:0,y:2,z:_*0.45},intensity:I==="perfect"?0.75:0.55,kind:"board"})}}if(!F.onBoard)if(V.phase==="runup"){if(H=Math.max(b5.jog,H-b5.decay*q),B.attach==="held"){if(N){let P=C(F.pos.x+y3.side,F.pos.z+y3.ahead,A);if(P<=0)O(Q,H,oE(N.speed,N.angle),N.angle),N=null,R(Q,"throw");else if(P>y3.bufferDist)N=null}if(B.attach==="held")if($.sample(F.pos.x,F.pos.z,A,Y),Y.depth>b5.autoThrowDepth||F.pos.z>b5.autoThrowZ)O(Q,H,"soft",0),R(Q,"throw");else R(Q,"run")}}else{if(F.pose==="throw"&&F.poseTime>0.22)R(Q,"run");let P=B.pos.z-F.pos.z;if(K==="noseDig"){if(P<0.5)S2(Q,"nose dig")}else{if(W<=0)W=H;if(H=Math.min(H+6*q,Math.max(H,W+y3.chase)),P<F3.perfectMin){if(H=Math.min(H,Math.max(B.speed+(P-0.1)*4,0)),M+=q,M>F3.lateGrace||B.speed<1.2)S2(Q,"missed the board")}if(V.phaseTime>F3.timeout)S2(Q,"missed the board")}}if(!F.onBoard&&Q.run.phase!=="wipeout"&&!Q.events.some((P)=>P.type==="wipeout")){F.vel.x=0,F.vel.y=0,F.vel.z=H;let P=F.stride;if(F.stride=(F.stride+H*q/b5.strideLength)%1,Math.floor(P*2)!==Math.floor(F.stride*2)){let w=F.stride<0.5?"left":"right";if(Q.events.push({type:"footstep",t:A,foot:w,pos:{...F.pos}}),$.sample(F.pos.x,F.pos.z,A,Y),Y.depth>0.01)Q.events.push({type:"splash",t:A,pos:{...F.pos},vel:{x:0,y:1.5,z:H*0.3},intensity:T6(0.2+Y.depth*2,0,0.6),kind:"board"})}F.pos.z+=H*q,F.pos.y=$.seabedAt(F.pos.x,F.pos.z),$D(0,F.quat),F.crouch=F.pose==="throw"?0.45:0.1,F.lean=0}}if(F.onBoard){let H=0,P=0,w=0;if(J>=0){J+=q;let k=T6(J/F3.jumpTime,0,1),z=1-s6(0,1,k);if(H=L*z,w=E*z,P=F3.jumpHeight*Math.sin(Math.PI*k),k>=1)J=-1}F.pos.x=B.pos.x+H,F.pos.y=B.pos.y+P,F.pos.z=B.pos.z+w,F.vel.x=B.vel.x,F.vel.y=B.vel.y,F.vel.z=B.vel.z,$D(B.yaw,F.quat),F.lean=B.edge;let j=B.wobble??0,I=V.wrapped===!0&&B.depth<0.12&&B.vel.z<0;if(V.phase==="summary"||I)R(Q,"glide");else if(B.airborne)R(Q,"air");else if(F.pose==="air")R(Q,j>0.5?"stumble":"land");else if((F.pose==="jumpOn"||F.pose==="land")&&F.poseTime<0.4);else if(j>0.3)R(Q,"stumble");else if(F.pose==="stumble"&&F.poseTime<0.3);else if(Math.abs(B.edge)>0.35)R(Q,"carve");else R(Q,B.pumping?"pump":"ride");let T=Q.input.count===1&&Q.input.front===null,_=F.pose==="pump"?0.78:F.pose==="air"?0.6:F.pose==="jumpOn"||F.pose==="land"?0.85:F.pose==="stumble"?0.55:F.pose==="glide"?0.15:F.pose==="carve"?0.5:T?0.15:0.35;F.crouch+=(_-F.crouch)*T6(q*10,0,1)}else if(V.phase==="wipeout"||V.phase==="summary"){if(V.phase==="wipeout")R(Q,"wipeout");if(!U)U=!0,J=-1;let H=Math.max($.heightAt(F.pos.x,F.pos.z,A),$.seabedAt(F.pos.x,F.pos.z));if(F.vel.y-=9.8*q,F.pos.x+=F.vel.x*q,F.pos.y+=F.vel.y*q,F.pos.z+=F.vel.z*q,F.pos.y<=H){F.pos.y=H,F.vel.y=0;let P=Math.max(0,1-3.5*q);F.vel.x*=P,F.vel.z*=P}F.crouch+=(0.7-F.crouch)*T6(q*8,0,1),F.lean*=Math.max(0,1-4*q)}}}};var b7=n7.score;function YK(){try{return typeof localStorage<"u"?localStorage:null}catch{return null}}function DK(){let D={score:0,distance:0,airTime:0,airHeight:0};try{let $=YK()?.getItem(b7.storageKey);if(!$)return D;let Y=JSON.parse($);for(let X of Object.keys(D)){let N=Y[X];if(typeof N==="number"&&Number.isFinite(N)&&N>0)D[X]=N}}catch{}return D}function rE(D){try{YK()?.setItem(b7.storageKey,JSON.stringify(D))}catch{}}function H0(D,$){D.flow+=$;while(D.flow>=1&&D.multiplier<b7.maxMultiplier)D.flow-=1,D.multiplier+=1;if(D.multiplier>=b7.maxMultiplier&&D.flow>1)D.flow=1;if(D.flow<0)D.flow=0}function P4(D){D.multiplier=1,D.flow=0,D.combo=0}function $K(D,$,Y,X){let N=D==="perfect"?b7.landPerfect:D==="good"?b7.landGood:D==="sketchy"?b7.landSketchy:0;if(D==="bad")return 0;if(D==="sketchy")return N;return Math.round((N*(1+$)+b7.landPerMetre*Y)*(1+b7.comboStep*Math.max(0,X-1)))}function XK(D){let $=DK(),Y=0,X=!0,N=0,K=0,M=1,J=0,L=0,E=0,U=0,W=0;return{stats:()=>({bestAirHeight:N,bestAirTime:K,maxMultiplier:M,previousBest:$.score}),commit(G){let C={score:Math.max($.score,G.score.total),distance:Math.max($.distance,G.run.distance),airTime:Math.max($.airTime,K),airHeight:Math.max($.airHeight,N)};rE(C)},reset(G){if($=DK(),$.score>G.score.best)G.score.best=$.score;Y=G.board.pos.y,X=!0,N=0,K=0,M=G.score.multiplier,J=0,L=0,E=0,U=0,W=0},step(G,C,O){let{score:R,board:Q,run:Z}=G,q=G.t,F=(P,w,j,I)=>{let T=Math.round(w);if(P==="distance")R.distancePoints+=T;else R.trickPoints+=T;G.events.push({type:"score",t:q,kind:P,points:T,label:j,grade:I})},B=Q.attach==="ridden";if(B){R.distancePoints+=Q.speed*O*b7.perMetre*R.multiplier;let P=b7.flowRate*s6(b7.flowSpeedMin,b7.flowSpeedFull,Q.speed);if(P>0)H0(R,P*O);else if(Q.speed<b7.flowDrainSpeed&&!Q.airborne)H0(R,-b7.flowDrain*O)}let V=!1,A=G.events.length;for(let P=0;P<A;P++){let w=G.events[P];if(w.type==="judgement"){if(w.what==="throw")if(w.grade==="perfect")F("perfectThrow",b7.perfectThrow,"PERFECT THROW!",w.grade),H0(R,b7.flowBonus);else if(w.grade==="good")F("goodThrow",b7.goodThrow,"GOOD THROW",w.grade);else if(w.grade==="sketchy")F("stumble",0,"SOFT THROW",w.grade);else F("wipeout",0,"NOSE DIG!",w.grade);else if(w.what==="mount")if(w.grade==="perfect")F("cleanMount",b7.cleanMount,"CLEAN MOUNT!",w.grade),H0(R,b7.flowBonus);else if(w.grade==="good")F("sloppyMount",b7.goodMount,"GOOD MOUNT",w.grade);else F("stumble",0,"STUMBLE!",w.grade),P4(R)}else if(w.type==="launch")Y=w.pos.y,X=!1;else if(w.type==="land"){V=!0,X=!0;let j=w.airTime??0;if(j>K)K=j;if((w.height??0)>N)N=w.height??0;if(j<n7.landing.hopTime&&w.grade!=="sketchy"&&w.grade!=="bad")continue;if(w.grade==="perfect"||w.grade==="good")R.combo+=1,H0(R,w.grade==="perfect"?b7.flowPerfectLanding:b7.flowGoodLanding),F("cleanLanding",$K(w.grade,j,w.distance??0,R.combo),w.grade==="perfect"?"CLEAN LANDING!":"LANDED",w.grade);else if(w.grade==="sketchy")P4(R),F("sketchyLanding",$K(w.grade,j,0,1),"SKETCHY!",w.grade)}else if(w.type==="wipeout")P4(R)}if(B&&Q.airborne&&!X&&Q.vel.y<=0){X=!0;let P=Q.pos.y-Y;if(P>N)N=P;if(P>=b7.airMinHeight)F("air",b7.airPerMetreHigh*P,P>=1.6?"BIG AIR!":"AIR!")}let H=Q.wobble??0;if(B&&!V&&H>W+0.3&&Z.phase!=="throw"&&Z.phase!=="mount")P4(R),F("stumble",0,"WOBBLE!","sketchy");if(W=H,B&&!Q.airborne){if(Q.pos.z>J)J=Q.pos.z;if(!Z.wrapped&&J>=b7.wrapMinOut&&Q.vel.z<-1.5){if(Z.phase==="wave")L+=O;if(L>=b7.wrapWaveTime&&Q.pos.z<=J-b7.wrapBack)Z.wrapped=!0,H0(R,b7.flowWrap),F("wrap",b7.wrap,"WRAP!","perfect")}if(Z.phase==="wave"&&Q.pos.y>b7.soulLift&&Math.abs(Q.vel.y)<b7.soulVy&&Q.speed>b7.soulSpeed){if(E+=O,E>=b7.soulTime&&q>=U)U=q+b7.soulCooldown,E=0,F("soulCarve",b7.soulCarve,"SOUL CARVE!","perfect")}else E=Math.max(0,E-2*O)}if(R.multiplier>M)M=R.multiplier;if(R.total=Math.round(R.distancePoints+R.trickPoints),R.total>R.best)R.best=R.total}}}var V3=n7.state,dY=n7.board.rideHeight;function NK(D,$){return{t:0,tick:0,timeScale:1,run:{phase:"menu",phaseTime:0,runTime:0,seed:D,spot:$,distance:0,topSpeed:0,airs:0,summary:null,wrapped:!1},board:{pos:f3(),vel:f3(),quat:DD(),speed:0,yaw:0,edge:0,trim:0,pumping:!1,airborne:!1,airTime:0,depth:0,attach:"held",wobble:0},rider:{pos:f3(),vel:f3(),quat:DD(),pose:"idle",poseTime:0,crouch:0,lean:0,stride:0,onBoard:!1,stance:"regular"},score:{total:0,distancePoints:0,trickPoints:0,multiplier:1,flow:0,combo:0,best:0},input:k2(),events:[]}}var KK=(D)=>{let{water:$}=D,Y=NK(D.seed,D.spot),X=e8(D),N=r8(D),K=XK(D),M=[X,N,K],J=$.sample(0,0,0),L={pair:k2(),events:[]},E=0,U=0,W=0,G="",C=0,O=!1,R=0,Q=new Map,Z=[],q=null;function F(T){let _=Y.run.phase;if(_===T)return;Y.run.phase=T,Y.run.phaseTime=0,Y.events.push({type:"phase",t:Y.t,from:_,to:T})}function B(){let T=K.stats();return{distance:Y.run.distance,topSpeed:Y.run.topSpeed,airs:Y.run.airs,bestAirTime:Math.max(E,q?0:T.bestAirTime),trickPoints:Y.score.trickPoints,bonuses:Z.slice(),total:Y.score.total,newBest:Y.score.total>C&&Y.score.total>0,bestAirHeight:q?q.bestAirHeight:T.bestAirHeight,maxMultiplier:q?q.maxMultiplier:T.maxMultiplier,previousBest:C,endReason:G}}function V(){let T=Y.score.best,_=Y.t,k=Y.tick;Object.assign(Y,NK(Y.run.seed,Y.run.spot)),Y.t=_,Y.tick=k,Y.score.best=T,Y.run.phase="runup",Y.rider.pos=f3(0,$.seabedAt(0,lY),lY),Y.rider.vel.z=n7.run.jog,Y.rider.pose="run",E=0,U=0,W=0,G="",O=!1,q=null,Z.length=0;for(let z of M)z.reset(Y);C=Math.max(Y.score.best,K.stats().previousBest),N.step(Y,L,0)}function A(){let T=Y.board;if(T.depth<V3.waveDepth)return!1;if(T.pos.y-dY>V3.waveLift)return!0;return $.sample(T.pos.x,T.pos.z,Y.t,J),Math.hypot(J.normal.x,J.normal.z)/Math.max(J.normal.y,0.2)>V3.waveSlope}function H(){let T=Y.rider.pos.x,_=$.wavesAt?$.wavesAt(T,Y.t):$.waves(Y.t);for(let k of _){let z=Q.get(k.id)??!1,f=k.breaking>0.5;if(f&&!z&&k.height>0.2&&k.crestZ>4)Y.events.push({type:"waveBreak",t:Y.t,pos:{x:T,y:$.heightAt(T,k.crestZ,Y.t),z:k.crestZ},size:k.height});Q.set(k.id,f)}if(Q.size>64)Q.clear()}function P(T){G=T,F("summary")}function w(T){let{run:_,board:k}=Y;for(let z of Y.events)if(z.type==="judgement"&&z.what==="throw"&&_.phase==="runup")F("throw");else if(z.type==="judgement"&&z.what==="mount"&&_.phase==="throw")F("mount");else if(z.type==="launch"&&_.phase!=="wipeout"&&_.phase!=="summary"){if(R=z.vel.y,2*z.vel.y/n7.board.gAir>=V3.airPhaseTime)F("air")}else if(z.type==="land"){let f=z.airTime??0;if(f>=n7.landing.hopTime)_.airs+=1;if(f>E)E=f;if(_.phase==="air")U=0,F(A()?"wave":"skim")}else if(z.type==="wipeout"&&_.phase!=="summary"&&_.phase!=="wipeout")G=z.reason,F("wipeout");if(k.airborne&&k.attach==="ridden"&&(_.phase==="skim"||_.phase==="wave"||_.phase==="mount")){if(k.airTime>=V3.airPhaseLate)F("air");return}switch(_.phase){case"mount":if(_.phaseTime>0.5)F("skim");break;case"skim":case"wave":{let z=A();if(_.phase==="skim"){if(z)U=0,F("wave")}else if(U=z?0:U+T,U>V3.waveOff)F("skim");if(W=k.speed<V3.stallSpeed?W+T:0,W>0.2&&_.phaseTime>0.25)P(_.wrapped?"glide-out":k.depth>0.4?"sank":"stalled");break}case"wipeout":if(_.phaseTime>V3.wipeoutTime)F("summary");break;default:break}}function j(T,_){let k=$.waves(T).filter((d)=>d.height>0.2&&d.crestZ>14&&d.crestZ<110&&_>=d.xMin&&_<=d.xMax),z=k.find((d)=>d.crestZ>22)??k[0]??null,f=z?z.crestZ:35,p=-1/0,a=f;for(let d=-6;d<=6;d+=0.25){let u=$.heightAt(_,a+d,T);if(u>p)p=u,f=a+d}let g=f-3,i=-1/0;for(let d=0.6;d<=9;d+=0.2){let u=f-d,b=($.heightAt(_,u+0.3,T)-$.heightAt(_,u-0.3,T))/0.6,n=$.heightAt(_,u,T),x=b+(n>0.35*p?0.05:0);if(x>i)i=x,g=u}return{crestZ:f,faceZ:g,crestH:p}}let I={state:Y,step(T,_){if(Y.events.length=0,Y.t+=T,Y.tick+=1,Y.run.phaseTime+=T,Y.run.phase!=="summary"&&Y.run.phase!=="menu")Y.run.runTime+=T;if(Y.input=_.pair,Y.run.phase==="menu"){if($.sets.runStart)Y.t=$.sets.runStart(Y.t);V(),Y.events.push({type:"reset",t:Y.t,reason:"restart"},{type:"phase",t:Y.t,from:"menu",to:"runup"})}let k=_.events.some((i)=>i.type==="tap");if(Y.run.phase==="summary"){if(N.step(Y,L,T),X.step(Y,L,T),Y.run.phaseTime>V3.restartDelay&&k)I.restart();return}if(Y.run.phase==="wipeout"&&Y.run.phaseTime>V3.restartDelay&&k){I.restart();return}X.step(Y,_,T);let z=Y.board.pos.x,f=Y.board.pos.y,p=Y.board.pos.z;if(N.step(Y,_,T),Y.rider.onBoard)Y.rider.pos.x+=Y.board.pos.x-z,Y.rider.pos.y+=Y.board.pos.y-f,Y.rider.pos.z+=Y.board.pos.z-p;w(T),H(),K.step(Y,_,T);for(let i of Y.events)if(i.type==="score"&&i.kind!=="distance"&&i.points>0)Z.push({label:i.label,points:i.points});if(Y.run.phase==="summary"){if(Y.run.summary=B(),!O)K.commit(Y)}let a=1,g=Y.board;if(g.airborne&&g.attach==="ridden"&&Y.run.phase==="air"){let i=T6((R-V3.slowMoVy0)/(V3.slowMoVy1-V3.slowMoVy0),0,1),d=1-T6((Math.abs(g.vel.y)-V3.slowMoApex0)/(V3.slowMoApex1-V3.slowMoApex0),0,1);a=1-(1-V3.slowMoScale)*i*d*d*(3-2*d)}if(Y.timeScale+=(a-Y.timeScale)*Math.min(1,T*14),Math.abs(Y.timeScale-1)<0.002)Y.timeScale=1},restart(T){if(T!==void 0)Y.run.seed=T;let _=Y.run.phase;if($.sets.runStart)Y.t=$.sets.runStart(Y.t);V(),Y.events.push({type:"reset",t:Y.t,reason:"restart"},{type:"phase",t:Y.t,from:_,to:"runup"})},setPhase(T,_){let k=Y.run.phase;if(_!==void 0)Y.t=_;V(),O=!0,Y.events.length=0,Y.events.push({type:"reset",t:Y.t,reason:"teleport"});let{rider:z,board:f,run:p,score:a}=Y,g=Y.t,i=(d,u,b,n,x)=>{f.attach="ridden",z.onBoard=!0,f.pos=f3(d,$.heightAt(d,u,g)+dY,u),f.speed=b,f.yaw=n,f.edge=x,f.vel=f3(Math.sin(n)*b,0,Math.cos(n)*b),$.sample(d,u,g,J),f.depth=J.depth;let G6=0.4,A6=Math.sin(n),O6=Math.cos(n),b6=($.heightAt(d+A6*G6,u+O6*G6,g)-$.heightAt(d-A6*G6,u-O6*G6,g))/(2*G6),_6=($.heightAt(d+O6*G6,u-A6*G6,g)-$.heightAt(d-O6*G6,u+A6*G6,g))/(2*G6);$2(n,-Math.atan(T6(b6,-1.5,1.5)),Math.atan(T6(_6,-1.5,1.5))*0.85-x*n7.board.edgeLean,f.quat),z.pos={...f.pos},z.vel={...f.vel},$D(n,z.quat),z.lean=x,z.crouch=0.35,p.distance=Math.max(0,u),p.topSpeed=Math.max(b,9)};switch(T){case"menu":case"runup":z.pos.z=-12,z.pos.y=$.seabedAt(0,-12),z.vel.z=7,z.stride=0.3,N.step(Y,L,0);break;case"throw":z.pos.z=-0.3,z.pos.y=$.seabedAt(0,-0.3),z.vel.z=8,z.pose="throw",z.poseTime=0.12,z.stride=0.55,z.crouch=0.45,f.attach="free",f.pos=f3(-0.35,$.heightAt(-0.35,1.2,g)+dY,1.2),f.speed=10,f.vel=f3(0,0,10),f.yaw=0,$2(0,0,0,f.quat),Y.events.push({type:"judgement",t:g,what:"throw",grade:"perfect"}),Y.events.push({type:"score",t:g,kind:"perfectThrow",points:100,label:"PERFECT THROW!",grade:"perfect"}),Y.events.push({type:"splash",t:g,pos:{...f.pos},vel:f3(0,1.2,3),intensity:0.45,kind:"board"}),a.trickPoints=100,a.flow=0.25;break;case"mount":i(0,5,9.5,0,0),z.pose="jumpOn",z.poseTime=0.15,z.crouch=0.8,Y.events.push({type:"judgement",t:g,what:"mount",grade:"perfect"}),Y.events.push({type:"score",t:g,kind:"cleanMount",points:100,label:"CLEAN MOUNT!",grade:"perfect"}),Y.events.push({type:"splash",t:g,pos:{...f.pos},vel:f3(0,2,4),intensity:0.7,kind:"board"}),a.trickPoints=200,a.flow=0.5;break;case"skim":i(0,14,10.5,0,0),z.pose="ride",a.distancePoints=180,a.trickPoints=200,a.multiplier=2,a.flow=0.6;break;case"wave":{let d=j(g,-1.5);i(-1.5,d.faceZ,8.5,0.55,0.7),z.pose="carve",z.crouch=0.5,a.distancePoints=620,a.trickPoints=200,a.multiplier=3,a.flow=0.4;break}case"air":{let u=j(g,0).crestZ-0.4;i(0,u,8,0.25,0);let b=f.pos.y;f.airborne=!0,f.airTime=0.45,f.pos.y+=1.9,f.vel.y=1,$2(0.25,-0.2,0.15,f.quat),z.pos={...f.pos},z.vel={...f.vel},z.pose="air",z.crouch=0.6,a.distancePoints=1184,a.trickPoints=600,a.multiplier=6,a.flow=0.35,a.combo=1,Y.events.push({type:"launch",t:g,pos:f3(0,b,u),vel:{...f.vel}}),Y.events.push({type:"splash",t:g,pos:f3(0,b,u),vel:f3(0,4,0),intensity:1,kind:"lip"});break}case"wipeout":i(0,20,3,0.4,0),z.onBoard=!1,f.attach="free",z.pose="wipeout",z.vel=f3(f.vel.x*0.75,2.4,f.vel.z*0.75),G="debug",Y.events.push({type:"wipeout",t:g,pos:{...f.pos},reason:"debug"});break;case"summary":i(0,12,2.5,2.6,0.2),z.pose="glide",z.crouch=0.15,p.distance=82.9,p.topSpeed=11.4,p.airs=2,p.runTime=21,p.wrapped=!0,E=0.9,G="glide-out",q={bestAirHeight:1.8,maxMultiplier:6},a.distancePoints=1184,a.trickPoints=600,a.multiplier=6,a.flow=0.2,Z.push({label:"PERFECT THROW!",points:100},{label:"CLEAN MOUNT!",points:100},{label:"CLEAN LANDING!",points:400});break}if(a.total=Math.round(a.distancePoints+a.trickPoints),a.best=Math.max(a.best,a.total),p.phase=T==="menu"?"runup":T,p.phaseTime=0,N.reset(Y),K.reset(Y),T==="summary")p.summary=B();Y.events.push({type:"phase",t:g,from:k,to:p.phase})}};return I};var W7=n7.input,B0=-1000;function tE(D){let{run:$,board:Y,rider:X}=D;switch($.phase){case"runup":return"run";case"throw":return X.onBoard?"ride":"mount";case"mount":case"skim":case"wave":case"air":if(Y.attach!=="ridden")return"ui";return Y.airborne?"air":"ride";default:return"ui"}}function eE(D={}){let $=D.aspect??W7.defaultAspect,Y=new Map,X=new Set,N=k2(),K=[],M="ui",J=0,L=0,E=!1,U=-1e9,W=0,G=null,C=!1,O="right",R=0,Q=!1,Z=0,q=!1,F=-1,B=-1e9,V=[],A=new Set,H="R",P=!1,w=0,j=0,I=!1,T=!1,_=(l)=>{if(l>L)L=l},k=(l)=>K.push(l),z=()=>{let l=0;for(let $6 of Y.values())if($6.kind!=="virtual")l++;return l},f=(l)=>{for(let $6 of Y.values())if($6.role===l)return $6;return null},p=(l)=>{for(let $6 of Y.values())if($6!==l)return $6;return null};function a(l,$6,E6){let r=l.hist,q6=r.length;if(q6<2)return{vx:0,vy:0};let R6=r[q6-1];if(E6-R6.ms>W7.staleMs)return{vx:0,vy:0};let s=R6;for(let y=q6-2;y>=0;y--){let Z6=r[y];if(R6.ms-Z6.ms>$6)break;s=Z6}let K6=(R6.ms-s.ms)/1000;if(K6<0.004)return{vx:0,vy:0};return{vx:(R6.x-s.x)/K6,vy:(R6.y-s.y)/K6}}function g(l,$6){let E6=($6.x-l.x)*$,r=$6.y-l.y;if(l.path+=Math.hypot(E6,r),l.x=$6.x,l.y=$6.y,$6.pressure&&$6.pressure>0)l.force=$6.pressure;l.hist.push({x:$6.x,y:$6.y,ms:$6.ms});while(l.hist.length>2&&($6.ms-l.hist[0].ms>W7.historyMs||l.hist.length>48))l.hist.shift()}function i(l,$6,E6,r,q6){return{id:l,kind:$6,x:E6,y:r,startX:E6,startY:r,startMs:q6,startT:J,force:0.5,role:null,hist:[{x:E6,y:r,ms:q6}],dir:0,strokeY:r,strokeMs:q6,extY:r,path:0}}function d(){Y.delete(B0)}function u(l){if(Y.has(B0)||Y.size>=2)return;let $6=l.role==="back"?"front":"back",E6=T6(l.y+($6==="back"?0.3:-0.3),0.05,0.95),r=i(B0,"virtual",l.x,E6,L);r.role=$6,Y.set(B0,r),E=!0}function b(l,$6){let E6=p(l);if(!E6){l.role=$6??"front",E=!1;return}if($6)l.role=$6,E6.role=$6==="front"?"back":"front";else if(!E){let r=l.y-E6.y,q6=Math.abs(r)>W7.roleDy?r<0:l.x<E6.x;l.role=q6?"front":"back",E6.role=q6?"back":"front"}else l.role=E6.role==="front"?"back":"front";E=!0}let n=(l)=>({x:l.x,y:l.y});function x(l,$6,E6,r){let q6=E6-U,R6=0.6;if(q6>=W7.strideMinMs&&q6<=W7.strideMaxMs){if(W>0)R6=T6(1-Math.abs(q6-W)/Math.max(q6,W),0,1);W=q6}else R6=U<-1e8?0.6:0.3,W=0;let s=r??l?.id??null,K6=s!==G;if(K6&&G!==null)C=!0;if(!K6&&C)R6*=0.7;else if(!C)R6*=0.9;G=s,U=E6,O=r?r==="L"?"left":"right":O==="left"?"right":"left",k({type:"stride",t:J,foot:O,strength:T6($6/W7.strideFull,0.3,1),rhythm:T6(R6,0,1)})}function G6(l,$6,E6,r){if(Q||r-R<W7.throwGuardMs)return;Q=!0,Z=r,k({type:"throwFlick",t:J,speed:l,angle:Math.atan2($6*$,-E6),vx:$6,vy:E6})}function A6(l){if(L-B<W7.popCooldownMs)return;B=L,V.length=0,k({type:"pop",t:J,strength:T6(l,0.25,1)})}function O6(l,$6){let E6=l.y;if(l.dir===0){if(E6-l.strokeY>0.012)l.dir=1;else if(l.strokeY-E6>0.012)l.dir=-1;l.extY=E6;return}if(l.dir>0){if(E6>=l.extY)l.extY=E6;else if(l.extY-E6>W7.reverse){let r=l.extY-l.strokeY;if(M==="run"&&r>=W7.strideMin)x(l,r,$6);l.dir=-1,l.strokeY=l.extY,l.strokeMs=$6,l.extY=E6}}else if(E6<=l.extY)l.extY=E6;else if(E6-l.extY>W7.reverse)l.dir=1,l.strokeY=l.extY,l.strokeMs=$6,l.extY=E6}function b6(l,$6,E6){let r=a(l,W7.flickWindowMs,$6);Y.delete(l.id);let q6=p(l)??null,R6=Math.hypot((l.x-l.startX)*$,l.y-l.startY),s=$6-l.startMs;if(!E6){if(M==="run"){if(l.dir>0&&l.extY-l.strokeY>=W7.strideMin)x(l,l.extY-l.strokeY,$6);else if(l.dir<0&&l.strokeY-l.y>=W7.flickMin){let K6=Math.max(($6-l.strokeMs)/1000,0.016),y=(l.strokeY-l.y)/K6,Z6=Math.max(Math.hypot(r.vx*$,r.vy),0.5*y),F6=Math.hypot(r.vx,r.vy)>0.001;if(Z6>=W7.flickMinSpeed)G6(Z6,F6?r.vx:l.x-l.startX,F6?r.vy:l.y-l.startY,$6)}}if(M==="ride"&&l.kind!=="virtual"){let K6=-r.vy;if(K6>W7.popReleaseV){let y=q6&&q6.kind!=="virtual"?q6:null,Z6=y?-a(y,W7.velWindowMs,$6).vy:0,F6=V.find((h6)=>$6-h6.ms<=W7.popPairMs);if(y?Z6>W7.popReleaseV*0.8:F6!==void 0||q6!==null&&q6.kind==="virtual"||_6(l))A6((Math.max(K6,Z6,F6?.v??0)-W7.popV)/(W7.popVFull-W7.popV)+0.25);else V.push({role:l.role,ms:$6,v:K6})}}if(R6<W7.tapTravel&&s<W7.tapMs)k({type:"tap",t:J,x:l.x,y:l.y})}if(M==="ride"&&l.role==="front"&&q6)k({type:"pumpRelease",t:J});if(M!=="ride")d();if(z()===0&&!Y.has(B0))E=!1,k({type:"release",t:J});if(F>=0&&z()===0)F=-1}function _6(l){return l.kind==="mouse"}function c6(l){let $6=f("front"),E6=f("back");if(N.count=Y.size,N.front=$6?y6($6,l):null,N.back=E6?y6(E6,l):null,$6&&E6){N.center.x=($6.x+E6.x)/2,N.center.y=($6.y+E6.y)/2;let r=($6.x-E6.x)*$,q6=E6.y-$6.y;N.spread=Math.hypot(r,q6),N.angle=Math.atan2(r,q6)}else if($6||E6){let r=$6??E6;N.center.x=r.x,N.center.y=r.y}if(N.steer!==void 0)delete N.steer}function y6(l,$6){let E6=a(l,W7.velWindowMs,$6);return{id:l.id,x:l.x,y:l.y,vx:E6.vx,vy:E6.vy,startX:l.startX,startY:l.startY,startT:l.startT,force:l.force}}function m6(l){let $6=A.has("ArrowLeft")||A.has("KeyA"),E6=A.has("ArrowRight")||A.has("KeyD"),r=A.has("ArrowDown")||A.has("KeyS"),q6=A.has("ArrowUp")||A.has("KeyW"),R6=(E6?1:0)-($6?1:0);if(w+=T6(R6-w,-W7.keySteerRate*l,W7.keySteerRate*l),M!=="ride"&&M!=="air"){w=0,j=0,I=!1,T=!1;return}if(M==="ride"){if(I=!1,j=0,r!==T)T=r,k({type:r?"pumpPress":"pumpRelease",t:J})}else{let Z6=(q6?-1:0)+(r?1:0);j+=T6(Z6*0.1-j,-0.6*l,0.6*l),T=r}let s=M==="ride"?!0:I,K6=M==="ride"?T:I,y=(Z6,F6,h6)=>({id:Z6,x:F6,y:h6,vx:0,vy:0,startX:F6,startY:h6,startT:J,force:0.5});N.count=s?K6?2:1:0,N.front=s&&K6?y(-1,W7.keyFront.x,W7.keyFront.y+j):null,N.back=s?y(-2,W7.keyBack.x,W7.keyBack.y+j):null,N.center.x=0.5,N.center.y=(W7.keyFront.y+W7.keyBack.y)/2+j,N.spread=W7.keyBack.y-W7.keyFront.y,N.angle=0,N.steer=w}return{get mode(){return M},get activeCount(){return Y.size},setAspect(l){if(Number.isFinite(l)&&l>0.2&&l<6)$=l},down(l){_(l.ms);let $6=l.kind??"touch";if($6==="touch"&&(l.size??0)>W7.palmPx){X.add(l.id);return}let E6=Y.get(l.id);if(E6)b6(E6,l.ms,!0);if($6==="mouse"){for(let F6 of[...Y.values()])if(F6.kind==="mouse")b6(F6,l.ms,!0)}else d();if(z()>=2){X.add(l.id);return}X.delete(l.id);let r=i(l.id,$6,l.x,l.y,l.ms);if(l.pressure&&l.pressure>0)r.force=l.pressure;let q6=p(r)??[...Y.values()][0]??null;Y.set(l.id,r);let R6=$6==="mouse"?l.shift?"back":"front":null;b(r,R6);let s=$6==="mouse"&&(M==="mount"||M==="ride"||M==="air"),K6=Y.size===2;if(s)u(r);let y=f("front"),Z6=f("back");if(M==="mount")if(y&&Z6){if(!q)q=!0,k({type:"mountPlace",t:J,front:n(y),back:n(Z6)});F=-1}else F=l.ms;else if(M==="air"){if(y&&Z6)k({type:"land",t:J,front:n(y),back:n(Z6)})}else if(M==="ride"){if(y&&Z6&&r.role==="front"){if($6==="mouse"?K6||q6!==null:q6!==null&&l.ms-q6.startMs>=W7.pumpBackHeldMs)k({type:"pumpPress",t:J})}}},move(l){_(l.ms);let $6=Y.get(l.id);if(!$6)return;g($6,l),O6($6,l.ms)},up(l){_(l.ms);let $6=Y.get(l.id);if(!$6){X.delete(l.id);return}if(l.x!==$6.x||l.y!==$6.y)g($6,l),O6($6,l.ms);b6($6,l.ms,!1)},cancel(l,$6){_($6);let E6=Y.get(l);if(!E6){X.delete(l);return}b6(E6,$6,!0)},cancelAll(l){_(l);for(let $6 of[...Y.values()])if($6.kind!=="virtual")b6($6,l,!0);d(),X.clear(),A.clear(),E=!1},key(l,$6,E6){if(!(l==="ArrowLeft"||l==="ArrowRight"||l==="ArrowUp"||l==="ArrowDown"||l==="KeyA"||l==="KeyD"||l==="KeyW"||l==="KeyS"||l==="Space"||l==="Enter"||l==="KeyR"))return!1;if(_(E6),!$6)return A.delete(l),!0;if(A.has(l))return!0;A.add(l),P=!0;let q6=l==="ArrowDown"||l==="KeyS",R6=l==="ArrowUp"||l==="KeyW";switch(M){case"run":if(q6)x(null,W7.strideFull,E6,H=H==="L"?"R":"L");else if(R6)G6(W7.keyThrowSpeed,0,-W7.keyThrowSpeed,E6);break;case"mount":if(l==="Space"&&!q)q=!0,k({type:"mountPlace",t:J,front:{...W7.keyFront},back:{...W7.keyBack}});break;case"ride":if(R6||l==="Space")A6(0.85);break;case"air":if((l==="Space"||q6)&&!I)I=!0,k({type:"land",t:J,front:{...W7.keyFront},back:{...W7.keyBack}});break;case"ui":if(l==="Enter"||l==="KeyR"||l==="Space")k({type:"tap",t:J,x:0.5,y:0.5});break}return!0},poll(l,$6){let E6=T6(l-J,0,0.25);J=l,L+=E6*1000*0.999;let r=tE($6);if(r!==M){if(r==="run"){U=-1e9,W=0,G=null,C=!1,Q=!1,R=L;for(let R6 of Y.values())R6.dir=0,R6.strokeY=R6.extY=R6.y,R6.strokeMs=L}if(r==="mount")q=!1,F=-1;if(r==="run"||r==="ui"||r==="mount")d();if(r==="air")I=!1;M=r}if(M==="run"&&Q&&L-Z>700)Q=!1;if(M==="mount"&&!q&&F>=0&&L-F>=W7.mountSoloMs){let R6=[...Y.values()].find((s)=>s.kind!=="virtual");if(R6)q=!0,k({type:"mountPlace",t:l,front:n(R6),back:n(R6)});F=-1}if(M==="ride"&&Y.size===2&&L-B>=W7.popCooldownMs){let R6=1/0,s=1/0,K6=0;for(let y of Y.values()){if(y.kind==="virtual")continue;K6++;let Z6=a(y,W7.velWindowMs,L);R6=Math.min(R6,-Z6.vy);let F6=y.y;for(let h6 of y.hist)if(L-h6.ms<=220&&h6.y>F6)F6=h6.y;s=Math.min(s,F6-y.y)}if(K6>0&&R6>W7.popV&&s>=W7.popTravel)A6((R6-W7.popV)/(W7.popVFull-W7.popV)+0.25)}for(let R6=V.length-1;R6>=0;R6--)if(L-V[R6].ms>W7.popPairMs)V.splice(R6,1);if(c6(L),P&&z()===0&&!Y.has(B0))m6(E6);let q6=K;K=[];for(let R6 of q6)R6.t=l;return{pair:N,events:q6}}}}var MK=(D)=>{let $=eE(),Y=D.getBoundingClientRect(),X=()=>{Y=D.getBoundingClientRect(),$.setAspect(Y.width/Math.max(Y.height,1))};X(),D.style.touchAction="none";let N=(R)=>({id:R.pointerId,x:T6((R.clientX-Y.left)/Math.max(Y.width,1),0,1),y:T6((R.clientY-Y.top)/Math.max(Y.height,1),0,1),ms:R.timeStamp,kind:R.pointerType==="mouse"?"mouse":R.pointerType==="pen"?"pen":"touch",size:Math.max(R.width||0,R.height||0),shift:R.shiftKey,pressure:R.pointerType==="mouse"?0:R.pressure});function K(R){if(R.pointerType==="mouse"&&R.button!==0)return;R.preventDefault(),X();try{D.setPointerCapture(R.pointerId)}catch{}$.down(N(R))}function M(R){if(R.pointerType==="mouse"&&R.buttons===0)return;R.preventDefault();let Q=typeof R.getCoalescedEvents==="function"?R.getCoalescedEvents():[];if(Q.length>1)for(let Z of Q)$.move(N(Z));else $.move(N(R))}function J(R){R.preventDefault(),$.up(N(R))}function L(R){$.cancel(R.pointerId,R.timeStamp)}function E(){$.cancelAll(performance.now())}function U(){if(document.hidden)E()}let W=(R)=>R instanceof HTMLElement&&(R.isContentEditable||/^(INPUT|TEXTAREA|SELECT|BUTTON)$/.test(R.tagName));function G(R){if(R.metaKey||R.ctrlKey||R.altKey||W(R.target))return;if($.key(R.code,!0,R.timeStamp))R.preventDefault()}function C(R){$.key(R.code,!1,R.timeStamp)}let O={passive:!1};return D.addEventListener("pointerdown",K,O),D.addEventListener("pointermove",M,O),D.addEventListener("pointerup",J,O),D.addEventListener("pointercancel",L,O),D.addEventListener("lostpointercapture",L,O),window.addEventListener("resize",X),window.addEventListener("blur",E),document.addEventListener("visibilitychange",U),window.addEventListener("keydown",G,O),window.addEventListener("keyup",C,O),{kind:"touch",poll:(R,Q)=>$.poll(R,Q),dispose(){D.removeEventListener("pointerdown",K,O),D.removeEventListener("pointermove",M,O),D.removeEventListener("pointerup",J,O),D.removeEventListener("pointercancel",L,O),D.removeEventListener("lostpointercapture",L,O),window.removeEventListener("resize",X),window.removeEventListener("blur",E),document.removeEventListener("visibilitychange",U),window.removeEventListener("keydown",G,O),window.removeEventListener("keyup",C,O)}}};function LK(D,$){try{let Y=globalThis.localStorage?.getItem(D);if(Y)return{...$,...JSON.parse(Y)}}catch{}return{...$}}function JK(D,$){try{globalThis.localStorage?.setItem(D,JSON.stringify($))}catch{}}var _4=LK("skimline.settings.v1",{music:!0,sfx:!0}),MD=LK("skimline.skills.v1",{swipe:0,flick:0,place:0,pump:0,land:0}),cY=new Set,O3={get(){return _4},set(D){Object.assign(_4,D),JK("skimline.settings.v1",_4);for(let $ of cY)$(_4)},subscribe(D){return cY.add(D),()=>cY.delete(D)},skill(D){return MD[D]??0},learnt(D){return(MD[D]??0)>=3},practised(D){MD[D]=Math.min(99,(MD[D]??0)+1),JK("skimline.skills.v1",MD)}};var EK=0.9,GK=1,WK=0.28,DG=84,A4=(D)=>440*2**((D-69)/12);function $G(D){let $=Math.floor(D.sampleRate*3),Y=t7(6033681),X=()=>D.createBuffer(1,$,D.sampleRate),N=X(),K=X(),M=X(),J=N.getChannelData(0),L=K.getChannelData(0),E=M.getChannelData(0),U=0,W=0,G=0,C=0,O=0,R=0,Q=0,Z=0;for(let F=0;F<$;F++){let B=Y()*2-1;J[F]=B*0.9,U=0.99886*U+B*0.0555179,W=0.99332*W+B*0.0750759,G=0.969*G+B*0.153852,C=0.8665*C+B*0.3104856,O=0.55*O+B*0.5329522,R=-0.7616*R-B*0.016898,L[F]=(U+W+G+C+O+R+Q+B*0.5362)*0.11,Q=B*0.115926,Z=(Z+0.02*B)/1.02,E[F]=Z*3.5}let q=Math.floor(D.sampleRate*0.05);for(let F of[J,L,E])for(let B=0;B<q;B++){let V=B/q;F[B]=F[B]*V+F[$-q+B]*(1-V)}return{white:N,pink:K,brown:M}}function YG(D,$,Y){let X=Math.floor(D.sampleRate*$),N=D.createBuffer(2,X,D.sampleRate),K=t7(518119);for(let M=0;M<2;M++){let J=N.getChannelData(M);for(let L=0;L<X;L++){let E=L/X,U=1+0.35*Math.sin(L*0.0105+M)*Math.exp(-E*9);J[L]=(K()*2-1)*(1-E)**Y*U*0.6}}return N}function XG(D,$){let{white:Y,pink:X,brown:N}=$G(D),K=t7(658704),M=D.createGain();M.gain.value=EK;let J=D.createDynamicsCompressor();J.threshold.value=-8,J.knee.value=4,J.ratio.value=20,J.attack.value=0.002,J.release.value=0.2;let L=D.createGain();L.gain.value=0.92,M.connect(J).connect(L).connect($);let E=D.createGain();E.gain.value=GK,E.connect(M);let U=D.createGain();U.gain.value=WK;let W=D.createBiquadFilter();W.type="lowpass",W.frequency.value=3800,W.Q.value=0.4,U.connect(W).connect(M);let G=D.createConvolver();G.buffer=YG(D,2.2,3.2);let C=D.createGain();C.gain.value=0.5,G.connect(C);let O=D.createGain();O.gain.value=0.35,O.connect(G),C.connect(U);let R=D.createGain();R.gain.value=1;let Q=D.createConvolver();Q.buffer=G.buffer;let Z=D.createGain();Z.gain.value=0.35,R.connect(Q).connect(Z).connect(E);let q=(E6,r)=>{if(!E6)return r;let q6=D.createStereoPanner();return q6.pan.value=T6(E6,-1,1),q6.connect(r),q6};function F(E6,r){let q6=D.createBufferSource();q6.buffer=r.buf??Y,q6.playbackRate.value=r.rate??1;let R6=D.createBiquadFilter();R6.type=r.type??"bandpass",R6.Q.value=r.q??0.9;let s=r.attack??0.004,K6=E6+s+r.decay;if(R6.frequency.setValueAtTime(r.f0,E6),r.f1!==void 0)R6.frequency.exponentialRampToValueAtTime(Math.max(20,r.f1),K6);let y=D.createGain();y.gain.setValueAtTime(0.0001,E6),y.gain.linearRampToValueAtTime(r.gain,E6+s),y.gain.exponentialRampToValueAtTime(0.0001,K6),q6.connect(R6).connect(y).connect(q(r.pan??0,r.dest??E));let Z6=K()*(q6.buffer.duration-0.1-Math.min(2.5,r.decay+s));q6.start(E6,Math.max(0,Z6)),q6.stop(K6+0.05)}function B(E6,r){let q6=D.createOscillator();q6.type=r.type??"sine",q6.frequency.setValueAtTime(r.f0,E6);let R6=r.attack??0.003,s=E6+R6+r.decay;if(r.f1!==void 0)q6.frequency.exponentialRampToValueAtTime(Math.max(10,r.f1),s);if(r.detune)q6.detune.value=r.detune;let K6=D.createGain();K6.gain.setValueAtTime(0.0001,E6),K6.gain.linearRampToValueAtTime(r.gain,E6+R6),K6.gain.exponentialRampToValueAtTime(0.0001,s);let y=K6;if(r.lp){let Z6=D.createBiquadFilter();Z6.type="lowpass",Z6.frequency.value=r.lp,K6.connect(Z6),y=Z6}q6.connect(K6),y.connect(q(r.pan??0,r.dest??E)),q6.start(E6),q6.stop(s+0.05)}let V=(E6,r)=>{let q6=D.createBufferSource();return q6.buffer=E6,q6.loop=!0,q6.start(0,r),q6},A=(E6,r,q6=0.7)=>{let R6=D.createBiquadFilter();return R6.type=E6,R6.frequency.value=r,R6.Q.value=q6,R6},H=(E6=0)=>{let r=D.createGain();return r.gain.value=E6,r},P=A("lowpass",320,0.5),w=H();V(N,0.3).connect(P).connect(w).connect(E);let j=[],I=[];for(let E6 of[-1,1]){let r=A("bandpass",900,0.55),q6=H();V(X,E6<0?0.2:1.7).connect(r).connect(q6).connect(q(E6*0.55,E)),j.push(r),I.push(q6)}let T=A("highpass",1500,0.6),_=A("bandpass",3200,0.8),k=H();V(Y,0.9).connect(T).connect(_).connect(k).connect(E);let z=A("bandpass",1500,2.2),f=H();V(Y,2.1).connect(z).connect(f).connect(E);let p=0.12;function a(E6,r){let q6=0.5+0.3*Math.sin(r*2*Math.PI/7.3)+0.2*Math.sin(r*2*Math.PI/11.9+1.3),R6=T6(E6.surf,0,1);w.gain.setTargetAtTime(0.32*(0.45+0.55*R6)*(0.75+0.25*q6),r,0.4);for(let s=0;s<2;s++){let K6=s===0?q6:0.5+0.3*Math.sin(r*2*Math.PI/8.1+2)+0.2*Math.sin(r*2*Math.PI/13.7);I[s].gain.setTargetAtTime(0.16*(0.3+0.7*R6)*(0.35+0.65*K6),r,0.35),j[s].frequency.setTargetAtTime(600+900*E6.near+500*K6,r,0.5)}k.gain.setTargetAtTime(0.22*T6(E6.hiss,0,1),r,p),_.frequency.setTargetAtTime(2200+2600*T6(E6.hissTone,0,1),r,p),f.gain.setTargetAtTime(0.3*T6(E6.carve,0,1),r,0.06),z.frequency.setTargetAtTime(1200+3000*T6(E6.edge,0,1),r,0.06)}function g(E6,r,q6={}){let R6=q6.volume??1,s=q6.pan??0,K6=q6.rate??1,y=T6(q6.size??0.6,0,1),Z6=0.94+K()*0.12;switch(E6){case"footstep":F(r,{type:"lowpass",f0:900*Z6,f1:280,q:0.6,decay:0.08,gain:0.32*R6,pan:s}),B(r,{f0:105*Z6*K6,f1:55,decay:0.07,gain:0.22*R6,pan:s});break;case"stepWet":F(r,{f0:1300*Z6,f1:700,q:1.1,decay:0.07,gain:0.34*R6,pan:s}),F(r+0.01,{type:"highpass",f0:3200*Z6,q:0.5,attack:0.01,decay:0.16,gain:0.12*R6,pan:s}),B(r,{f0:140*Z6,f1:70,decay:0.05,gain:0.18*R6,pan:s});break;case"throw":F(r,{f0:500,f1:2200,q:1.3,attack:0.07,decay:0.18,gain:0.28*R6,pan:s});break;case"boardSlap":F(r,{f0:1700*Z6,q:0.8,attack:0.002,decay:0.09,gain:0.75*R6,pan:s}),B(r,{type:"triangle",f0:230*Z6,f1:85,decay:0.08,gain:0.38*R6,pan:s}),F(r+0.02,{type:"highpass",f0:2400,attack:0.02,decay:0.5,gain:0.2*R6,pan:s});break;case"shhhk":F(r,{f0:3400*Z6,f1:1700,q:0.9,attack:0.03,decay:0.38,gain:0.34*R6,pan:s});break;case"spray":F(r,{type:"highpass",f0:3800*Z6,q:0.4,attack:0.03,decay:0.25+0.3*y,gain:0.16*R6*(0.4+y),pan:s});break;case"splash":F(r,{type:"lowpass",f0:5200,f1:1100,q:0.6,attack:0.006,decay:0.3+0.45*y,gain:0.42*R6*(0.4+0.6*y),pan:s}),F(r+0.03,{type:"highpass",f0:2800,attack:0.02,decay:0.4+0.4*y,gain:0.15*R6*y,pan:s});break;case"pop":B(r,{f0:130,f1:300,attack:0.01,decay:0.13,gain:0.32*R6,pan:s}),F(r,{f0:1100,f1:3800,q:0.9,attack:0.02,decay:0.28,gain:0.3*R6,pan:s});break;case"mount":B(r,{f0:110*Z6,f1:50,decay:0.16,gain:0.55*R6,pan:s}),F(r,{type:"lowpass",f0:900,f1:300,decay:0.1,gain:0.35*R6,pan:s}),F(r+0.015,{type:"highpass",f0:2600,attack:0.01,decay:0.3,gain:0.14*R6,pan:s});break;case"land":B(r,{f0:95,f1:42,decay:0.18+0.1*y,gain:(0.35+0.3*y)*R6,pan:s}),F(r,{type:"lowpass",f0:3600,f1:600,q:0.6,attack:0.004,decay:0.45+0.3*y,gain:(0.35+0.3*y)*R6,pan:s}),F(r+0.04,{type:"highpass",f0:3000,attack:0.02,decay:0.6,gain:0.18*R6,pan:s});break;case"pumpWhump":B(r,{f0:75,f1:55,attack:0.02,decay:0.12,gain:0.18*R6,pan:s});break;case"wipeout":F(r,{type:"lowpass",f0:4200,f1:260,q:0.5,attack:0.015,decay:1.4,gain:0.7*R6,pan:s}),B(r,{f0:70,f1:32,decay:0.55,gain:0.5*R6,pan:s});for(let F6=0;F6<5;F6++){let h6=r+0.35+F6*0.09+K()*0.05,D6=380+K()*420;B(h6,{f0:D6,f1:D6*1.8,decay:0.05,gain:0.05*R6,pan:s,lp:1800})}break;case"waveCrash":{let F6=1.4+1.8*y;F(r,{type:"lowpass",f0:2600+1600*y,f1:650,q:0.5,attack:0.18,decay:F6,gain:0.5*R6*(0.4+0.6*y),pan:s}),F(r+0.05,{buf:N,type:"lowpass",f0:240,q:0.6,attack:0.3,decay:F6*1.1,gain:0.6*R6*y,pan:s*0.5}),F(r+0.12,{type:"highpass",f0:3500,attack:0.1,decay:F6*0.7,gain:0.1*R6*y,pan:-s*0.4});break}case"uiTap":B(r,{f0:1250,decay:0.035,gain:0.12*R6}),B(r+0.012,{f0:1870,decay:0.03,gain:0.06*R6});break;case"callout":F(r,{f0:900,f1:4200,q:1.2,attack:0.05,decay:0.12,gain:0.12*R6}),B(r+0.04,{type:"triangle",f0:1568,decay:0.08,gain:0.07*R6});break;case"perfect":{[64,68,71,75,78,83].forEach((h6,D6)=>{let P6=r+D6*0.028;for(let[H6,u6,j6]of[["triangle",-6,0.075],["sine",7,0.06]])B(P6,{type:H6,f0:A4(h6),detune:u6,attack:0.006,decay:0.95-D6*0.06,gain:j6*R6,lp:5200}),B(P6,{type:H6,f0:A4(h6),detune:u6,attack:0.006,decay:0.9,gain:j6*0.8*R6,dest:R})});break}}}let i=[{root:40,tones:[52,56,59,63]},{root:37,tones:[49,52,56,59]},{root:33,tones:[45,49,52,56]},{root:35,tones:[47,51,54,57]}],d=[64,66,68,71,73,76,78,80],u=[[0,1,2,3,2,1,2,3],[0,2,1,3,0,2,3,2],[0,-1,2,-1,3,2,-1,1],[0,1,2,1,3,1,2,1]],b=t7(20863),n=60/DG/2,x=0,G6=0,A6=u[0],O6=!1,b6=U;function _6(E6,r,q6,R6=2600){let s=A4(r),K6=D.createBiquadFilter();K6.type="lowpass",K6.Q.value=2.2,K6.frequency.setValueAtTime(R6,E6),K6.frequency.exponentialRampToValueAtTime(420,E6+0.35);let y=D.createGain();y.gain.setValueAtTime(0.0001,E6),y.gain.linearRampToValueAtTime(q6,E6+0.004),y.gain.exponentialRampToValueAtTime(0.0001,E6+0.9),K6.connect(y),y.connect(b6),y.connect(O);for(let[Z6,F6,h6]of[["sawtooth",-5+b()*4,0.6],["square",4+b()*4,0.35]]){let D6=D.createOscillator();D6.type=Z6,D6.frequency.value=s,D6.detune.value=F6;let P6=D.createGain();P6.gain.value=h6,D6.connect(P6).connect(K6),D6.start(E6),D6.stop(E6+0.95)}}function c6(E6,r,q6){B(E6,{type:"triangle",f0:A4(r),attack:0.01,decay:q6,gain:0.42,dest:b6,lp:600})}function y6(E6,r){_6(E6,r,0.22,3600),_6(E6+n*0.5,r,0.12,3000)}function m6(E6,r=0.5){B(E6,{f0:120,f1:42,attack:0.002,decay:0.22,gain:r,dest:b6})}function g6(E6){F(E6,{f0:1900,q:3,decay:0.05,gain:0.22,dest:b6}),B(E6,{type:"triangle",f0:820,decay:0.03,gain:0.08,dest:b6})}function l(E6,r){F(E6,{type:"highpass",f0:6500,q:0.6,attack:0.012,decay:0.05,gain:r?0.1:0.06,dest:b6})}function $6(E6){let r=Math.floor(x/8)%i.length,q6=x%8,R6=i[r],s=q6%2===1?E6+n*0.16:E6;if(q6===0){if(b()<0.35)A6=u[Math.floor(b()*u.length)];if(r%2===0)O6=b()<0.55}let K6=A6[q6];if(K6>=0)_6(s,R6.tones[K6]+12,q6===0?0.2:0.13);if(q6===0)c6(E6,R6.root,n*3);if(q6===3)c6(s,R6.root+12,n*0.9);if(q6===4)c6(E6,R6.root+7,n*2.5);if(q6===0||q6===5)m6(s,q6===0?0.5:0.35);if(q6===2||q6===6)g6(E6);if(l(s,q6%2===0),O6&&(q6===1||q6===4||q6===6)&&b()<0.6)y6(s,d[Math.floor(b()*d.length)]);x++}return{ctx:D,sfxBus:E,musicBus:U,master:M,cue:g,beds:a,scheduleMusic(E6,r){if(r!==void 0&&G6<r)G6=r+0.05;let q6=0;while(G6<E6&&q6++<64)$6(G6),G6+=n},resetMusicClock(E6){G6=E6,x=0}}}var NG={perfect:0.35,good:0.5,sketchy:0.8,bad:1};function QK(){let D=null,$=null,Y=!1,X=O3.get().music,N=O3.get().sfx,K=!1,M=null,J=45,L=0.3,E=0,U=0,W=!1,G=()=>!!D&&D.state==="running";function C(){if(!$||!D)return;let B=D.currentTime;$.master.gain.setTargetAtTime(Y?0:EK,B,0.05),$.sfxBus.gain.setTargetAtTime(N?GK:0,B,0.05),$.musicBus.gain.setTargetAtTime(X?WK:0,B,0.3)}O3.subscribe((B)=>{if(X=B.music,N=B.sfx,X&&D)$?.resetMusicClock(D.currentTime+0.1);C()});function O(){if(D)return D;let B=window.AudioContext??window.webkitAudioContext;if(!B)return null;try{let V=navigator;if(V.audioSession)V.audioSession.type="ambient"}catch{}return D=new B({latencyHint:"interactive"}),$=XG(D,D.destination),C(),D}let R=(B)=>{if(B.target instanceof Element&&B.target.closest("#hud button"))F.play("uiTap")};document.addEventListener("click",R,!0);let Q=()=>{if(!D)return;if(document.hidden)D.suspend().catch(()=>{});else if(!K)D.resume().catch(()=>{})};document.addEventListener("visibilitychange",Q),window.addEventListener("pagehide",Q);let Z=()=>{if(D&&D.state!=="running"&&!K&&!document.hidden)F.unlock()};window.addEventListener("pointerup",Z,!0),window.addEventListener("touchend",Z,!0);function q(B,V,A){let H=$,P=V.rider.pos.x,w=(j)=>T6(-(j-P)/25,-0.8,0.8);switch(B.type){case"footstep":{let j=B.pos.z>-1.5;H.cue(j?"stepWet":"footstep",A,{volume:0.8,pan:B.foot==="left"?-0.12:0.12});break}case"judgement":if(B.what==="throw")H.cue("throw",A,{volume:0.9}),H.cue("boardSlap",A+0.14,{volume:B.grade==="perfect"?1:0.8});else if(B.what==="mount")H.cue("mount",A,{volume:B.grade==="bad"||B.grade==="sketchy"?1:0.85});if(B.grade==="perfect")H.cue("perfect",A+0.06,{volume:0.9});break;case"score":if(B.kind!=="distance"&&B.label)H.cue("callout",A+0.02,{volume:0.8});break;case"splash":if(B.kind==="rail")H.cue("spray",A,{size:B.intensity,pan:w(B.pos.x)});else if(B.kind==="lip")H.cue("spray",A,{size:1,volume:1.2,pan:w(B.pos.x)});else if(B.kind==="board")H.cue("shhhk",A,{volume:0.4+0.6*B.intensity});break;case"launch":H.cue("pop",A);break;case"land":H.cue("land",A,{size:NG[B.grade]});break;case"wipeout":H.cue("wipeout",A);break;case"pump":if(B.down)H.cue("pumpWhump",A);break;case"waveBreak":{J=B.pos.z;let j=T6(B.size/2,0.15,1);L=Math.min(1,L+0.25*j);let I=Math.hypot(B.pos.x-V.rider.pos.x,B.pos.z-V.rider.pos.z),T=T6(1.15-I/70,0.15,1);H.cue("waveCrash",A,{size:j,volume:T,pan:w(B.pos.x)});break}default:break}}let F={unlock(){let B=O();if(!B)return Promise.resolve();if(B.state==="running")return Promise.resolve();return M??=(async()=>{try{let V=B.createBuffer(1,1,B.sampleRate),A=B.createBufferSource();A.buffer=V,A.connect(B.destination),A.start(0),await B.resume()}catch{}finally{M=null}})(),M},update(B,V){if(!D||!$||!G())return;let A=D.currentTime;if(!W)W=!0,$.resetMusicClock(A+0.15);for(let d of V.events)q(d,B,A);let H=Math.max(0,Math.min(0.1,A-U));U=A,L=Math.max(0.25,L-H*0.03);let P=B.board,w=B.rider.pos.z,j=T6(1-Math.abs(J-w)/70,0,1),I=P.attach==="ridden"&&!P.airborne,T=P.attach==="free"&&P.speed>0.5,_=P.depth>0.005,k=T6(P.speed/12,0,1),z=I||T?k*(_?1:0.45)*(T?0.7:1):0,f=Math.abs(P.edge),p=Math.abs(P.edge-E)/Math.max(H,0.008333333333333333);E=P.edge;let a=I?T6(f*k*1.2+p*0.08,0,1):0,g=B.run.phase,i=T6(L*(0.55+0.45*j)+(g==="summary"?-0.1:0),0,1);if($.beds({surf:i,near:j,hiss:z,hissTone:k,carve:a,edge:f},A),X)$.scheduleMusic(A+0.3,A)},play(B,V){if(!$||!D||!G())return;$.cue(B,D.currentTime,{volume:V?.volume,pan:V?.pan,rate:V?.rate})},setMuted(B){Y=B,C()},setMusic(B){O3.set({music:B})},suspend(){K=!0,D?.suspend().catch(()=>{})},resume(){if(K=!1,D&&!document.hidden)D.resume().then(()=>$?.resetMusicClock(D.currentTime+0.1)).catch(()=>{})},dispose(){document.removeEventListener("click",R,!0),document.removeEventListener("visibilitychange",Q),window.removeEventListener("pagehide",Q),window.removeEventListener("pointerup",Z,!0),window.removeEventListener("touchend",Z,!0),D?.close().catch(()=>{}),D=null,$=null}};return F}var JD=(D)=>void D?.catch(()=>{});function KG(){let D=globalThis.Capacitor,$=D?.Plugins?.Haptics;if(!$||!D?.isNativePlatform?.())return null;let Y={light:"LIGHT",medium:"MEDIUM",heavy:"HEAVY"},X={success:"SUCCESS",warning:"WARNING",error:"ERROR"};return{name:"capacitor",impact:(N)=>JD($.impact({style:Y[N]})),notify:(N)=>JD($.notification({type:X[N]})),selection:()=>{JD($.selectionStart()),JD($.selectionChanged()),JD($.selectionEnd())}}}function MG(){let D=typeof navigator<"u"?navigator:null;if(!D||typeof D.vibrate!=="function")return null;let $=(Y)=>{try{D.vibrate(Y)}catch{}};return{name:"vibrate",impact:(Y)=>$(Y==="light"?8:Y==="medium"?16:32),notify:(Y)=>$(Y==="success"?[10,40,18]:Y==="warning"?[20,60,20]:[40,50,40]),selection:()=>$(4)}}var JG={name:"none",impact(){},notify(){},selection(){}};function LG(){return KG()??MG()??JG}var EG=45;function ZK(){let D=null,$=-1e9,Y=1,X=()=>D&&D.name!=="none"?D:D=LG(),N=(M=!1)=>{let J=typeof performance<"u"?performance.now():0;if(!M&&J-$<EG)return!1;return $=J,!0},K={impact(M){if(N(M==="heavy"))X().impact(M)},notify(M){if(N(!0))X().notify(M)},selection(){if(N())X().selection()},update(M,J){if(J.frozen||J.paused){Y=M.score.multiplier;return}for(let L of J.events)switch(L.type){case"judgement":if(L.grade==="perfect")K.notify("success");else if(L.what==="mount")K.impact(L.grade==="good"?"medium":"heavy");else if(L.what==="throw")K.impact("light");break;case"launch":K.impact("light");break;case"land":K.impact(L.grade==="perfect"||L.grade==="good"?"medium":"heavy");break;case"wipeout":K.notify("error");break;case"pump":if(L.down)K.selection();break;case"reset":Y=M.score.multiplier;break;default:break}if(M.score.multiplier>Y)K.impact("light");Y=M.score.multiplier}};return K}var HK=3,GG=0.3,BK=0.28,WG=3,Y2={x:0.85,y:0.6},V4={x:0.15,y:0.72},nY=0.62,QG=2.6,ZG=new Set(["skim","wave","air","wipeout"]),HG={perfectThrow:"perfect",goodThrow:"good",cleanMount:"banner",sloppyMount:"warn",air:"info",cleanLanding:"perfect",sketchyLanding:"warn",wrap:"banner",soulCarve:"banner",stumble:"warn",wipeout:"bad"},BG={none:"",swipe:"Swipe down to run",flick:"Flick up to throw",place:"Two fingers down — your feet",pump:"Tap the front finger to pump"},UG={none:"",swipe:"Tap ↓ in rhythm to run",flick:"↑ to throw",place:"Space — feet on the board",pump:"←/→ steer · hold ↓ to pump · Space to jump"},p7=(D)=>T6(D,0,1),g3=(D)=>1-(1-p7(D))**3,UK=(D)=>p7(D)**3,CK=(D)=>{let $=p7(D);return $<0.5?4*$*$*$:1-(-2*$+2)**3/2},U0=(D,$=1.9)=>{let Y=p7(D)-1;return 1+($+1)*Y*Y*Y+$*Y*Y},C0=(D)=>Math.round(D).toLocaleString("en-US"),CG=(D)=>String(Math.round(D));var FK=new WeakMap;function K7(D,$,Y){let X=FK.get(D);if(!X)FK.set(D,X=new Map);if(X.get($)===Y)return;X.set($,Y),D.style.setProperty($,Y)}var OK=new WeakMap;function LD(D,$){if(OK.get(D)===$)return;OK.set(D,$),D.textContent=$}function M7(D,$,Y,X){let N=document.createElement(D);if($)N.className=$;if(X)N.textContent=X;return Y?.appendChild(N),N}function qK(){let Y=[],X=(M,J,L,E,U=0)=>{let W=[],G=30;for(let C=0;C<=30;C++){let O=(L+(E-L)*C/30)*Math.PI/180;W.push(`${(40+M*Math.sin(O)).toFixed(1)},${(58+U-J*Math.cos(O)).toFixed(1)}`)}return`M${W.join("L")}`},N=[[3.5,7,-160,160],[8,14,-150,158,60],[12.5,21,-146,150],[17,28,-150,146,-70],[21.5,35,-154,150],[26,42,-158,156,100],[30.5,49,-162,160]];for(let[M,J,L,E,U]of N)if(U===void 0)Y.push(X(M,J,L,E));else Y.push(X(M,J,L,U-10)),Y.push(X(M,J,U+10,E));Y.push(X(26,30,125,235,24));let K=Y.join(" ");return`<svg viewBox="0 0 80 120" aria-hidden="true">
    <path d="${K}" fill="none" stroke="rgba(6,24,44,0.42)" stroke-width="7.5" stroke-linecap="round"/>
    <path d="${K}" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round"/>
  </svg>`}function iY(D,$,Y,X=1){let N=t7(45317+X*7919),K=(W,G)=>W+(G-W)*N(),M=[],J=26;for(let W=0;W<=26;W++){let G=W/26;M.push(`${(10+G*375).toFixed(1)},${(18-G*8+Math.sin(G*3.1)*3+K(-1.6,1.6)).toFixed(1)}`)}for(let W=0;W<6;W++){let G=12+W*10.5+K(-1.5,1.5);M.push(`${K(372,399).toFixed(1)},${G.toFixed(1)}`,`${K(352,378).toFixed(1)},${(G+5).toFixed(1)}`)}for(let W=26;W>=0;W--){let G=W/26;M.push(`${(10+G*370).toFixed(1)},${(80-G*12-Math.sin(G*2.7)*3+K(-2,2)).toFixed(1)}`)}for(let W=5;W>=0;W--){let G=20+W*10.5+K(-1.5,1.5);M.push(`${K(0,10).toFixed(1)},${(G+4).toFixed(1)}`,`${K(10,22).toFixed(1)},${G.toFixed(1)}`)}let L=`M${M.join("L")}Z`,E=[];for(let W=0;W<9;W++){let G=K(16,74),C=K(20,80);while(C<360){let O=K(30,120),R=Math.min(380,C+O),Q=-(R-C)*0.022,Z=K(0.8,2.6),q=N()<0.55;E.push(`<path d="M${C.toFixed(1)} ${(G-C*0.022).toFixed(1)}l${(R-C).toFixed(1)} ${Q.toFixed(1)}" stroke="${q?"rgba(255,255,255,0.22)":"rgba(0,24,70,0.22)"}" stroke-width="${Z.toFixed(1)}" stroke-linecap="round"/>`),C=R+K(8,50)}}let U=[];for(let W=0;W<4;W++)U.push(`<ellipse cx="${K(380,398).toFixed(1)}" cy="${K(8,70).toFixed(1)}" rx="${K(1.5,4).toFixed(1)}" ry="${K(1,2).toFixed(1)}" fill="url(#${D})"/>`);return`<svg viewBox="0 0 400 90" preserveAspectRatio="none" aria-hidden="true">
    <defs><linearGradient id="${D}" x1="0" y1="0" x2="0.15" y2="1">
      <stop offset="0" stop-color="${$}"/><stop offset="1" stop-color="${Y}"/></linearGradient></defs>
    <path fill="rgba(6,34,80,0.5)" transform="translate(3 6)" d="${L}"/>
    <path fill="url(#${D})" d="${L}"/>
    <g fill="none">${E.join("")}</g>${U.join("")}
  </svg>`}var FG=`<svg viewBox="0 0 44 44" aria-hidden="true">
  <circle cx="22" cy="22" r="18" fill="rgba(10,30,50,0.18)" stroke="rgba(6,24,44,0.35)" stroke-width="5"/>
  <circle cx="22" cy="22" r="18" fill="none" stroke="#fff" stroke-width="2.4"/>
  <rect x="16.2" y="14.5" width="3.6" height="15" rx="1.8" fill="#fff"/>
  <rect x="24.2" y="14.5" width="3.6" height="15" rx="1.8" fill="#fff"/>
</svg>`,RK='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4a8 8 0 1 1-7.4 5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><path d="M3 3.5l2 6 5.6-2.6z" fill="currentColor"/></svg>',OG='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#14202c"/><path d="M9 7l6 5-6 5z" fill="#fff"/></svg>';function PK(){let D=null,$=[],Y=(o)=>{for(let Q6 of $)Q6(o)},X=0,N=0,K=!0,M=!1,J,L,E,U=[],W,G,C,O,R,Q,Z,q={},F,B,V,A,H,P,w,j,I,T=0,_=0,k=0,z=-10,f=1,p=0,a=-10,g=2*Math.PI*21,i=[],d=0,u=null,b={kind:"none"},n=0,x=0,G6=0,A6=0,O6=0,b6=!1,_6=new Set,c6=!1,y6=0,m6=[],g6=[],l=!1,$6=0,E6=!1,r=-1;function q6(o){L=M7("div","hud-score",o);let Q6=M7("div","hud-score-col",L);E=M7("div","hud-total ink",Q6,"0");let m=M7("div","hud-flow",Q6);U=[];for(let M6=0;M6<HK;M6++)U.push(M7("i","",M7("b","",m)));W=M7("div","hud-mult",L),W.innerHTML=`<svg viewBox="0 0 50 50" aria-hidden="true">
      <circle cx="25" cy="25" r="21" fill="rgba(8,26,46,0.28)" stroke="rgba(255,255,255,0.32)" stroke-width="3.2"/>
      <circle class="arc" cx="25" cy="25" r="21" fill="none" stroke="#25a6ff" stroke-width="3.6" stroke-linecap="round"
        transform="rotate(-90 25 25)" stroke-dasharray="${g.toFixed(2)}" stroke-dashoffset="${g.toFixed(2)}"/>
    </svg>`,C=W.querySelector("circle.arc"),O=M7("i","hud-mult-flash",W),G=M7("span","ink",W,"x1")}function R6(o){Q=M7("div","hud-hints",o);let Q6=(m)=>{let M6=M7("div",`hud-fp ${m}`,Q);return M7("i","ring",M6),M7("div","print",M6).innerHTML=qK(),M7("span","label ink-sm",M6,m==="front"?"FRONT":"BACK"),M6};q.front=Q6("front"),q.back=Q6("back"),q.streak=M7("div","hud-streak",Q),q.tip=M7("div","hud-fp tip",Q),M7("i","disc",q.tip),M7("div","print",q.tip).innerHTML=qK(),q.pumpRing=M7("i","hud-pumpring",Q),q.arrow=M7("div","hud-arrow",Q),q.arrow.innerHTML='<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M8 14l12 12 12-12" fill="none" stroke="rgba(6,24,44,0.4)" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><path d="M8 14l12 12 12-12" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>',Z=M7("div","hud-caption",Q)}function s(o){F=M7("div","hud-summary",o),B=M7("div","card",F),H=M7("div","hud-newbest ink",void 0,"NEW BEST!"),V=M7("div","actions",F);let Q6=M7("button","hud-again",V);Q6.innerHTML=`${RK}<span>RIDE AGAIN</span>`,Q6.setAttribute("aria-label","Ride again"),Q6.addEventListener("click",()=>Y("restart")),A=M7("button","hud-skip",o),A.innerHTML=`${OG}<span>SKIP</span>`,A.addEventListener("click",()=>Y("skip"))}function K6(o){P=M7("div","hud-title",o);let Q6=M7("div","logo",P);M7("div","banner",Q6).innerHTML=iY("brushTitle","#45b6ff","#0f63c4"),M7("div","word ink-xl",Q6,"SKIMLINE"),M7("div","sub ink-sm",P,"SKIMBOARD SURF");let m=typeof matchMedia==="function"&&matchMedia("(pointer: coarse)").matches;M7("div","tap ink",P,m?"TAP TO START":"PRESS ENTER TO START"),M7("div","how ink-sm",P,"Your two fingers are your feet")}function y(o){w=M7("div","hud-sheet",o);let Q6=M7("div","sheet-card",w);M7("h2","",Q6,"PAUSED");let m=M7("button","hud-again",Q6);m.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4l13 8-13 8z" fill="currentColor"/></svg><span>RESUME</span>',m.addEventListener("click",()=>Z6(!1));let M6=M7("div","sheet-row",Q6),Y6=M7("button","sheet-btn",M6);Y6.innerHTML=`${RK}<span>RESTART</span>`,Y6.addEventListener("click",()=>{M=!1,w.classList.remove("show"),J.classList.remove("hidden"),Y("restart")}),j=M7("button","sheet-btn toggle",M6),j.addEventListener("click",()=>O3.set({music:!O3.get().music})),I=M7("button","sheet-btn toggle",M6),I.addEventListener("click",()=>O3.set({sfx:!O3.get().sfx}));let X6=()=>{let w6=O3.get();j.innerHTML=`<span>MUSIC</span><b>${w6.music?"ON":"OFF"}</b>`,I.innerHTML=`<span>SOUND</span><b>${w6.sfx?"ON":"OFF"}</b>`,j.classList.toggle("off",!w6.music),I.classList.toggle("off",!w6.sfx)};X6(),O3.subscribe(X6)}function Z6(o){if(o===M)return;M=o,w.classList.toggle("show",o),J.classList.toggle("hidden",o),Y(o?"pause":"resume")}let F6=!1,h6=(o)=>{if(F6=!0,o.key==="Escape"||o.key==="p"||o.key==="P")Z6(!M);else if((o.key==="Enter"||o.key===" ")&&E6&&r<0)r=X},D6=()=>{if(E6&&r<0)r=X};async function P6(){let o=document.fonts;if(!o?.load)return;let Q6=[o.load('italic 900 32px "Skim Display"',"SKIMLINE 0123456789x!"),o.load('italic 800 20px "Skim Condensed"',"RUN SUMMARY 0123456789"),o.load('700 16px "Skim Condensed"',"TOTAL DISTANCE 0123456789")];await Promise.race([Promise.all(Q6).catch(()=>{}),new Promise((m)=>setTimeout(m,2500))])}function H6(o,Q6,m,M6=0){if(!R)return;if(i.find((p6)=>p6.text===o&&X-p6.born<0.3))return;let X6=M7("div",`hud-co ${Q6}`,R);if(Q6==="banner"||Q6==="bad"){let p6=`brush${d++}`;M7("div","banner",X6).innerHTML=Q6==="bad"?iY(p6,"#ff7a5c","#c22d2d",d):iY(p6,"#3fb0ff","#1366c9",d),M7("div","text ink",X6,o)}else{let p6=o.split(" "),l6=Q6==="perfect"&&p6.length>=2?[p6.slice(0,Math.ceil(p6.length/2)).join(" "),p6.slice(Math.ceil(p6.length/2)).join(" ")]:[o],x6=M7("div","text ink",X6);l6.forEach((e,f6)=>{if(f6)x6.appendChild(document.createElement("br"));x6.appendChild(document.createTextNode(e))})}if(M6>0)M7("div","pts ink-sm",X6,`+${C0(M6)}`);let w6=X6.offsetHeight||40,v6={el:X6,style:Q6,text:o,born:X,until:X+Math.max(0.6,m),y:0,height:w6};i.unshift(v6);while(i.length>WG)i.pop().el.remove()}function u6(){let o=0;for(let Q6=0;Q6<i.length;Q6++){let m=i[Q6],M6=X-m.born;if(X>m.until+BK){m.el.remove(),i.splice(Q6--,1);continue}m.y=M6<0.000001?o:m.y+(o-m.y)*Math.min(1,N*16);let Y6=M6/GG,X6=p7((X-m.until)/BK),w6=0,v6=1,p6=0,l6=1;if(m.style==="banner"||m.style==="bad"){p6=-7;let f6=g3(Y6*1.25),W6=m.el.firstElementChild;K7(W6,"transform",`scaleX(${(f6*(1-UK(X6))).toFixed(3)})`),K7(W6,"transform-origin",X6>0?"100% 50%":"0% 50%");let z6=p7((M6-0.06)/0.22),S6=m.el.children[1];K7(S6,"transform",`translateX(${((1-U0(z6,1.4))*-1.5+X6*1.2).toFixed(3)}em)`),K7(S6,"opacity",(p7(z6*3)*(1-X6)).toFixed(3)),v6=1+0.12*(1-g3(Y6))}else p6=-5,v6=Y6<1?1.75-0.75*U0(Y6,2.4):1,l6=p7(Y6*4)*(1-X6),w6=-2.2*UK(X6),p6+=(1-g3(Y6))*-6;let x6=m.el.querySelector(".pts");if(x6){let f6=p7((M6-0.12)/0.2);K7(x6,"opacity",(f6*(1-X6)).toFixed(3)),K7(x6,"transform",`translateY(${((1-g3(f6))*0.6).toFixed(3)}em)`)}K7(m.el,"opacity",l6.toFixed(3)),K7(m.el,"transform",`translate(${w6.toFixed(3)}em, ${m.y.toFixed(1)}px) rotate(${p6.toFixed(2)}deg) scale(${v6.toFixed(3)})`);let e=x6&&(m.style==="banner"||m.style==="bad")?m.height*0.35:0;o+=(m.height*1.2+e+6)*(1-X6)}}function j6(o){if(_6.has(o))return;_6.add(o),O3.practised(o)}function v(o){let Q6=o.run.phase,m=o.input.count;switch(Q6){case"runup":if(G6<3&&!O3.learnt("swipe"))return{kind:"swipe"};if(!O3.learnt("flick"))return{kind:"flick"};return{kind:"none"};case"throw":case"mount":return m<2&&!O3.learnt("place")?{kind:"place",front:Y2,back:V4}:{kind:"none"};case"skim":case"wave":return O6<4&&!O3.learnt("pump")&&o.run.phaseTime<8?{kind:"pump"}:{kind:"none"};case"air":return m<2&&!O3.learnt("land")?{kind:"place",front:Y2,back:V4}:{kind:"none"};default:return{kind:"none"}}}let S=(o,Q6)=>o.kind===Q6.kind;function t(o){let Q6=o.run.phase,m=o.input.count;if(Q6==="runup"&&m>0&&A6===0)G6++;A6=m;let M6=o.board.pumping;if((Q6==="skim"||Q6==="wave")&&M6!==b6){if(O6++,O6>=4)j6("pump")}b6=M6}function U6(o){let Q6=c6||M||E6?{kind:"none"}:u??v(o);if(M)n=0;if(!S(Q6,b)){if(n=Math.max(0,n-N*7),n<=0)b=Q6,x=X}else b=Q6,n=Math.min(1,n+N*5);let m=b.kind,M6=m==="none"?0:n;if(K7(Q,"opacity",(M6*nY).toFixed(3)),K7(Q,"visibility",M6>0.001?"visible":"hidden"),M6<=0.001)return;LD(Z,(F6?UG:BG)[m]);let Y6=X-x,X6=(1-p7((Y6-QG)/0.4))/nY;K7(Z,"opacity",Math.min(X6,1/nY).toFixed(3)),K7(Z,"visibility",X6>0.001?"visible":"hidden");let{front:w6,back:v6,tip:p6,streak:l6,pumpRing:x6,arrow:e}=q,f6=(S6,d6)=>K7(S6,"display",d6?"block":"none");f6(w6,m==="place"||m==="pump"),f6(v6,m==="place"),f6(p6,m==="swipe"||m==="flick"),f6(l6,m==="swipe"||m==="flick"),f6(x6,m==="pump"),f6(e,m==="swipe"||m==="flick");let W6=(S6,d6,t6,L7=1)=>{K7(S6,"left",`${(d6.x*100).toFixed(2)}%`),K7(S6,"top",`${(d6.y*100).toFixed(2)}%`),K7(S6,"transform",`translate(-50%, -50%) scale(${t6.toFixed(3)})`),K7(S6,"opacity",L7.toFixed(3))},z6=(S6,d6)=>{let t6=S6.querySelector(".ring");if(!t6)return;K7(t6,"transform",`translate(-50%, -50%) scale(${(0.55+0.9*g3(d6)).toFixed(3)})`),K7(t6,"opacity",(0.9*(1-d6)).toFixed(3))};if(m==="place"){let S6=b.kind==="place"?b.front:Y2,d6=b.kind==="place"?b.back:V4,t6=U0(Y6/0.28,2.2),L7=U0((Y6-0.1)/0.28,2.2),_7=1+0.04*Math.sin(Y6*4.2);W6(v6,d6,(0.4+0.6*t6)*_7,p7(Y6/0.12)),W6(w6,S6,(0.4+0.6*L7)*_7,p7((Y6-0.1)/0.12)),z6(v6,Y6%1.2/1.2),z6(w6,(Y6+0.6)%1.2/1.2)}else if(m==="pump"){let d6=Y6%0.75/0.75,t6=d6<0.22?g3(d6/0.22):1-CK((d6-0.22)/0.5);W6(w6,Y2,1-0.16*t6,1),z6(w6,d6),K7(x6,"left",`${Y2.x*100}%`),K7(x6,"top",`${Y2.y*100}%`);let L7=p7((d6-0.05)/0.5);K7(x6,"transform",`translate(-50%, -50%) scale(${(0.7+1.1*g3(L7)).toFixed(3)})`),K7(x6,"opacity",(d6<0.05?0:0.85*(1-L7)).toFixed(3))}else if(m==="swipe"||m==="flick"){let S6,d6,t6,L7,_7;if(m==="swipe"){let G7=Math.floor(Y6/0.85);L7=Y6%0.85/0.85,S6=G7%2===0?V4.x:Y2.x,d6=0.56,t6=0.84;let P7=CK(p7((L7-0.15)/0.6));_7=p7(L7/0.15)*(1-p7((L7-0.8)/0.2)),L7=P7}else{let G7=Y6%1.35/1.35;S6=Y2.x,d6=0.84,t6=0.5,L7=g3(p7((G7-0.38)/0.16)),_7=p7(G7/0.1)*(1-p7((G7-0.62)/0.12))}let q7=d6+(t6-d6)*L7;W6(p6,{x:S6,y:q7},m==="flick"&&L7<0.01?0.88:1,_7),K7(e,"left",`${S6*100}%`),K7(e,"top",`${(t6+(t6>d6?0.09:-0.09))*100}%`),K7(e,"transform",`translate(-50%, -50%) rotate(${t6>d6?0:180}deg)`),K7(e,"opacity",(0.35+0.65*_7).toFixed(3));let j7=Math.min(d6,q7),F7=Math.abs(q7-d6);K7(l6,"left",`${S6*100}%`),K7(l6,"top",`${(j7*100).toFixed(2)}%`),K7(l6,"height",`${(F7*100).toFixed(2)}%`),K7(l6,"opacity",(_7*p7(F7*8)).toFixed(3)),K7(l6,"background",m==="flick"?"linear-gradient(to top, rgba(255,255,255,0), rgba(255,255,255,0.75))":"linear-gradient(to bottom, rgba(255,255,255,0), rgba(255,255,255,0.75))")}}function L6(o,Q6){let m=o.score,M6=ZG.has(o.run.phase)&&!c6?1:0;if(k=Q6?M6:T6(k+Math.sign(M6-k)*N*5,0,1),K7(L,"opacity",k.toFixed(3)),K7(L,"transform",`translateY(${((1-g3(k))*-1.2).toFixed(3)}em)`),m.total>_+40&&!Q6)z=X;if(_=m.total,Q6||Math.abs(m.total-T)<1)T=m.total;else T+=(m.total-T)*Math.min(1,N*9)+Math.sign(m.total-T)*Math.min(Math.abs(m.total-T),N*30);LD(E,CG(T));let Y6=(X-z)/0.3;if(K7(E,"transform",`scale(${(Y6<1?1+0.18*Math.sin(Y6*Math.PI):1).toFixed(3)})`),m.multiplier>f&&!Q6)a=X,p=0;if(Q6||m.multiplier<f)p=m.flow;if(f=m.multiplier,p+=(m.flow-p)*Math.min(1,N*8),Q6)p=m.flow;LD(G,`x${m.multiplier}`),K7(C,"stroke-dashoffset",(g*(1-p7(p))).toFixed(2));let X6=(X-a)/0.45,w6=X6<1?1+0.38*Math.sin(X6*Math.PI)*(1-X6*0.6):1;K7(W,"transform",`scale(${w6.toFixed(3)})`),K7(O,"opacity",(X6<1?0.9*(1-X6):0).toFixed(3)),K7(O,"transform",`translate(-50%, -50%) scale(${(X6<1?1+0.9*g3(X6):1).toFixed(3)})`);let v6=p7(p)*HK;U.forEach((p6,l6)=>K7(p6,"transform",`scaleX(${p7(v6-l6).toFixed(3)})`))}function I6(){if(!c6)return;let o=X-y6,Q6=g3(o/0.24);K7(B,"transform",`translateX(${((1-Q6)*3).toFixed(3)}em)`),K7(B,"opacity",p7(o/0.12).toFixed(3)),g6.forEach((X6,w6)=>{let v6=p7((o-0.08-w6*0.025)/0.16);K7(X6,"opacity",v6.toFixed(3)),K7(X6,"transform",`translateX(${((1-g3(v6))*1.2).toFixed(3)}em)`)});for(let X6 of m6){let w6=g3((o-X6.at)/0.28);LD(X6.el,X6.fmt(X6.value*w6))}let m=B.querySelector(".bar i");if(m)K7(m,"transform",`scaleX(${(Number(m.dataset.v??0)*g3((o-0.15)/0.3)).toFixed(3)})`);let M6=(o-0.3)/0.14;K7(H,"display",l?"block":"none"),K7(H,"opacity",p7(M6*3).toFixed(3)),K7(H,"transform",`rotate(-9deg) scale(${(M6<1?2.3-1.3*g3(M6):1+0.03*Math.sin((o-0.44)*5)).toFixed(3)})`);let Y6=U0((o-0.18)/0.22,1.6);K7(V,"opacity",p7((o-0.18)/0.1).toFixed(3)),K7(V,"transform",`translateY(${((1-Y6)*1.5).toFixed(3)}em)`),K7(A,"opacity",p7((o-0.22)/0.12).toFixed(3))}function V6(o){if(!E6)return;if(r<0&&o.run.phase!=="runup"&&o.run.phase!=="menu")r=X;let Q6=r<0?0:p7((X-r)/0.3);if(Q6>=1){E6=!1,K7(P,"display","none");return}K7(P,"display","flex"),K7(P,"opacity",(1-Q6).toFixed(3));let m=P.querySelector(".logo"),M6=U0(X/0.4,1.6);K7(m,"transform",`rotate(-6deg) scale(${((0.6+0.4*M6)*(1+Q6*0.25)).toFixed(3)})`);let Y6=P.querySelector(".tap");K7(Y6,"opacity",(0.55+0.45*(0.5+0.5*Math.cos(X*4))).toFixed(3)),K7(Y6,"transform",`scale(${(1+0.04*Math.cos(X*4)).toFixed(3)})`)}let J6={async init(o){D=o,o.replaceChildren(),o.classList.add("hud"),J=M7("button","hud-pause",o),J.innerHTML=FG,J.setAttribute("aria-label","Pause"),J.addEventListener("click",()=>Z6(!M)),q6(o),R=M7("div","hud-callouts",o),R6(o),s(o),K6(o),y(o);let Q6=window.__skim?.options;if(E6=!!Q6&&!Q6.phase&&!Q6.autopilot,!E6)K7(P,"display","none");window.addEventListener("pointerdown",D6,{capture:!0,passive:!0}),window.addEventListener("keydown",h6),window.__skimHud=J6,await P6()},update(o,Q6){if(!D)return;N=Math.min(Q6.dt,0.1)/T6(o.timeScale||1,0.2,1),X+=N;let m=!1;for(let Y6 of Q6.events)switch(Y6.type){case"reset":m=!0;for(let X6 of i)X6.el.remove();i.length=0,G6=0,O6=0,_6=new Set,n=0,b={kind:"none"};break;case"score":if(Y6.kind!=="distance"&&Y6.label){let X6=HG[Y6.kind]??"info";H6(Y6.label,X6,X6==="info"?1:1.5,Y6.points)}break;case"wipeout":J6.callout("WIPEOUT!","bad",1.8);break;case"judgement":if(Y6.grade==="perfect"||Y6.grade==="good")if(Y6.what==="throw")j6("flick");else if(Y6.what==="mount")j6("place");else j6("land");break;case"phase":if(Y6.from==="runup"&&Y6.to==="throw"&&G6>=3)j6("swipe");break}$6=o.score.best,t(o);let M6=o.run.phase==="summary"&&o.run.summary!==null;if(M6&&!c6)J6.showSummary(o.run.summary);else if(!M6&&c6)J6.hideSummary();L6(o,m),u6(),U6(o),I6(),V6(o),K7(D,"visibility",K?"visible":"hidden")},callout(o,Q6,m=1.4){H6(o,Q6,m)},setFingerHint(o){u=o.kind==="none"?null:o},showSummary(o){c6=!0,y6=X,l=o.newBest,B.replaceChildren(),m6=[],g6=[],M7("h2","",B,"RUN SUMMARY");let Q6=M7("div","body",B),m=(x6,e,f6,W6)=>{m6.push({el:x6,value:e,fmt:f6,at:W6}),x6.textContent=f6(0)},M6=(x6,e="")=>{let f6=M7("div",`row ${e}`,Q6);return g6.push(f6),M7("span","",f6,x6),M7("b","",f6)},Y6=M7("div","row head total",Q6);g6.push(Y6),M7("span","",Y6,"SCORE"),m(M7("b","",Y6),o.total,C0,0.1),Y6.appendChild(H),m(M6("DISTANCE"),o.distance,(x6)=>`${x6.toFixed(1)} m`,0.11),m(M6("TOP SPEED"),o.topSpeed*3.6,(x6)=>`${x6.toFixed(0)} km/h`,0.12),m(M6("AIRS"),o.airs,(x6)=>`${Math.round(x6)}${o.airs>0?`  ·  ${o.bestAirTime.toFixed(1)}s best`:""}`,0.14),m(M6("TRICK POINTS","accent"),o.trickPoints,C0,0.16);let X6=M7("div","bar",Q6);g6.push(X6);let w6=M7("i","",X6);w6.dataset.v=String(p7(o.total>0?o.trickPoints/o.total:0));let v6=new Map;for(let x6 of o.bonuses){let e=x6.label.replace(/!+$/,""),f6=v6.get(e)??{n:0,pts:0};f6.n++,f6.pts+=x6.points,v6.set(e,f6)}let p6=[...v6].sort((x6,e)=>e[1].pts-x6[1].pts),l6=p6.length>5?p6.slice(0,4):p6;if(l6.forEach(([x6,e],f6)=>{m(M6(e.n>1?`${x6} ×${e.n}`:x6,"bonus"),e.pts,(W6)=>`+${C0(W6)}`,0.18+f6*0.02)}),p6.length>l6.length){let x6=p6.slice(l6.length),e=x6.reduce((f6,[,W6])=>f6+W6.pts,0);m(M6(`+${x6.length} MORE BONUSES`,"bonus"),e,(f6)=>`+${C0(f6)}`,0.28)}if(!o.newBest)LD(M6("BEST","best"),C0(Math.max($6,o.total)));F.classList.add("show"),A.classList.add("show"),I6()},hideSummary(){c6=!1,F?.classList.remove("show"),A?.classList.remove("show")},setVisible(o){K=o,D?.classList.toggle("hud-hidden",!o)},onAction(o){$.push(o)},dispose(){window.removeEventListener("pointerdown",D6,{capture:!0}),window.removeEventListener("keydown",h6),D?.replaceChildren(),D=null,$.length=0,i.length=0}};return J6}function _K(D){let $=new URLSearchParams(D).get("gpu");return $==="mesh"?"mesh":$==="1"||$==="pass"?"pass":"off"}function AK(D,$){let Y=D.getContext(),X=$==="off"?null:Y.getExtension("EXT_disjoint_timer_query_webgl2"),N=[],K=[],M={},J={},L=null,E=new WeakSet,U=(C)=>{if(!X||L)return;let O=K.pop()??Y.createQuery();if(!O)return;Y.beginQuery(X.TIME_ELAPSED_EXT,O),L={q:O,label:C}},W=()=>{if(!X||!L)return;Y.endQuery(X.TIME_ELAPSED_EXT),N.push(L),L=null},G=(C)=>{if(C.name)return C.name;let O=C.material,Q=C.geometry?.attributes?.position?.count??0,Z=C.parent,q="";while(Z&&!Z.isScene){if(Z.name){q=Z.name+"/";break}Z=Z.parent}return`${q}${O?.name||O?.type||C.type}#${Q}`};return{mode:$,supported:!!X,begin:U,end:W,poll(){if(!X)return;let C=Y.getParameter(X.GPU_DISJOINT_EXT),O=!1;while(N.length){let Q=N[0];if(!Y.getQueryParameter(Q.q,Y.QUERY_RESULT_AVAILABLE))break;N.shift();let Z=Y.getQueryParameter(Q.q,Y.QUERY_RESULT);if(K.push(Q.q),!C)M[Q.label]=(M[Q.label]??0)+Z/1e6;O=!0}if(!O)return;let R=0;for(let Q in M){let Z=M[Q];R+=Z,J[Q]=J[Q]===void 0?Z:J[Q]*0.9+Z*0.1,M[Q]=0}J.total=J.total===void 0?R:J.total*0.9+R*0.1},read(){return{...J}},hookScene(C){if(!X||$!=="mesh")return;C.traverse((O)=>{let R=O;if(!(R.isMesh||R.isPoints||R.isSprite||R.isLine)||E.has(O))return;E.add(O);let Q=G(O),Z=O.onBeforeRender,q=O.onAfterRender;O.onBeforeRender=function(...F){Z.apply(this,F),U(Q)},O.onAfterRender=function(...F){W(),q.apply(this,F)}})}}}var ED=6,I4=80,qG=`
varying vec2 vUv;
void main() {
  vUv = position.xy * 0.5 + 0.5;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`,RG=`
precision highp float;
uniform sampler2D uTex;
uniform vec2 uTexel;
uniform float uThreshold;
uniform float uKnee;
varying vec2 vUv;
vec3 pre(vec2 uv) {
  vec3 c = min(texture2D(uTex, uv).rgb, vec3(24.0));
  float br = max(c.r, max(c.g, c.b));
  float soft = clamp(br - uThreshold + uKnee, 0.0, 2.0 * uKnee);
  soft = soft * soft / (4.0 * uKnee + 1e-4);
  float w = max(soft, br - uThreshold) / max(br, 1e-4);
  // a little un-thresholded light = gentle film halation
  return c * (w + 0.035);
}
void main() {
  vec3 a = pre(vUv + uTexel * vec2(-1.0, -1.0));
  vec3 b = pre(vUv + uTexel * vec2(1.0, -1.0));
  vec3 c = pre(vUv + uTexel * vec2(-1.0, 1.0));
  vec3 d = pre(vUv + uTexel * vec2(1.0, 1.0));
  // Karis average: stops single hot pixels (glitter) from flickering through the chain
  float wa = 1.0 / (1.0 + max(a.r, max(a.g, a.b)));
  float wb = 1.0 / (1.0 + max(b.r, max(b.g, b.b)));
  float wc = 1.0 / (1.0 + max(c.r, max(c.g, c.b)));
  float wd = 1.0 / (1.0 + max(d.r, max(d.g, d.b)));
  gl_FragColor = vec4((a * wa + b * wb + c * wc + d * wd) / (wa + wb + wc + wd), 1.0);
}`,PG=`
precision highp float;
uniform sampler2D uTex;
uniform vec2 uTexel;
varying vec2 vUv;
void main() {
  vec2 t = uTexel;
  vec3 a = texture2D(uTex, vUv + t * vec2(-2.0, -2.0)).rgb;
  vec3 b = texture2D(uTex, vUv + t * vec2(0.0, -2.0)).rgb;
  vec3 c = texture2D(uTex, vUv + t * vec2(2.0, -2.0)).rgb;
  vec3 d = texture2D(uTex, vUv + t * vec2(-2.0, 0.0)).rgb;
  vec3 e = texture2D(uTex, vUv).rgb;
  vec3 f = texture2D(uTex, vUv + t * vec2(2.0, 0.0)).rgb;
  vec3 g = texture2D(uTex, vUv + t * vec2(-2.0, 2.0)).rgb;
  vec3 h = texture2D(uTex, vUv + t * vec2(0.0, 2.0)).rgb;
  vec3 i = texture2D(uTex, vUv + t * vec2(2.0, 2.0)).rgb;
  vec3 j = texture2D(uTex, vUv + t * vec2(-1.0, -1.0)).rgb;
  vec3 k = texture2D(uTex, vUv + t * vec2(1.0, -1.0)).rgb;
  vec3 l = texture2D(uTex, vUv + t * vec2(-1.0, 1.0)).rgb;
  vec3 m = texture2D(uTex, vUv + t * vec2(1.0, 1.0)).rgb;
  vec3 o = e * 0.125 + (a + c + g + i) * 0.03125 + (b + d + f + h) * 0.0625 + (j + k + l + m) * 0.125;
  gl_FragColor = vec4(o, 1.0);
}`,_G=`
precision highp float;
uniform sampler2D uTex;
uniform vec2 uTexel;
uniform float uWeight;
varying vec2 vUv;
void main() {
  vec2 t = uTexel;
  vec3 o = texture2D(uTex, vUv).rgb * 4.0;
  o += (texture2D(uTex, vUv + t * vec2(-1.0, 0.0)).rgb + texture2D(uTex, vUv + t * vec2(1.0, 0.0)).rgb
      + texture2D(uTex, vUv + t * vec2(0.0, -1.0)).rgb + texture2D(uTex, vUv + t * vec2(0.0, 1.0)).rgb) * 2.0;
  o += texture2D(uTex, vUv + t * vec2(-1.0, -1.0)).rgb + texture2D(uTex, vUv + t * vec2(1.0, -1.0)).rgb
     + texture2D(uTex, vUv + t * vec2(-1.0, 1.0)).rgb + texture2D(uTex, vUv + t * vec2(1.0, 1.0)).rgb;
  gl_FragColor = vec4(o * (uWeight / 16.0), 1.0);
}`,AG=`
uniform sampler2D uScene;
uniform vec2 uSunUv;
uniform float uSunOn;
uniform float uAspect;
varying vec2 vUv;
varying float vSunVis;
float sunTap(vec2 o) {
  vec3 c = texture2D(uScene, uSunUv + o * vec2(1.0 / uAspect, 1.0)).rgb;
  return smoothstep(3.0, 9.0, dot(c, vec3(0.3, 0.6, 0.1)));
}
void main() {
  vUv = position.xy * 0.5 + 0.5;
  float vis = 0.0;
  if (uSunOn > 0.0) {
    // how much of the sun disc survives rider / clouds / horizon: 9 taps across the disc
    const float r = 0.011;
    vis = sunTap(vec2(0.0)) * 2.0
        + sunTap(vec2(r, 0.0)) + sunTap(vec2(-r, 0.0)) + sunTap(vec2(0.0, r)) + sunTap(vec2(0.0, -r))
        + sunTap(vec2(r, r) * 0.6) + sunTap(vec2(-r, r) * 0.6) + sunTap(vec2(r, -r) * 0.6) + sunTap(vec2(-r, -r) * 0.6);
    vis *= uSunOn / 10.0;
  }
  vSunVis = vis;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`,VG=`
precision highp float;
uniform sampler2D uScene;
uniform sampler2D uBloom;
uniform float uBloomStrength;
uniform vec2 uSunUv;
uniform float uAspect;
uniform float uFlare;
uniform float uTime;
uniform float uVignette;
varying vec2 vUv;
varying float vSunVis;

float ghost(vec2 p, vec2 c, float r) {
  float d = length(p - c) / r;
  // soft disc with a slightly brighter rim, like a blurred aperture image
  return smoothstep(1.0, 0.72, d) * (0.55 + 0.45 * smoothstep(0.2, 0.95, d));
}
vec3 lensFlare(vec2 uv) {
  vec2 p = (uv - 0.5) * vec2(uAspect, 1.0);
  vec2 s = (uSunUv - 0.5) * vec2(uAspect, 1.0);
  vec3 f = vec3(0.0);
  // ghosts strung along the sun → centre axis (orange / pink / green, as in the reference)
  f += vec3(0.55, 0.75, 0.25) * ghost(p, -s * 0.58, 0.040) * 0.13;
  f += vec3(1.00, 0.36, 0.30) * ghost(p, -s * 0.80, 0.060) * 0.20;
  f += vec3(1.00, 0.55, 0.22) * ghost(p, -s * 0.97, 0.034) * 0.12;
  f += vec3(0.95, 0.45, 0.55) * ghost(p, -s * 0.30, 0.022) * 0.10;
  f += vec3(0.35, 0.55, 0.85) * ghost(p, s * 0.42, 0.018) * 0.07;
  f += vec3(1.00, 0.62, 0.35) * ghost(p, -s * 1.32, 0.105) * 0.05;
  // anamorphic streak + veiling glare around the sun
  vec2 q = p - s;
  f += vec3(1.0, 0.66, 0.36) * exp(-abs(q.y) * 75.0) * exp(-abs(q.x) * 1.9) * 0.30;
  f += vec3(1.0, 0.70, 0.42) * exp(-length(q) * 4.2) * 0.16;
  return f;
}
float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
void main() {
  vec3 c = texture2D(uScene, vUv).rgb;
  c += texture2D(uBloom, vUv).rgb * uBloomStrength;
  if (vSunVis > 0.001) c += lensFlare(vUv) * (vSunVis * uFlare);

  // ── grade, scene-referred ──
  c *= vec3(1.04, 0.99, 0.95);                                 // warm white balance
  float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
  c = mix(vec3(l), c, 1.20);                                   // saturation
  c = max(c, 0.0);
  c = pow(c / 0.18, vec3(1.13)) * 0.18;                        // contrast about mid grey
  float sh = 1.0 - smoothstep(0.0, 0.35, l);
  c += vec3(-0.004, 0.002, 0.010) * sh;                        // cool, slightly teal shadows
  c *= mix(vec3(1.0), vec3(1.03, 1.0, 0.95), smoothstep(0.4, 2.0, l)); // golden highlights

  vec2 v = (vUv - 0.5) * vec2(mix(1.0, uAspect, 0.35), 1.0);
  c *= 1.0 - uVignette * smoothstep(0.25, 1.05, dot(v, v) * 2.0);

  gl_FragColor = vec4(c, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  // dither away 8-bit banding in the sky gradient
  gl_FragColor.rgb += (hash12(gl_FragCoord.xy + fract(uTime) * 61.0) - 0.5) / 255.0;
}`;function sY(D,$=4){try{let Y=new Y3(4,4,{type:_3,samples:$}),X=D.getRenderTarget();D.setRenderTarget(Y);let N=D.getContext(),K=N.checkFramebufferStatus(N.FRAMEBUFFER)===N.FRAMEBUFFER_COMPLETE;return D.setRenderTarget(X),Y.dispose(),K}catch{return!1}}function IG(D,$,Y,X,N=!0){let K=$,M=2,J=2,L=N&&sY(D),E=new l7;E.setAttribute("position",new S7([-1,-1,0,3,-1,0,-1,3,0],3));let U=new q2,W=new D2(-1,1,1,-1,0,1),G=new g7(E);G.frustumCulled=!1,U.add(G);let C={type:N?_3:$3,format:J3,minFilter:r7,magFilter:r7,wrapS:w5,wrapT:w5,generateMipmaps:!1,stencilBuffer:!1},O=typeof location<"u"?new URLSearchParams(location.search):null,R=O?.get("msaa")?Number(O.get("msaa")):null,Q=O?.get("bloom")==="0",Z=(_)=>!L||!_.post?0:R!==null?R:_.tier==="high"?4:_.tier==="medium"?2:0,q=new Y3(M,J,{...C,depthBuffer:!0,samples:Z(K)}),F=[],B=(_,k,z=qG)=>new D3({vertexShader:z,fragmentShader:_,uniforms:k,depthTest:!1,depthWrite:!1,blending:W5,toneMapped:!1}),V=B(RG,{uTex:{value:null},uTexel:{value:new C7},uThreshold:{value:1},uKnee:{value:0.6}}),A=B(PG,{uTex:{value:null},uTexel:{value:new C7}}),H=B(_G,{uTex:{value:null},uTexel:{value:new C7},uWeight:{value:1}});H.blending=z5,H.blendEquation=i5,H.blendSrc=D5,H.blendDst=D5,H.transparent=!0;let P=B(VG,{uScene:{value:null},uBloom:{value:null},uBloomStrength:{value:0},uSunUv:{value:new C7(0.5,0.5)},uSunOn:{value:0},uAspect:{value:1.7777777777777777},uFlare:{value:1},uTime:{value:0},uVignette:{value:0.34}},AG);P.toneMapped=!0;let w=new c,j=new c;function I(){for(let f of F)f.dispose();if(F=[],!K.bloom||!K.post||Q)return;let _=K.tier==="high"?6:5,k=M,z=J;for(let f=0;f<_;f++)if(k=Math.max(2,Math.floor(k/2)),z=Math.max(2,Math.floor(z/2)),F.push(new Y3(k,z,{...C,depthBuffer:!1})),Math.min(k,z)<=8)break}function T(_,k){G.material=_,D.setRenderTarget(k),D.render(U,W)}return{render(_,k,z,f){let p=D.autoClear;if(D.autoClear=!0,D.setRenderTarget(q),X.mode==="pass")X.begin("scene");if(D.render(k,z),X.mode==="pass")X.end(),X.begin("post");let a=D.info.autoReset;D.info.autoReset=!1,D.autoClear=!1;let g=F.length;if(g>0){V.uniforms.uTex.value=q.texture,V.uniforms.uTexel.value.set(1/M,1/J),T(V,F[0]);for(let b=1;b<g;b++){let n=F[b-1];A.uniforms.uTex.value=n.texture,A.uniforms.uTexel.value.set(1/n.width,1/n.height),T(A,F[b])}for(let b=g-2;b>=0;b--){let n=F[b+1];H.uniforms.uTex.value=n.texture,H.uniforms.uTexel.value.set(1/n.width,1/n.height),H.uniforms.uWeight.value=1,T(H,F[b])}}let i=P.uniforms;i.uScene.value=q.texture,i.uBloom.value=g>0?F[0].texture:null,i.uBloomStrength.value=g>0?0.36/g:0,i.uAspect.value=M/J,i.uTime.value=f.time,z.getWorldDirection(j);let d=j.x*Y.x+j.y*Y.y+j.z*Y.z,u=0;if(d>0.05){w.set(z.position.x+Y.x*1000,z.position.y+Y.y*1000,z.position.z+Y.z*1000).project(z);let b=Math.max(Math.abs(w.x),Math.abs(w.y));u=1-Math.min(Math.max((b-0.9)/0.1,0),1),i.uSunUv.value.set(w.x*0.5+0.5,w.y*0.5+0.5)}if(i.uSunOn.value=u,i.uFlare.value=K.post?1:0,T(P,null),X.mode==="pass")X.end();D.info.autoReset=a,D.autoClear=p},setSize(_,k,z){let f=Math.max(2,Math.floor(_*z)),p=Math.max(2,Math.floor(k*z));if(f===M&&p===J&&F.length>0===(K.bloom&&K.post&&!Q))return;M=f,J=p,q.setSize(M,J),I()},setQuality(_){let k=Z(_);if(K=_,q.samples!==k)q.dispose(),q=new Y3(M,J,{...C,depthBuffer:!0,samples:k});I()},dispose(){q.dispose();for(let _ of F)_.dispose();F=[],V.dispose(),A.dispose(),H.dispose(),P.dispose(),E.dispose()}}}var VK=(D,$)=>{let Y=new bY({canvas:D,antialias:!1,depth:!1,alpha:!1,powerPreference:"high-performance",stencil:!1});if(!Y.capabilities.isWebGL2)throw Error("WebGL2 is required");Y.outputColorSpace=L0,Y.toneMapping=A3.render.toneMapping==="agx"?h0:b0,Y.toneMappingExposure=A3.render.exposure,Y.shadowMap.enabled=$.shadows,Y.shadowMap.type=B2,Y.setClearColor(new E7(15185292),1);let X=AK(Y,typeof location<"u"?_K(location.search):"off"),N=new q2,K=new d3(A3.camera.fov,1.7777777777777777,A3.camera.near,A3.camera.far);K.position.set(0,2,-30),K.lookAt(0,1,0);let M=f5(),J=new L4(new E7(1,0.75,0.5),7.5);J.castShadow=$.shadows,J.shadow.mapSize.set($.shadowMapSize,$.shadowMapSize);let L=J.shadow.camera;L.left=-ED,L.right=ED,L.top=ED,L.bottom=-ED,L.near=1,L.far=I4*2,L.updateProjectionMatrix(),J.shadow.bias=-0.0005,J.shadow.normalBias=0.02,J.shadow.radius=2.2,N.add(J,J.target);let E=new M4(new E7(0.62,0.76,1),new E7(1,0.7,0.46),1.25);N.add(E),N.fog=new l0(new E7(0.78,0.42,0.27),0.0013);let U=new c(M.x,M.y,M.z).normalize(),W=new c(0,1,0).cross(U).normalize(),G=new c().crossVectors(U,W).normalize(),C=new c,O=null,R=null,Q=1,Z=1,q=1,F=null,B=[],V=[],A=(I)=>{I.preventDefault();for(let T of B)T()},H=()=>{Q=Z=0,j.resize();for(let I of V)I()};D.addEventListener("webglcontextlost",A,!1),D.addEventListener("webglcontextrestored",H,!1);let P=Y.getContext(),w={halfFloatRT:sY(Y,0),msaaHalfFloat:sY(Y,4),floatLinear:Y.extensions.has("OES_texture_float_linear"),timerQuery:Y.extensions.has("EXT_disjoint_timer_query_webgl2"),maxTextureSize:Y.capabilities.maxTextureSize,maxSamples:Y.capabilities.maxSamples,renderer:(()=>{let I=P.getExtension("WEBGL_debug_renderer_info");return String(I?P.getParameter(I.UNMASKED_RENDERER_WEBGL):P.getParameter(P.RENDERER))})()},j={caps:w,gl:Y,scene:N,camera:K,sun:J,hemi:E,sunDirection:M,quality:$,setPostChain(I){if(O&&O!==I)O.dispose();if(I!==R)R=null;O=I,O?.setSize(Q,Z,q)},setQuality(I){if(j.quality=I,Y.shadowMap.enabled=I.shadows,J.castShadow=I.shadows,J.shadow.mapSize.x!==I.shadowMapSize)J.shadow.mapSize.set(I.shadowMapSize,I.shadowMapSize),J.shadow.map?.dispose(),J.shadow.map=null;R?.setQuality(I),j.resize()},resize(){let I=Math.max(1,D.clientWidth||window.innerWidth),T=Math.max(1,D.clientHeight||window.innerHeight),_=F??Math.min(window.devicePixelRatio||1,j.quality.dprCap);if(I===Q&&T===Z&&_===q)return;Q=I,Z=T,q=_,Y.setPixelRatio(q),Y.setSize(I,T,!1),K.aspect=I/T,K.updateProjectionMatrix(),O?.setSize(I,T,q)},render(I,T){let _=2*ED/J.shadow.mapSize.x;C.set(T.x,T.y+1.3,T.z);let k=Math.round(C.dot(W)/_)*_,z=Math.round(C.dot(G)/_)*_,f=C.dot(U);if(C.set(W.x*k+G.x*z+U.x*f,W.y*k+G.y*z+U.y*f,W.z*k+G.z*z+U.z*f),J.target.position.copy(C),J.position.set(C.x+U.x*I4,C.y+U.y*I4,C.z+U.z*I4),J.target.updateMatrixWorld(),X.mode==="mesh")X.hookScene(N);if(O)O.render(Y,N,K,I);else Y.setRenderTarget(null),Y.render(N,K);X.poll()},setDprOverride(I){F=I===null?null:Math.max(0.5,Math.min(I,4)),j.resize()},gpuTimes(){return X.supported?X.read():null},onContextLost(I){B.push(I)},onContextRestored(I){V.push(I)},stats(){return{calls:Y.info.render.calls,triangles:Y.info.render.triangles,textures:Y.info.memory.textures,programs:Y.info.programs?.length??0}},dispose(){D.removeEventListener("webglcontextlost",A,!1),D.removeEventListener("webglcontextrestored",H,!1),O?.dispose(),Y.dispose()}};j.resize();{if(!w.halfFloatRT)console.warn("[skim] RGBA16F not renderable: 8-bit post chain (no HDR bloom)");R=IG(Y,$,M,X,w.halfFloatRT),j.setPostChain(R)}return j};var k4=1.117,kG=0.0005,TG=7411,GD=512,oY=8,IK=`
#ifndef SKIM_SKY_CHUNK
#define SKIM_SKY_CHUNK
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform vec3 uSkyZenith;
uniform vec3 uSkyMid;
uniform vec3 uSkyHorizon;
uniform vec3 uSkyHaze;
uniform vec3 uSkyGlow;
uniform sampler2D uSkyCloudTex;
uniform float uSkyCloudRot;

// analytic sky: gradient + sun halo, no clouds, no sun disc
vec3 skyBase(vec3 dir) {
  float h = clamp(dir.y, 0.0, 1.0);
  float sp = max(dot(dir, uSunDir), 0.0);
  float az = dot(normalize(dir.xz + vec2(1e-5)), normalize(uSunDir.xz)) * 0.5 + 0.5; // 1 = sun side
  vec3 hor = mix(uSkyHorizon * vec3(0.80, 0.80, 1.02), uSkyHorizon, az * az);
  vec3 c = mix(hor, uSkyMid, smoothstep(0.0, 0.19, h));
  c = mix(c, uSkyZenith, smoothstep(0.06, 0.52, h));
  c = mix(c, uSkyHaze * mix(0.82, 1.0, az), exp(-h * 20.0) * 0.6);
  float g = pow(sp, 4.0) * 0.12 + pow(sp, 22.0) * 0.30 + pow(sp, 300.0) * 0.9;
  c += uSkyGlow * g * (1.0 - 0.45 * h);
  return c;
}
// baked clouds: premultiplied HDR colour + alpha
vec4 skyClouds(vec3 dir) {
  float el = asin(clamp(dir.y, 0.0, 1.0));
  vec2 uv = vec2(atan(dir.x, dir.z) * 0.15915494 + uSkyCloudRot, el * ${(1/k4).toFixed(6)});
  return texture2D(uSkyCloudTex, uv);
}
// sky radiance in world direction dir (no sun disc)
vec3 skyColor(vec3 dir) {
  vec3 d = normalize(dir);
  vec4 cl = skyClouds(d);
  return skyBase(d) * (1.0 - cl.a) + cl.rgb;
}
// aerial perspective toward the (cloud-free) horizon colour; warmer toward the sun
vec3 skyFog(vec3 color, vec3 worldPos, vec3 camPos) {
  vec3 v = worldPos - camPos;
  float dist = length(v);
  // clear nearby, thick toward the horizon
  float f = 1.0 - exp(-pow(dist * 0.0015, 1.5));
  vec3 fd = normalize(vec3(v.x, 0.035 * dist, v.z));
  return mix(color, skyBase(fd), f);
}
#endif
`,zG=`
precision highp float;
precision highp sampler2D;
${IK}
uniform sampler2D uPuffs;
uniform int uPuffCount;
varying vec2 vUv;

float h3(vec3 p) {
  p = fract(p * 0.1031);
  p += dot(p, p.zyx + 31.32);
  return fract((p.x + p.y) * p.z);
}
float vn(vec3 p) {
  vec3 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(mix(h3(i), h3(i + vec3(1, 0, 0)), f.x), mix(h3(i + vec3(0, 1, 0)), h3(i + vec3(1, 1, 0)), f.x), f.y),
    mix(mix(h3(i + vec3(0, 0, 1)), h3(i + vec3(1, 0, 1)), f.x), mix(h3(i + vec3(0, 1, 1)), h3(i + vec3(1, 1, 1)), f.x), f.y),
    f.z);
}
float fbm(vec3 p) {
  float a = 0.5, s = 0.0;
  for (int i = 0; i < 5; i++) { s += a * vn(p); p = p * 2.03 + 17.1; a *= 0.5; }
  return s / 0.96875;
}

float fbm3(vec3 p) {
  float a = 0.5, s = 0.0;
  for (int i = 0; i < 3; i++) { s += a * vn(p); p = p * 2.03 + 17.1; a *= 0.5; }
  return s / 0.875;
}
// union of puffs at (warped) direction dw; P = blended per-puff params, W = weight
float puffH(vec3 dw, float elB, out vec4 P, out float W, out vec3 N) {
  N = vec3(0.0);
  float H = 0.0;
  W = 0.0;
  P = vec4(0.0);
  for (int i = 0; i < ${GD}; i++) {
    if (i >= uPuffCount) break;
    vec4 p = texelFetch(uPuffs, ivec2(i, 0), 0);
    float cd = dot(dw, p.xyz);
    if (cd <= cos(p.w)) continue;
    vec4 q = texelFetch(uPuffs, ivec2(i, 1), 0);
    vec3 t = (dw / cd - p.xyz) / tan(p.w);
    float rho2 = dot(t, t);
    if (rho2 >= 1.0) continue;
    float cut = smoothstep(q.x - 0.012, q.x + 0.03, elB); // flat-ish base
    float h = (1.0 - rho2);
    N += h * h * p.w * normalize(t - p.xyz * sqrt(h));
    h = h * h * cut * 1.5; // soft shoulders: lets the noise carve a wide, ragged edge band
    float wt = h * h * p.w + 1e-6;
    P += wt * q;
    W += wt;
    H = max(H, h);
  }
  if (W > 0.0) P /= W;
  return H;
}
// cheap density for light samples
float densLite(vec3 d) {
  vec3 w = vec3(fbm3(d * 8.0 + 3.1), fbm3(d * 8.0 + 11.7), fbm3(d * 8.0 + 23.3)) - 0.5;
  vec3 dw = normalize(d + w * 0.05);
  vec4 P; float W; vec3 N;
  float H = puffH(dw, mix(asin(clamp(d.y, -1.0, 1.0)), asin(clamp(dw.y, -1.0, 1.0)), 0.2), P, W, N);
  if (W <= 0.0) return 0.0;
  // opacity, not density: thin shoulders shadow as much as the core, so no edge is brighter
  // than the body merely for being an edge
  float wisp = step(1.5, P.z);
  return smoothstep(0.0, 0.22, H * (1.3 - 0.5 * wisp) - fbm3(dw * 13.0 + 6.3) * 0.3 - fbm3(dw * 34.0 + 1.7) * 0.4);
}

void main() {
  float az = vUv.x * 6.2831853;
  float el = vUv.y * ${k4.toFixed(4)};
  vec3 d = vec3(sin(az) * cos(el), sin(el), cos(az) * cos(el));
  float fadeTop = smoothstep(${k4.toFixed(4)}, ${(k4-0.12).toFixed(4)}, el);
  vec3 base = skyBase(d);
  float sd = dot(d, uSunDir);
  float toward = max(sd, 0.0);

  // ── high cirrus streaks (behind the cumulus) ──
  vec2 pp = d.xz / max(d.y, 0.06);
  float ci = fbm(vec3(pp.x * 0.42 + pp.y * 0.30, pp.y * 1.9 - pp.x * 0.65, 7.3));
  ci += 0.35 * (fbm(vec3(pp.x * 1.7 + pp.y * 1.2, pp.y * 7.0 - pp.x * 2.6, 2.1)) - 0.5);
  float ci2 = fbm(vec3(pp.x * 0.9 - pp.y * 0.5, pp.y * 5.5 + pp.x * 1.6, 3.9));
  float cirA = smoothstep(0.46, 0.80, ci) * smoothstep(0.14, 0.40, d.y) * 0.46;
  cirA = max(cirA, smoothstep(0.56, 0.78, ci2) * smoothstep(0.09, 0.26, d.y) * 0.30);
  vec3 cirC = mix(vec3(0.95, 0.72, 0.74), vec3(1.8, 1.15, 0.8), pow(toward, 3.0));
  vec4 outc = vec4(cirC * cirA, cirA);

  // ── cumulus: puff union eroded by fractal noise, lit by marching toward the light ──
  vec3 w = vec3(fbm(d * 8.0 + 3.1), fbm(d * 8.0 + 11.7), fbm(d * 8.0 + 23.3)) - 0.5;
  vec3 w2 = vec3(fbm(d * 31.0 + 5.1), fbm(d * 31.0 + 13.7), fbm(d * 31.0 + 29.3)) - 0.5;
  vec3 w3 = vec3(fbm3(d * 90.0 + 2.1), fbm3(d * 90.0 + 7.7), fbm3(d * 90.0 + 19.3)) - 0.5;
  vec3 dw = normalize(d + w * 0.05 + w2 * 0.026 + w3 * 0.009);
  float elw = asin(clamp(dw.y, -1.0, 1.0));
  vec4 P; float W; vec3 N;
  float H = puffH(dw, mix(el, elw, 0.2), P, W, N);
  if (W > 0.0) {
    float e0 = fbm(dw * 13.0 + 6.3);
    float e1 = fbm(dw * 34.0 + 1.7);
    float e2 = fbm(dw * 96.0 + 9.2);
    float e3 = fbm3(dw * 230.0 + 4.4);
    float edge = 1.0 - smoothstep(0.0, 0.9, H);
    float wisp = step(1.5, P.z);
    float dens = H * (1.3 - 0.5 * wisp) - e0 * 0.30 - e1 * (0.36 + 0.30 * edge) - e2 * (0.20 + 0.22 * edge) - e3 * 0.12;
    float alpha = smoothstep(0.0, 0.55, dens);
    alpha = pow(alpha, 1.5) * (1.0 - 0.3 * wisp);
    if (alpha > 0.0) {
      // low sun: light arrives from the sun's side of the frame and slightly from below
      vec3 perp = uSunDir - d * sd;
      vec3 Lc = perp + vec3(0.0, -0.26, 0.0);
      Lc = normalize(Lc - d * dot(Lc, d));
      float occ = densLite(normalize(d + Lc * 0.018)) + densLite(normalize(d + Lc * 0.045)) * 0.85 + densLite(normalize(d + Lc * 0.10)) * 0.7;
      float lit = exp(-occ * 0.95);
      float thick = smoothstep(0.0, 0.6, dens);
      float vert = clamp((elw - P.x) / max(P.w, 1e-3), 0.0, 1.0);
      // interior billows: emboss the erosion noise along the light direction (two scales)
      float emb0 = fbm3(normalize(dw + Lc * 0.03) * 13.0 + 6.3) - fbm3(dw * 13.0 + 6.3);
      float emb1 = fbm3(normalize(dw + Lc * 0.012) * 34.0 + 1.7) - fbm3(dw * 34.0 + 1.7);
      float emb2 = fbm3(normalize(dw + Lc * 0.005) * 96.0 + 9.2) - fbm3(dw * 96.0 + 9.2);
      lit = clamp(lit * 0.72 + 0.16 + (emb0 * 1.5 + emb1 * 0.9 + emb2 * 0.3) * thick, 0.0, 1.0);
      // away from the sun the clouds are simply front-lit
      float front = smoothstep(0.1, -0.8, sd);
      lit = mix(lit, 0.4 + 0.6 * lit, front);
      float haze = clamp(P.y * (1.15 - smoothstep(0.0, 0.42, el) * 0.6), 0.0, 0.93);
      vec3 cLit = mix(vec3(1.60, 0.86, 0.50), vec3(1.22, 0.78, 0.58), front);
      vec3 cShade = mix(vec3(0.60, 0.42, 0.47), vec3(0.58, 0.44, 0.50), front);
      vec3 col = mix(cShade, cLit, smoothstep(0.0, 1.0, lit));
      // sky light on the tops, deeper cores
      col += vec3(0.05, 0.07, 0.11) * vert * (1.0 - lit);
      col *= 1.0 - thick * 0.16 * (1.0 - lit);
      // silver lining only close to the sun, on thin edges
      col += vec3(2.6, 1.7, 0.9) * pow(toward, 140.0) * (1.0 - thick) * 1.5 * (1.0 - haze);
      col *= 0.9 + 0.2 * fract(P.z);
      // aerial perspective: far/low clouds melt into the haze
      col = mix(col, base * 1.05 + vec3(0.02, 0.012, 0.012), haze);
      alpha *= 1.0 - 0.35 * haze;
      alpha *= smoothstep(0.004, 0.035, el);
      outc = outc * (1.0 - alpha) + vec4(col * alpha, alpha);
    }
  }
  gl_FragColor = outc * fadeTop;
}
`,SG=(D)=>Math.min(1,Math.max(0,D));function wG(){let D=t7(TG),$=f5(),Y=Math.atan2($.x,$.z),X=new Float32Array(GD*2*4),N=0,K=Math.PI/180,M=(W,G,C,O,R,Q,Z)=>{if(N>=GD)return;let q=Math.cos(G),F=N*4;X[F]=Math.sin(W)*q,X[F+1]=Math.sin(G),X[F+2]=Math.cos(W)*q,X[F+3]=C;let B=(GD+N)*4;X[B]=O,X[B+1]=R,X[B+2]=Q,X[B+3]=Z,N++},J=(W,G,C,O,R,Q)=>{let Z=Math.atan2(Math.sin(W-Y),Math.cos(W-Y)),q=C/2+7*K;if(Math.abs(Z)<q&&G<24*K)Z=(Z<0?-1:1)*q,W=Y+Z;let F=D(),B=D()*0.6-0.3;for(let A=0;A<Q;A++){let H=(A+0.5)/Q*2-1+(D()-0.5)*(1.2/Q),P=Math.max(0,1-Math.pow(Math.abs(H-B),1.6)),w=O*(0.27+0.3*P)*(0.85+0.3*D()),j=G+w*0.5+P*O*0.38*D();M(W+H*C*0.5/Math.cos(j),j,w,G,R,F,O)}let V=Q>=7?3:1;for(let A=0;A<V;A++){let H=B+(D()-0.5)*0.45,P=O*(0.34+0.12*D()),w=G+O*(0.55+0.25*D());M(W+H*C*0.5/Math.cos(w),w,P,G,R,F,O)}},L=14;for(let W=0;W<L;W++){let G=(W+0.15+D()*0.7)/L*Math.PI*2;J(G,(7+D()*12)*K,(14+D()*12)*K,(6.5+D()*5)*K,0.1+D()*0.16,10+Math.floor(D()*4))}let E=9;for(let W=0;W<E;W++){let G=(W+D()*0.9)/E*Math.PI*2;J(G,(2.4+D()*3.6)*K,(15+D()*16)*K,(1+D()*1)*K,0.5+D()*0.2,12+Math.floor(D()*4))}for(let W=0;W<26;W++){let G=D()*Math.PI*2,C=(6+D()*D()*34)*K,O=(1.6+D()*2.2)*K,R=SG(0.42-C*0.8+D()*0.15),Q=2+D()*0.99,Z=2+Math.floor(D()*3);for(let q=0;q<Z;q++)M(G+q*O*1.3/Math.cos(C),C+(D()-0.5)*O*0.4,O*(1-q*0.15),C-O*0.8,R,Q,O*2)}let U=4;for(let W=0;W<U;W++){let G=(W+0.2+D()*0.6)/U*Math.PI*2+0.5;J(G,(25+D()*12)*K,(20+D()*14)*K,(8+D()*5)*K,0.03+D()*0.06,8+Math.floor(D()*2))}return{data:X,count:N}}function jG(){let D=f5(),$=new Y3(2048,512,{type:_3,format:J3,minFilter:r7,magFilter:r7,wrapS:s5,wrapT:w5,depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1}),Y={uSunDir:{value:new c(D.x,D.y,D.z)},uSunColor:{value:new E7(1,0.78,0.52).multiplyScalar(6)},uSkyZenith:{value:new E7(0.1,0.25,0.42)},uSkyMid:{value:new E7(0.46,0.4,0.42)},uSkyHorizon:{value:new E7(0.82,0.385,0.215)},uSkyHaze:{value:new E7(0.84,0.44,0.27)},uSkyGlow:{value:new E7(1,0.48,0.18)},uSkyCloudTex:{value:$.texture},uSkyCloudRot:{value:0}};return{glsl:IK,uniforms:Y,cloudTarget:$}}function kK(){let D=jG(),$=null,Y=null,X=null,N=null,K=null,M=new D2(-1,1,1,-1,0,1);async function J(){for(let E=0;E<oY;E++)L(E,E+1),Y?.renderer.gl.getContext().flush(),await new Promise((U)=>setTimeout(U,0))}function L(E=0,U=oY){if(!Y||!K)return;let W=Y.renderer.gl,G=D.cloudTarget,C=W.getRenderTarget(),O=W.autoClear;W.autoClear=!1;let R=Math.ceil(G.width/oY);G.scissorTest=!0;for(let Q=E;Q<U;Q++)G.scissor.set(Q*R,0,Math.min(R,G.width-Q*R),G.height),W.setRenderTarget(G),W.render(K,M);G.scissorTest=!1,G.scissor.set(0,0,G.width,G.height),W.setRenderTarget(C),W.autoClear=O}return{name:"sky",shader:D,async init(E){Y=E;let W=E.quality.tier==="low"?1536:E.quality.tier==="high"?4096:2560;if(D.cloudTarget.setSize(W,W/4),E.renderer.caps&&!E.renderer.caps.halfFloatRT)D.cloudTarget.texture.type=$3;let G=wG();X=new a3(G.data,GD,2,J3,Z5),X.minFilter=Q5,X.magFilter=Q5,X.generateMipmaps=!1,X.needsUpdate=!0,N=new D3({uniforms:{...D.uniforms,uPuffs:{value:X},uPuffCount:{value:G.count}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:zG,depthTest:!1,depthWrite:!1,blending:W5,toneMapped:!1}),N.uniforms.uSkyCloudTex={value:null},K=new q2;let C=new g7(new P2(2,2),N);C.frustumCulled=!1,K.add(C),await J();let O=new D3({side:w3,depthWrite:!1,depthTest:!1,uniforms:{...D.uniforms},vertexShader:`
          varying vec3 vDir;
          void main() {
            vDir = position;
            vec4 p = projectionMatrix * viewMatrix * vec4(position + cameraPosition, 1.0);
            gl_Position = p.xyww;
          }`,fragmentShader:`
          ${D.glsl}
          varying vec3 vDir;
          float skyH3(vec3 p) { p = fract(p * 0.1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
          float skyVn(vec3 p) {
            vec3 i = floor(p), f = fract(p);
            f = f * f * (3.0 - 2.0 * f);
            return mix(
              mix(mix(skyH3(i), skyH3(i + vec3(1, 0, 0)), f.x), mix(skyH3(i + vec3(0, 1, 0)), skyH3(i + vec3(1, 1, 0)), f.x), f.y),
              mix(mix(skyH3(i + vec3(0, 0, 1)), skyH3(i + vec3(1, 0, 1)), f.x), mix(skyH3(i + vec3(0, 1, 1)), skyH3(i + vec3(1, 1, 1)), f.x), f.y),
              f.z);
          }
          void main() {
            vec3 d = normalize(vDir);
            vec3 du = normalize(vec3(d.x, max(d.y, 0.0), d.z));
            vec3 c = skyBase(du);
            vec4 cl = skyClouds(du);
            // fractal erosion at screen resolution: wispy edges the panorama cannot hold
            if (cl.a > 0.004 && cl.a < 0.996) {
              float dn = skyVn(du * 95.0) * 0.6 + skyVn(du * 240.0 + 7.0) * 0.4;
              float a2 = mix(cl.a, smoothstep(0.0, 1.0, cl.a * 1.8 - dn * 0.8), 0.45);
              cl *= a2 / cl.a;
            }
            float s = dot(d, uSunDir);
            // soft HDR sun disc; bloom + flare in the post chain do the rest
            c += uSunColor * (smoothstep(0.99975, 0.99990, s) * 3.0 + smoothstep(0.9990, 0.99985, s) * 0.25);
            c = c * (1.0 - cl.a) + cl.rgb;
            c = mix(c, uSkyHaze * 0.9, smoothstep(0.0, -0.05, d.y));
            gl_FragColor = vec4(c, 1.0);
            #include <tonemapping_fragment>
            #include <colorspace_fragment>
          }`});$=new g7(new s0(1,32,16),O),$.frustumCulled=!1,$.renderOrder=-1000,E.scene.add($)},update(E,U){D.uniforms.uSkyCloudRot.value=U.time*kG*0.15915494},onContextRestored(){L()},dispose(){if($&&Y)Y.scene.remove($),$.geometry.dispose(),$.material.dispose();if(K)K.children[0]?.geometry.dispose();N?.dispose(),X?.dispose(),D.cloudTarget.dispose(),$=null,K=null,N=null,X=null}}}var X2=-46,WD=44,SK=84,T4=WD+SK;function z4(D,$,Y){let X=Math.imul(D,374761393)+Math.imul($,668265263)+Math.imul(Y,1442695041)|0;return X=Math.imul(X^X>>>13,1274126177),X^=X>>>16,(X>>>0)/4294967296}function rY(D,$,Y,X=0){let N=Math.floor(D),K=Math.floor($),M=D-N,J=$-K;M=M*M*(3-2*M),J=J*J*(3-2*J);let L=(C)=>X>0?(C%X+X)%X:C,E=z4(L(N),L(K),Y),U=z4(L(N+1),L(K),Y),W=z4(L(N),L(K+1),Y),G=z4(L(N+1),L(K+1),Y);return E+(U-E)*M+(W-E)*J+(E-U-W+G)*M*J}function N2(D,$,Y,X=4){let N=0.5,K=0,M=0;for(let J=0;J<X;J++)K+=N*rY(D,$,Y+J*17),M+=N,D=D*2.03+11.3,$=$*2.03+7.7,N*=0.5;return K/M}function vG(D,$){let X=new Float32Array(65536),N=new Float32Array(65536),K=t7(D^20905),M=new Float32Array(65536);for(let E=0;E<65536;E++)M[E]=K();for(let E=0;E<256;E++)for(let U=0;U<256;U++){let W=U/256,G=E/256,C=0,O=0,R=0.5;for(let q=0,F=4;q<5;q++,F*=2)C+=R*rY(W*F,G*F,D+q*31,F),R*=0.5;R=0.5;for(let q=0,F=3;q<4;q++,F*=2)O+=R*rY(W*F,G*F,D+200+q*13,F),R*=0.5;let Q=E*256+U,Z=(M[Q]*2+M[E*256+(U+1)%256]+M[(E+1)%256*256+U])/4;X[Q]=C*0.75+Z*0.2,N[Q]=O/0.9375}let J=new Uint8Array(262144);for(let E=0;E<256;E++)for(let U=0;U<256;U++){let W=E*256+U,G=X[E*256+(U+1)%256]-X[E*256+(U+256-1)%256],C=X[(E+1)%256*256+U]-X[(E+256-1)%256*256+U];J[W*4]=T6(128+G*420,0,255),J[W*4+1]=T6(128+C*420,0,255),J[W*4+2]=T6(N[W]*255,0,255),J[W*4+3]=M[W]*255}let L=new a3(J,256,256,J3,$3);return L.wrapS=L.wrapT=s5,L.minFilter=j3,L.magFilter=r7,L.generateMipmaps=!0,L.anisotropy=$,L.needsUpdate=!0,L}class tY{pos=[];col=[];sway=[];nrm=[];tri(D,$,Y,X,N=0,K=N,M=N,J=0,L,E,U){if(this.pos.push(D.x,D.y,D.z,$.x,$.y,$.z,Y.x,Y.y,Y.z),L&&E&&U)this.nrm.push(L.x,L.y,L.z,E.x,E.y,E.z,U.x,U.y,U.z);else{let W=$.x-D.x,G=$.y-D.y,C=$.z-D.z,O=Y.x-D.x,R=Y.y-D.y,Q=Y.z-D.z,Z=G*Q-C*R,q=C*O-W*Q,F=W*R-G*O,B=Math.hypot(Z,q,F)||1;Z/=B,q/=B,F/=B,this.nrm.push(Z,q,F,Z,q,F,Z,q,F)}for(let W=0;W<3;W++)this.col.push(X[0],X[1],X[2]);this.sway.push(N,J,K,J,M,J)}quad(D,$,Y,X,N,K=0,M=0){this.tri(D,$,Y,N,K,K,K,M),this.tri(D,Y,X,N,K,K,K,M)}box(D,$,Y,X,N,K,M,J,L=0,E=0,U=0){let W=new Z7().makeRotationY(M);if(L!==0)W.multiply(new Z7().makeRotationX(L));let G=(R,Q,Z)=>new c(R*X*0.5,Q*N*0.5,Z*K*0.5).applyMatrix4(W).add(new c(D,$,Y)),C=[G(-1,-1,-1),G(1,-1,-1),G(1,1,-1),G(-1,1,-1),G(-1,-1,1),G(1,-1,1),G(1,1,1),G(-1,1,1)],O=(R,Q,Z,q)=>this.quad(C[R],C[Q],C[Z],C[q],J,E,U);O(4,5,6,7),O(1,0,3,2),O(5,1,2,6),O(0,4,7,3),O(7,6,2,3),O(0,1,5,4)}build(){let D=new l7;return D.setAttribute("position",new S7(this.pos,3)),D.setAttribute("color",new S7(this.col,3)),D.setAttribute("aSway",new S7(this.sway,2)),D.setAttribute("normal",new S7(this.nrm,3)),D.computeBoundingSphere(),D}}var H3=(D,$)=>[D[0]*$,D[1]*$,D[2]*$],F0=(D,$,Y)=>[D[0]+($[0]-D[0])*Y,D[1]+($[1]-D[1])*Y,D[2]+($[2]-D[2])*Y];function fG(D,$,Y,X,N,K){let M=(7.5+$()*4.5)*K,J=$()*Math.PI*2,L=(0.5+$()*2)*K,E=$()*6.283,U=7,W=6,G=(q)=>new c(Y+Math.cos(J)*L*q*q,X-0.3+(M+0.3)*q,N+Math.sin(J)*L*q*q),C=(q)=>K*(0.24-0.11*q+0.1*Math.max(0,1-q*7)),O=[0.085,0.06,0.045];for(let q=0;q<7;q++){let F=q/7,B=(q+1)/7,V=G(F),A=G(B),H=C(F),P=C(B),w=H3(O,q%2?0.82:1);for(let j=0;j<6;j++){let I=j/6*Math.PI*2,T=(j+1)/6*Math.PI*2,_=(i,d,u)=>new c(i.x+Math.cos(u)*d,i.y,i.z+Math.sin(u)*d),k=F*F*0.25,z=B*B*0.25,f=_(V,H,I),p=_(V,H,T),a=_(A,P,T),g=_(A,P,I);D.tri(f,a,p,w,k,z,k,E),D.tri(f,g,a,w,k,z,z,E)}}let R=G(1),Q=12+Math.floor($()*4),Z=7;for(let q=0;q<Q;q++){let F=q/Q*Math.PI*2+$()*0.5,B=$(),V=-0.35+1.45*B*B+0.25*$(),H=(3+$()*1.3)*K/Z,P=0.13+$()*0.1,w=(0.85+$()*0.3)*K,j=F0([0.012,0.022,0.008],[0.03,0.046,0.012],$()),I=V<-0.1?F0(j,[0.1,0.07,0.03],0.6):j,T=new c(-Math.sin(F),0,Math.cos(F)),_=[R.clone()];for(let k=1;k<=Z;k++){let z=new c(Math.cos(V)*Math.cos(F),Math.sin(V),Math.cos(V)*Math.sin(F));_.push(_[k-1].clone().addScaledVector(z,H)),V-=P*(0.55+0.22*k)}for(let k=0;k<Z;k++){let z=_[k],f=_[k+1],p=z.clone().add(f).multiplyScalar(0.5),a=f.clone().sub(z).normalize(),g=w*Math.pow(Math.sin(Math.PI*(k+0.75)/(Z+0.7)),0.7),i=0.35+0.65*k/Z,d=0.35+0.65*(k+1)/Z;for(let u of[-1,1])for(let b=0;b<2;b++){let n=b===0?z:p,x=b===0?p:f,G6=n.clone().add(x).multiplyScalar(0.5).addScaledVector(T,u*g*0.8).addScaledVector(a,g*0.3);G6.y-=g*0.55,D.tri(n,x,G6,I,i,d,d+0.15,E)}}}}function TK(D,$,Y,X,N,K){let M=F0([0.03,0.05,0.02],[0.09,0.1,0.035],$()),J=0.55+$()*0.35,L=Math.floor($()*1000),E=(G)=>{let C=K*(0.75+0.5*N2(G.x*2+G.y*3+5,G.z*2-G.y+9,L,2));return new c(Y+G.x*C,X+Math.max(G.y,-0.2)*C*J,N+G.z*C)},U=[new c(1,0,0),new c(-1,0,0),new c(0,1,0),new c(0,-1,0),new c(0,0,1),new c(0,0,-1)],W=[[0,2,4],[4,2,1],[1,2,5],[5,2,0],[4,3,0],[1,3,4],[5,3,1],[0,3,5]];for(let G of W){let C=U[G[0]],O=U[G[1]],R=U[G[2]];if(C.y<0||O.y<0||R.y<0)continue;let Q=C.clone().add(O).normalize(),Z=O.clone().add(R).normalize(),q=R.clone().add(C).normalize();for(let[F,B,V]of[[C,Q,q],[Q,O,Z],[q,Z,R],[Q,Z,q]])D.tri(E(F),E(B),E(V),H3(M,0.8+0.4*$()),0.04,0.04,0.04,L,F,B,V)}}function zK(D,$,Y,X,N,K,M,J,L){let E=new Z7().makeRotationY(J),U=(Z,q,F)=>new c(Z,q,F).applyMatrix4(E).add(new c($,Y,X)),W=U(-N/2,0,K/2),G=U(N/2,0,K/2),C=U(N/2,0,-K/2),O=U(-N/2,0,-K/2),R=U(-N/2,M,0),Q=U(N/2,M,0);D.quad(W,G,Q,R,L),D.quad(C,O,R,Q,H3(L,0.85)),D.tri(G,C,Q,H3(L,0.7)),D.tri(O,W,R,H3(L,0.7))}function yG(D,$,Y,X,N,K){let M=7+$()*5,J=5.5+$()*2,L=3+$()*1.6,E=1+$()*1.2,U=[[0.34,0.3,0.25],[0.17,0.23,0.26],[0.36,0.23,0.15],[0.24,0.26,0.2],[0.38,0.34,0.29]],W=[[0.16,0.085,0.06],[0.09,0.09,0.1],[0.2,0.12,0.08]],G=U[Math.floor($()*U.length)],C=W[Math.floor($()*W.length)],O=new Z7().makeRotationY(K),R=(P,w)=>new c(P,0,w).applyMatrix4(O),Q=[0.16,0.115,0.085];for(let P of[-1,1])for(let w of[-1,1]){let j=R(P*(M/2-0.4),w*(J/2-0.4));D.box(Y+j.x,X+E/2-0.5,N+j.z,0.3,E+1,0.3,K,Q)}D.box(Y,X+E+L/2,N,M,L,J,K,G),zK(D,Y,X+E+L,N,M+0.9,J+0.9,1.5+$()*0.9,K,C);let Z=R(0,J/2+1.1);D.box(Y+Z.x,X+E-0.08,N+Z.z,M,0.16,2.2,K,Q);let q=R(0,J/2+2.15);D.box(Y+q.x,X+E+0.95,N+q.z,M,0.08,0.08,K,[0.4,0.38,0.34]);let F=R(M*0.5+1.6,-0.6);D.box(Y+F.x,X+E+L*0.4,N+F.z,3.2,L*0.8,J*0.7,K,H3(G,0.9)),zK(D,Y+F.x,X+E+L*0.8,N+F.z,3.9,J*0.7+0.7,1,K,C);let B=R(0,J/2+1);D.box(Y+B.x,X+E+L-0.25,N+B.z,M*0.9,0.1,2.3,K,H3(C,1.2),0.16);for(let P=0;P<=4;P++){let w=R((P/4-0.5)*(M-0.1),J/2+2.15);D.box(Y+w.x,X+E+0.48,N+w.z,0.08,0.95,0.08,K,[0.4,0.38,0.34])}let V=R(0,J/2+0.02);D.box(Y+V.x,X+E+L-0.14,N+V.z,M+0.1,0.28,0.1,K,H3(G,0.45)),D.box(Y,X+E+0.1,N,M+0.06,0.2,J+0.06,K,H3(G,0.5));let A=R(-M*0.28,-J*0.2);D.box(Y+A.x,X+E+L+1.3,N+A.z,0.7,1.6,0.7,K,H3(C,1.4));let H=3+Math.floor($()*2);for(let P=0;P<H;P++){let w=((P+0.5)/H-0.5)*(M-1.2),j=R(w,J/2+0.03),I=$()<0.4,T=P===1;D.box(Y+j.x,X+E+(T?1.05:1.55),N+j.z,T?1:1.3,T?2.1:1.1,0.06,K,I?[1.6,0.95,0.4]:[0.03,0.04,0.06]);let _=R(w,J/2+0.01);if(D.box(Y+_.x,X+E+(T?1.08:1.55),N+_.z,T?1.25:1.55,T?2.25:1.35,0.05,K,[0.42,0.4,0.36]),!T){let k=R(w,J/2+0.12);D.box(Y+k.x,X+E+0.92,N+k.z,1.6,0.07,0.22,K,[0.42,0.4,0.36])}}}function S4(D,$,Y,X,N){let K=new Z7().makeRotationY(N),M=(A,H)=>new c(A,0,H).applyMatrix4(K),J=[0.3,0.24,0.18],L=[0.2,0.36,0.42],E=[0.52,0.5,0.46],U=2.3;for(let A of[-1,1])for(let H of[-1,1]){let P=M(A*1.45,H*1.45);D.box($+P.x,Y+1.15-0.4,X+P.z,0.2,3.0999999999999996,0.2,N,J)}for(let A of[-1,1]){let H=M(0,A*1.45);D.box($+H.x,Y+1.15,X+H.z,3.4,0.1,0.1,N,J,0)}D.box($,Y+2.3,X,3.9,0.18,3.9,N,J);let W=M(0,-0.45);D.box($+W.x,Y+2.3+1.15,X+W.z,2.7,2.2,2.5,N,L);let G=M(0,0.82);D.box($+G.x,Y+2.3+1.5,X+G.z,2.2,0.7,0.06,N,[0.06,0.09,0.12]),D.box($+W.x,Y+2.3+2.4,X+W.z+0.2,3.7,0.14,3.9,N,E,0.07);let C=M(0,1.9);D.box($+C.x,Y+2.3+0.95,X+C.z,3.9,0.07,0.07,N,E);for(let A of[-1,1]){let H=M(A*1.9,1.9);D.box($+H.x,Y+2.3+0.5,X+H.z,0.08,0.95,0.08,N,E)}let O=5.4,R=Math.atan2(2.3,O*0.94),Q=M(-1.95-O*Math.cos(R)/2,1.2),Z=new Z7().makeRotationY(N).multiply(new Z7().makeRotationZ(R)),q=(A,H,P)=>new c(A,H,P).applyMatrix4(Z).add(new c($+Q.x,Y+1.15,X+Q.z)),F=(A,H,P,w,j)=>{let I=O/2,T=q(-I,H,P),_=q(I,H,P),k=q(I,H,w),z=q(-I,H,w),f=q(-I,A,P),p=q(I,A,P),a=q(I,A,w),g=q(-I,A,w);D.quad(T,z,k,_,j),D.quad(f,p,a,g,H3(j,0.7)),D.quad(f,T,_,p,H3(j,0.8)),D.quad(z,g,a,k,H3(j,0.8))};F(-0.08,0.02,-0.6,0.6,J),F(0.85,0.92,-0.62,-0.56,E),F(0.85,0.92,0.56,0.62,E);let B=M(1.2,-1.4);D.box($+B.x,Y+2.3+3.6,X+B.z,0.06,2.6,0.06,N,E);let V=M(1.65,-1.4);D.box($+V.x,Y+2.3+4.55,X+V.z,0.85,0.5,0.03,N,[0.95,0.2,0.08],0,0.45,1.3)}function aY(D,$,Y,X,N,K,M,J,L,E){let G=N-Y,C=K-X,O=Math.hypot(G,C),R=G/O,Q=C/O,Z=[];for(let V=0;V<=44;V++)for(let A=0;A<=10;A++){let H=V/44,P=A/10*2-1,w=(N2(H*4,$*3.1,$)-0.5)*M*0.6,j=Y+G*H-Q*(P*M*0.5+w),I=X+C*H+R*(P*M*0.5+w),T=s6(0,L,H)*Math.pow(s6(1,1-E,H),0.7),_=Math.pow(Math.max(0,1-P*P),1.3),k=N2(H*6+3,P*1.6+5,$+7,4),z=N2(H*1.7+9,0.5,$+3,2);Z.push(new c(j,J*T*_*(0.25+0.7*k+0.6*z)-1.5,I))}let q=(V,A)=>Z[T6(V,0,44)*11+T6(A,0,10)],F=[];for(let V=0;V<=44;V++)for(let A=0;A<=10;A++){let H=q(V+1,A).clone().sub(q(V-1,A)),w=q(V,A+1).clone().sub(q(V,A-1)).cross(H).normalize();if(w.y<0)w.negate();F.push(w)}let B=(V,A)=>F[V*11+A];for(let V=0;V<44;V++)for(let A=0;A<10;A++){let H=q(V,A),P=q(V+1,A),w=q(V+1,A+1),j=q(V,A+1),I=N2(V*0.35,A*0.5,$+99,3),T=F0([0.055,0.075,0.04],[0.12,0.11,0.06],I);D.tri(H,w,P,T,0,0,0,0,B(V,A),B(V+1,A+1),B(V+1,A)),D.tri(H,j,w,T,0,0,0,0,B(V,A),B(V,A+1),B(V+1,A+1))}}function wK(){let D=null,$=[],Y=[],X={value:0},N=null,K=null,M=0,J={height:0,normal:{x:0,y:1,z:0},velocity:{x:0,y:0,z:0},foam:0,breaking:0,depth:0,wetness:0,seabed:0},L=[],E=[];function U(j,I,T,_,k,z=0,f=1){let p=f5(),a=Math.hypot(p.x,p.z),g=-p.x/a,i=-p.z/a,d=-i*T,u=g*T,b=(n,x)=>{let G6=j+g*_*n+d*x,A6=I+i*_*n+u*x;return[G6,R(G6,A6)+0.03+0.05*Math.min(_/30,1),A6,k+(z-k)*n]};for(let n=0;n<f;n++){let x=n/f,G6=(n+1)/f,A6=[b(x,-1),b(x,1),b(G6,1),b(G6,-1)];for(let O6 of[0,1,2,0,2,3]){let b6=A6[O6];L.push(b6[0],b6[1],b6[2]),E.push(0.05,0.03,0.06,b6[3])}}}let W=new Z7,G=new c,C=new c,O=new c;function R(j,I){let T=D.water.seabedAt(j,I);if(I>=X2)return T;let _=s6(X2,X2-34,I),k=N2(j*0.021+40,I*0.034+9,11),z=N2(j*0.0062+3,I*0.0105+17,23,3),f=s6(-105,-320,I);return T+_*(0.6+7.5*k*z)+f*(5+30*z)}function Q(j,I){if(I>=X2)return 0;let T=s6(X2-4,X2-30,I),_=N2(j*0.021+40,I*0.034+9,11),k=s6(-95,-170,I);return T6(T*s6(0.38,0.62,_)+k,0,1)}function Z(j){let I=[],T=[];for(let u=-1500;u<-700;u+=100)I.push(u);for(let u=-700;u<-60;u+=20)I.push(u);for(let u=-60;u<60;u+=2)I.push(u);for(let u=60;u<700;u+=20)I.push(u);for(let u=700;u<=1500;u+=100)I.push(u);for(let u=-340;u<-50;u+=10)T.push(u);for(let u=-50;u<-14;u+=3)T.push(u);for(let u=-14;u<30;u+=1)T.push(u);for(let u=30;u<=130;u+=5)T.push(u);let _=I.length,k=T.length,z=new Float32Array(_*k*3),f=new Float32Array(_*k);for(let u=0;u<k;u++)for(let b=0;b<_;b++){let n=(u*_+b)*3;z[n]=I[b],z[n+1]=R(I[b],T[u]),z[n+2]=T[u],f[u*_+b]=Q(I[b],T[u])}let p=[];for(let u=0;u<k-1;u++)for(let b=0;b<_-1;b++){let n=u*_+b,x=n+1,G6=n+_,A6=G6+1;p.push(n,G6,x,x,G6,A6)}let a=new l7;a.setAttribute("position",new S7(z,3)),a.setAttribute("aVeg",new S7(f,1)),a.setIndex(p),a.computeVertexNormals();let g=vG(j.seed*0+1337,Math.min(j.quality.tier==="low"?2:8,j.renderer.gl.capabilities.getMaxAnisotropy()));Y.push(g);let i=new $5({color:new E7(1,1,1),roughness:0.95,metalness:0,fog:!1});i.onBeforeCompile=(u)=>{Object.assign(u.uniforms,j.water.shader.uniforms,j.sky.uniforms,{uSandTex:{value:g}}),u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
attribute float aVeg;
varying vec3 vSandWorld;
varying vec3 vSandNrm;
varying float vVeg;`).replace("#include <project_vertex>",`#include <project_vertex>
vSandWorld = (modelMatrix * vec4(transformed, 1.0)).xyz;
vSandNrm = normalize(mat3(modelMatrix) * normal);
vVeg = aVeg;`),u.fragmentShader=u.fragmentShader.replace("#include <common>",`#include <common>
          ${j.water.shader.glsl}
          ${j.sky.glsl}
          uniform sampler2D uSandTex;
          varying vec3 vSandWorld;
          varying vec3 vSandNrm;
          varying float vVeg;`).replace("#include <color_fragment>",`#include <color_fragment>
          vec3 sP = vSandWorld;
          vec2 sxz = sP.xz;
          vec3 sV = cameraPosition - sP;
          float sDist = length(sV);
          sV /= sDist;
          // three rotated, non-commensurate layers so the tile never reads as a pattern
          vec2 sU1 = vec2(0.8 * sxz.x - 0.6 * sxz.y, 0.6 * sxz.x + 0.8 * sxz.y) * 0.83;
          vec2 sU2 = vec2(0.447 * sxz.x + 0.894 * sxz.y, -0.894 * sxz.x + 0.447 * sxz.y) * 0.0937 + 0.37;
          vec2 sU3 = vec2(0.94 * sxz.x - 0.342 * sxz.y, 0.342 * sxz.x + 0.94 * sxz.y) * 0.0131 + 0.11;
          vec4 sN1 = texture2D(uSandTex, sU1);
          vec4 sN2 = texture2D(uSandTex, sU2);
          vec4 sN3 = texture2D(uSandTex, sU3);
          float sFar1 = 1.0 - smoothstep(18.0, 70.0, sDist);
          float sFar2 = 1.0 - smoothstep(50.0, 190.0, sDist);
          sN1 = mix(vec4(0.5), sN1, sFar1);
          sN2 = mix(vec4(0.5, 0.5, sN3.b, 0.5), sN2, sFar2);
          // (Perf) wetness is exactly 0 above every wave's highest possible run-up (zA ≥ apexZ − 1.8,
          // reach needs z > zA − 0.3) and above the static strip (z < −5): skip the 8-wave loop there
          float sWetZ = -5.0;
          for (int i = 0; i < WATER_MAX_WAVES; i++) if (uWaveC[i].z >= 0.5) sWetZ = min(sWetZ, uWaveA[i].w - 2.2);
          float sWetW = sxz.y > sWetZ ? waterWetness(sxz, uWaterTime) : 0.0;
          float sElev = sP.y + (sN2.b - 0.5) * 0.14 + (sN3.b - 0.5) * 0.30;
          // glossy where the swash has just been (plus a static strip at the waterline)
          float sWet = max(smoothstep(0.08, 0.8, sWetW), smoothstep(0.16, 0.0, sElev));
          // matte-dark damp zone above it
          float sDamp = max(smoothstep(0.95, 0.38, sElev), sWet);
          vec3 sDry = mix(vec3(0.475, 0.305, 0.205), vec3(0.585, 0.39, 0.268), sN2.b);
          sDry *= 0.86 + 0.28 * sN1.b;
          sDry *= mix(vec3(0.94, 0.95, 0.98), vec3(1.05, 1.0, 0.93), sN3.b);
          vec3 sAlb = mix(sDry, sDry * vec3(0.60, 0.55, 0.52), sDamp);
          sAlb = mix(sAlb, sDry * vec3(0.40, 0.35, 0.33), sWet);
          // dune grass / scrub behind the beach
          float sGrass = vVeg * smoothstep(0.30, 0.55, sN2.b * 0.6 + vVeg * 0.55 + sN1.b * 0.15);
          vec3 sGrassCol = mix(vec3(0.075, 0.095, 0.035), vec3(0.20, 0.18, 0.07), sN2.b) * (0.6 + 0.8 * sN3.b);
          sAlb = mix(sAlb, sGrassCol, sGrass);
          diffuseColor.rgb = sAlb;
          // relief: fine grain + soft lumps, flattened where wet
          vec2 sG1 = (sN1.rg - 0.5) * (1.5 - 1.1 * sWet) * (1.0 + 2.0 * sGrass);
          vec2 sG2 = (sN2.rg - 0.5) * 0.8;
          vec2 sG = vec2(0.8 * sG1.x + 0.6 * sG1.y, -0.6 * sG1.x + 0.8 * sG1.y) + vec2(0.447 * sG2.x - 0.894 * sG2.y, 0.894 * sG2.x + 0.447 * sG2.y);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
          normal = normalize(normal + mat3(viewMatrix) * vec3(-sG.x, 0.0, -sG.y));
          // sand grains scatter grazing light far better than a Lambert plane: lean the
          // shading normal toward the low sun so the beach glows instead of going grey
          normal = normalize(normal + mat3(viewMatrix) * uSunDir * mix(0.34, 0.16, sDamp));`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = mix(0.96, 0.7, sWet);`).replace("#include <opaque_fragment>",`{
            vec3 nG = normalize(vSandNrm);
            vec3 nR = normalize(nG + vec3(-sG.x, 0.0, -sG.y) * 0.07);
            float ndv = max(dot(nR, sV), 0.0);
            float fr = 0.035 + 0.965 * pow(1.0 - ndv, 4.0);
            vec3 R = reflect(-sV, nR);
            R.y = abs(R.y);
            // (Perf) the mirror is only paid for where it shows (both terms are × 0 elsewhere)
            if (sWet > 0.0) {
              vec3 refl = skyColor(R);
              // the sun itself, smeared vertically by the fine relief → glitter path on wet sand
              vec3 dS = R - uSunDir;
              dS.y *= 0.33;
              refl += uSunColor * (exp(-dot(dS, dS) * 120.0) * 0.16 + exp(-dot(dS, dS) * 1400.0) * 1.0);
              outgoingLight = mix(outgoingLight, refl * 0.92, clamp(fr * 1.1, 0.0, 1.0) * sWet);
            }
            // damp sand: only a faint broad sheen
            if (sDamp * (1.0 - sWet) > 0.0) outgoingLight += skyBase(R) * fr * 0.10 * sDamp * (1.0 - sWet);
            // sun sparkle on dry grains
            float sSp = texture2D(uSandTex, sxz * 1.7 + 0.5).a;
            float sTw = fract(sSp * 41.0 + dot(sV, vec3(9.0, 5.0, 7.0)));
            outgoingLight += uSunColor * smoothstep(0.965, 0.995, sSp) * smoothstep(0.55, 0.9, sTw) * (1.0 - sDamp) * (1.0 - sGrass) * 0.22;
            outgoingLight = skyFog(outgoingLight, sP, cameraPosition);
            // the backshore sits in warm evening haze
            outgoingLight = mix(outgoingLight, uSkyHaze * 0.92, smoothstep(40.0, 420.0, sDist) * smoothstep(-18.0, -50.0, sP.z) * 0.42);
          }
          #include <opaque_fragment>`)},i.customProgramCacheKey=()=>"skim-sand-v1";let d=new g7(a,i);return d.receiveShadow=!0,d.frustumCulled=!1,d}function q(j){let I=new $5({vertexColors:!0,roughness:0.92,metalness:0,side:W3,fog:!1});return I.onBeforeCompile=(T)=>{Object.assign(T.uniforms,j.sky.uniforms,{uSceneTime:X}),T.vertexShader=T.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 aSway;
uniform float uSceneTime;
varying vec3 vScWorld;`).replace("#include <begin_vertex>",`#include <begin_vertex>
          {
            float ph = aSway.y + uSceneTime * 1.15;
            transformed.x += sin(ph + position.y * 0.35) * 0.24 * aSway.x;
            transformed.z += cos(ph * 0.83 + position.x * 0.3) * 0.17 * aSway.x;
            transformed.y += sin(ph * 1.7 + position.x * 0.9) * 0.08 * aSway.x;
          }`).replace("#include <project_vertex>",`#include <project_vertex>
vScWorld = (modelMatrix * vec4(transformed, 1.0)).xyz;`),T.fragmentShader=T.fragmentShader.replace("#include <common>",`#include <common>
${j.sky.glsl}
varying vec3 vScWorld;`).replace("#include <opaque_fragment>",`outgoingLight = skyFog(outgoingLight, vScWorld, cameraPosition);
outgoingLight = mix(outgoingLight, uSkyHaze * 0.92, smoothstep(40.0, 420.0, distance(vScWorld, cameraPosition)) * 0.42);
#include <opaque_fragment>`)},I.customProgramCacheKey=()=>"skim-scenery-v1",I}function F(j){let I=new tY,T=t7(90210);for(let[a,g]of[[-58,-25],[46,-27],[-260,-27],[250,-27]])U(a+1,g+1,2.2,2.5,0.55,0.55,1),U(a,g,1.9,20,0.5,0,4);S4(I,-58,R(-58,-25),-25,0.25),S4(I,46,R(46,-27),-27,-0.2),S4(I,-260,R(-260,-27),-27,0.1),S4(I,250,R(250,-27),-27,0);let _=(a,g,i)=>{fG(I,T,a,R(a,g),g,i),U(a,g,0.3*i,26*i,0.5,0.35,5);let d=f5(),u=Math.hypot(d.x,d.z);U(a-d.x/u*24*i,g-d.z/u*24*i,2.6*i,14*i,0.4,0,3)},k=[[-84,9,1.15],[72,8,1.15],[-170,6,1],[150,6,1],[-20,3,1.05],[-330,5,0.95],[300,5,0.95]];for(let[a,g,i]of k)for(let d=0;d<g;d++)_(a+(T()-0.5)*60,-40-T()*26,i*(0.8+T()*0.45));for(let a=0;a<12;a++)_((T()-0.5)*1100,-52-T()*50,0.8+T()*0.4);let z=[-128,-96,-30,18,96,132,196,-215,-290,330];for(let a of z){let g=-66-T()*16,i=a+(T()-0.5)*10;yG(I,T,i,R(i,g)+0.2,g,(T()-0.5)*0.5),U(i+2,g+2,6.5,4,0.6,0.6,1),U(i,g,5.5,22,0.55,0,4)}for(let a=0;a<150;a++){let g=(T()-0.5)*760,i=X2-8-T()*85;if(Q(g,i)<0.3)continue;let d=1.2+T()*T()*4.5;if(TK(I,T,g,R(g,i)-0.1,i,d),T()<0.5)TK(I,T,g+d*(0.6+T()),R(g+d,i+1)-0.1,i+1,d*(0.5+T()*0.4))}for(let a=0;a<520;a++){let g=(T()-0.5)*520,i=X2-1-T()*T()*40;if(Q(g,i)<0.15&&T()<0.75)continue;let d=R(g,i),u=4+Math.floor(T()*3),b=0.45+T()*0.6,n=F0([0.07,0.085,0.03],[0.2,0.17,0.07],T()),x=T()*6.283;for(let G6=0;G6<u;G6++){let A6=T()*6.283,O6=0.25+T()*0.45,b6=g+(T()-0.5)*0.4,_6=i+(T()-0.5)*0.4,c6=0.07;I.tri(new c(b6-Math.sin(A6)*0.07,d-0.05,_6+Math.cos(A6)*0.07),new c(b6+Math.sin(A6)*0.07,d-0.05,_6-Math.cos(A6)*0.07),new c(b6+Math.cos(A6)*O6,d+b,_6+Math.sin(A6)*O6),n,0,0,0.35,x)}}aY(I,5,-1050,-700,-760,420,330,64,0.3,0.35),aY(I,9,1150,-700,1000,330,340,56,0.3,0.35),aY(I,14,-1700,-640,1700,-690,520,62,0.04,0.04);let f=I.build(),p=new g7(f,q(j));return p.frustumCulled=!1,p}function B(j){let I=new tY,T=t7(4242+j.seed*0),_=f5(),k=Math.hypot(_.x,_.z),z=-_.x/k,f=-_.z/k,p=Math.min(1/Math.tan(Math.asin(_.y)),7),a=(O6,b6,_6,c6)=>{let y6=c6*p,m6=-f*_6,g6=z*_6,l=R(O6,b6)+0.006,$6=R(O6+z*y6,b6+f*y6)+0.006,E6=[[O6-m6,l,b6-g6,0.5],[O6+m6,l,b6+g6,0.5],[O6+m6*0.6+z*y6,$6,b6+g6*0.6+f*y6,0],[O6-m6*0.6+z*y6,$6,b6-g6*0.6+f*y6,0]];for(let r of[0,1,2,0,2,3]){let q6=E6[r];L.push(q6[0],q6[1],q6[2]),E.push(0.05,0.035,0.05,q6[3])}},g=()=>{let O6=T(),b6=(T()-0.5)*(T()<0.6?36:110),_6;if(O6<0.34)_6=-9.5+(T()+T()-1)*2.2+Math.sin(b6*0.21)*1.1;else if(O6<0.6)_6=-21+(T()+T()-1)*3+Math.sin(b6*0.13+2)*1.6;else _6=-42+T()*46;return[b6,_6]},i=[[0.2,0.17,0.15],[0.36,0.3,0.25],[0.5,0.45,0.4],[0.12,0.11,0.11],[0.62,0.56,0.5]];for(let O6=0;O6<520;O6++){let[b6,_6]=g(),c6=R(b6,_6),y6=0.012+T()*T()*0.05,m6=y6*(0.45+T()*0.4),g6=H3(i[Math.floor(T()*i.length)],0.8+T()*0.4),l=T()*6.283,$6=()=>0.75+T()*0.5,E6=[];for(let R6=0;R6<4;R6++){let s=l+R6/4*Math.PI*2;E6.push(new c(b6+Math.cos(s)*y6*$6(),c6+m6*0.25,_6+Math.sin(s)*y6*$6()))}let r=new c(b6,c6+m6,_6),q6=new c(b6,c6-m6*0.3,_6);for(let R6=0;R6<4;R6++)I.tri(E6[R6],r,E6[(R6+1)%4],g6),I.tri(E6[(R6+1)%4],q6,E6[R6],H3(g6,0.7));a(b6,_6,y6*0.9,m6)}let d=[[0.85,0.78,0.7],[0.8,0.62,0.55],[0.9,0.86,0.8],[0.7,0.55,0.42]];for(let O6=0;O6<170;O6++){let[b6,_6]=g(),c6=R(b6,_6),y6=0.018+T()*0.03,m6=d[Math.floor(T()*d.length)],g6=T()*6.283,l=new c(b6-Math.cos(g6)*y6*0.7,c6+0.002,_6-Math.sin(g6)*y6*0.7),$6=new c(b6,c6+y6*0.45,_6),E6=[];for(let r=0;r<=4;r++){let q6=g6+(r/4*2-1)*1.25;E6.push(new c(b6+Math.cos(q6)*y6,c6+0.002,_6+Math.sin(q6)*y6))}for(let r=0;r<4;r++){let q6=H3(m6,r%2?0.82:1.05);I.tri(E6[r],$6,E6[r+1],q6)}I.tri(l,$6,E6[0],H3(m6,0.8)),I.tri(E6[4],$6,l,H3(m6,0.8)),a(b6,_6,y6*0.9,y6*0.45)}for(let O6=0;O6<46;O6++){let[b6,_6]=g(),c6=4+Math.floor(T()*5),y6=F0([0.07,0.06,0.03],[0.16,0.12,0.04],T());for(let m6=0;m6<c6;m6++){let g6=T()*6.283,l=b6+(T()-0.5)*0.12,$6=_6+(T()-0.5)*0.12,E6=0.008+T()*0.014,r=4,q6=0.05+T()*0.08;for(let R6=0;R6<r;R6++){let s=l+Math.cos(g6)*q6,K6=$6+Math.sin(g6)*q6,y=-Math.sin(g6)*E6,Z6=Math.cos(g6)*E6,F6=R(l,$6)+0.004+Math.sin(R6/r*Math.PI)*0.012,h6=R(s,K6)+0.004+Math.sin((R6+1)/r*Math.PI)*0.012;I.quad(new c(l-y,F6,$6-Z6),new c(l+y,F6,$6+Z6),new c(s+y,h6,K6+Z6),new c(s-y,h6,K6-Z6),H3(y6,0.8+T()*0.4)),l=s,$6=K6,g6+=(T()-0.5)*1.5}}a(b6,_6,0.1,0.018)}let u=I.build();u.deleteAttribute("aSway");let b=new $5({vertexColors:!0,roughness:0.8,metalness:0,side:W3}),n=new g7(u,b);n.receiveShadow=!0,n.frustumCulled=!1;let x=new l7;x.setAttribute("position",new S7(L,3)),x.setAttribute("color",new S7(E,4));let G6=new d0({vertexColors:!0,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),A6=new g7(x,G6);return A6.frustumCulled=!1,A6.renderOrder=1,[n,A6]}function V(j){let I=new l7,T=0.19,_=0.29;I.setAttribute("position",new S7([-0.19,0,-0.29,0.19,0,-0.29,0.19,0,0.29,-0.19,0,0.29],3)),I.setIndex([0,2,1,0,3,2]),K=new X0(new Float32Array(T4*4),4),K.setUsage(O2),I.setAttribute("aFoot",K);let k=new D3({uniforms:{...j.sky.uniforms,uFootTime:X,uFootLit:{value:1}},transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,blending:z5,blendSrc:D5,blendDst:S5,vertexShader:`
        attribute vec4 aFoot; // birth time, side (±1), strength, wet (0/1)
        uniform float uFootTime;
        varying vec2 vQ;
        varying vec2 vAxX;
        varying vec2 vAxZ;
        varying vec3 vFoot;
        void main() {
          vQ = position.xz / 1.12;
          vAxX = normalize((instanceMatrix * vec4(1.0, 0.0, 0.0, 0.0)).xz);
          vAxZ = normalize((instanceMatrix * vec4(0.0, 0.0, 1.0, 0.0)).xz);
          float age = max(uFootTime - aFoot.x, 0.0);
          // prints in the swash zone get washed smooth; dry ones stay
          float fade = aFoot.z * mix(1.0, 1.0 - smoothstep(1.5, 7.0, age), aFoot.w);
          vFoot = vec3(aFoot.y, fade, aFoot.w);
          gl_Position = projectionMatrix * viewMatrix * modelMatrix * instanceMatrix * vec4(position, 1.0);
        }`,fragmentShader:`
        ${j.sky.glsl}
        varying vec2 vQ;
        varying vec2 vAxX;
        varying vec2 vAxZ;
        varying vec3 vFoot;
        uniform float uFootLit;
        // depression depth 0..1 of a bare foot: heel, arch, ball + toes
        float footH(vec2 p) {
          p.x *= vFoot.x;
          float heel = length((p - vec2(0.0, -0.088)) / vec2(0.040, 0.050));
          float arch = length((p - vec2(-0.010, -0.018)) / vec2(0.030, 0.075));
          float ball = length((p - vec2(0.006, 0.052)) / vec2(0.050, 0.068));
          float toes = length((p - vec2(0.012, 0.128)) / vec2(0.046, 0.022));
          float d = min(min(heel, arch), min(ball, toes));
          return smoothstep(1.3, 0.35, d);
        }
        void main() {
          if (vFoot.y <= 0.002) discard;
          const float e = 0.011;
          float h = footH(vQ);
          vec2 gl2 = vec2(footH(vQ + vec2(e, 0.0)) - footH(vQ - vec2(e, 0.0)), footH(vQ + vec2(0.0, e)) - footH(vQ - vec2(0.0, e)));
          vec2 gw = gl2.x * vAxX + gl2.y * vAxZ; // world-xz gradient of depth
          // surface = -depth  →  normal leans along +gradient of depth
          vec3 n = normalize(vec3(gw.x * 1.5, 1.0, gw.y * 1.5));
          float d = dot(n, uSunDir) - uSunDir.y;
          // low sun: the sun-side wall goes dark and throws shadow across the floor, the far wall catches light
          float dark = clamp(-d * 2.4, 0.0, 0.75) + h * mix(0.46, 0.16, vFoot.z);
          float bright = clamp(d * 0.45, 0.0, 0.2);
          dark = clamp(dark, 0.0, 0.8) * vFoot.y;
          vec3 lit = vec3(0.95, 0.62, 0.34) * bright * vFoot.y * (1.0 - 0.6 * vFoot.z) * uFootLit;
          gl_FragColor = vec4(lit + vec3(0.030, 0.018, 0.016) * dark, dark);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`}),z=new eD(I,k,T4);z.instanceMatrix.setUsage(O2),z.frustumCulled=!1,z.renderOrder=2,W.makeScale(0,0,0);for(let f=0;f<T4;f++)z.setMatrixAt(f,W);return z}function A(j,I,T,_,k,z,f,p,a){if(!N||!K||!D)return;let g=0.2,i=D.water.seabedAt(I,T),d=-(D.water.seabedAt(I+g,T)-D.water.seabedAt(I-g,T))/(2*g),u=-(D.water.seabedAt(I,T+g)-D.water.seabedAt(I,T-g))/(2*g);C.set(d,1,u).normalize(),O.set(_,0,k),G.crossVectors(C,O).normalize(),O.crossVectors(G,C).normalize(),W.makeBasis(G,C,O),W.setPosition(I+C.x*0.012,i+0.012,T+C.z*0.012),N.setMatrixAt(j,W),K.setXYZW(j,p,z?1:-1,f,a),N.instanceMatrix.needsUpdate=!0,K.needsUpdate=!0}function H(){if(!N||!K)return;W.makeScale(0,0,0);for(let j=WD;j<T4;j++)N.setMatrixAt(j,W),K.setXYZW(j,0,1,0,0);N.instanceMatrix.needsUpdate=!0,K.needsUpdate=!0,M=0}function P(j,I,T,_,k,z,f=1){if(!D)return;let p=D.water.sample(j,I,z,J);if(p.depth>0.03)return;let a=k?1:-1,g=_*0.1*a,i=-T*0.1*a;A(WD+M%SK,j+g,I+i,T,_,k,f,z,p.wetness>0.35?1:0),M++}function w(){let j=t7(777),I=0,T=[-10.6,-12.8,-15.5,-19],_=Math.floor(WD/T.length);for(let k of T){let z=-6+j()*5,f=k+(j()-0.5),p=Math.PI/2+(j()-0.5)*0.5;if(j()<0.5)z=-z+3,p+=Math.PI;for(let a=0;a<_&&I<WD;a++){let g=Math.sin(p),i=Math.cos(p),d=a%2===0,u=d?1:-1;A(I++,z+i*0.09*u,f-g*0.09*u,g,i,d,0.5+j()*0.25,-1000,0),z+=g*0.7,f+=i*0.7,p+=(j()-0.5)*0.25+(k-f)*0.05*Math.sign(g)}}}return{name:"beach",init(j){D=j;let I=Z(j),T=F(j),_=B(j);N=V(j),w(),$.push(I,T,..._,N);for(let k of $)j.scene.add(k)},update(j,I){if(X.value=I.time,!D)return;let T=j.rider,_=T.vel.x,k=T.vel.z,z=Math.hypot(_,k);if(z>0.3)_/=z,k/=z;else _=0,k=1;for(let f of I.events)if(f.type==="reset"){H();let p=j.run.phase;if(p==="runup"||p==="throw"||p==="mount"||p==="menu"){let a=p==="menu"?0:16;for(let g=a;g>=1;g--){let i=g*0.98-0.25;P(T.pos.x-_*i,T.pos.z-k*i,_,k,g%2===0,I.time-g*0.16)}}}else if(f.type==="footstep")P(f.pos.x,f.pos.z,_,k,f.foot==="left",f.t)},dispose(){if(D)for(let j of $)D.scene.remove(j);for(let j of $)j.geometry.dispose(),j.material.dispose();for(let j of Y)j.dispose();$.length=0,Y.length=0,N=null,K=null,D=null}}}var w4=null;function eY(D){if(w4&&w4.seed===D)return w4.tex;let $=t7(D*2654435+977),Y=256,X=new Float32Array(Y*Y);for(let V=0;V<X.length;V++)X[V]=$();let N=(V,A,H,P)=>{let w=Math.floor(V),j=Math.floor(A),I=V-w,T=A-j,_=I*I*(3-2*I),k=T*T*(3-2*T),z=(w%H+H)%H,f=(z+1)%H,p=(j%H+H)%H,a=(p+1)%H,g=(n,x)=>X[(x*37+P*101)%Y*Y+(n*53+P*17)%Y],i=g(z,p),d=g(f,p),u=g(z,a),b=g(f,a);return i+(d-i)*_+(u-i)*k+(i-d-u+b)*_*k},K=(V,A,H,P,w)=>{let j=0,I=0.5,T=0;for(let _=0;_<P;_++)j+=I*N(V*H,A*H,H,w+_),T+=I,I*=0.5,H*=2;return j/T},M=new Float32Array(8192);for(let V=0;V<M.length;V++)M[V]=$();let J=(V,A,H,P,w)=>{let j=V*H,I=A*H,T=Math.floor(j),_=Math.floor(I),k=9,z=9;for(let f=-1;f<=1;f++)for(let p=-1;p<=1;p++){let a=((T+p)%H+H)%H,i=((((_+f)%H+H)%H+P*7)%64*64+(a+P*13)%64)*2,d=T+p+M[i]-j,u=_+f+M[i+1]-I,b=Math.sqrt(d*d+u*u);if(b<k)z=k,k=b;else if(b<z)z=b}w[0]=k,w[1]=z},L=(V,A,H)=>{let P=T6((H-V)/(A-V),0,1);return P*P*(3-2*P)},E=256,U=new Float32Array(E*E);for(let V=0;V<E;V++)for(let A=0;A<E;A++)U[V*E+A]=K(A/E,V/E,6,5,0);let W=new Uint8Array(E*E*4),G=new Float32Array(E*E),C=new Float32Array(E*E),O=0;for(let V=0;V<E;V++)for(let A=0;A<E;A++){let H=(A+E-1)%E,P=(A+1)%E,w=(V+E-1)%E,j=(V+1)%E,I=U[V*E+P]-U[V*E+H],T=U[j*E+A]-U[w*E+A];G[V*E+A]=I,C[V*E+A]=T,O+=I*I+T*T}let R=Math.sqrt(O/(2*E*E))||1;for(let V=0;V<E;V++)for(let A=0;A<E;A++){let H=(V*E+A)*4;W[H]=T6(Math.round(G[V*E+A]/(3*R)*127.5+127.5),0,255),W[H+1]=T6(Math.round(C[V*E+A]/(3*R)*127.5+127.5),0,255),W[H+2]=Math.round(T6((U[V*E+A]-0.2)/0.6,0,1)*255),W[H+3]=Math.round(T6((K(A/E,V/E,3,4,9)-0.2)/0.6,0,1)*255)}let Q=512,Z=new Uint8Array(Q*Q*4),q=[0,0];for(let V=0;V<Q;V++)for(let A=0;A<Q;A++){let H=A/Q,P=V/Q,w=H+0.035*(K(H,P,4,3,20)-0.5),j=P+0.035*(K(H,P,4,3,31)-0.5),I=K(H,P,4,4,40);J(w,j,22,1,q);let T=L(0.05,0.5,q[0]);J(w,j,47,2,q);let _=1-L(0.1,0.62,q[0]),k=T6(0.62*K(H,P,9,4,50)+0.38*(1-T)+0.12*(_-0.5),0,1),z=0,f=(V*Q+A)*4;Z[f]=Math.round(k*255),Z[f+1]=Math.round(T6(z,0,1)*255),Z[f+2]=Math.round(T6((I-0.25)/0.5,0,1)*255),Z[f+3]=Math.round(_*255)}let F=(V,A)=>{let H=new a3(V,A,A,J3,$3);return H.wrapS=H.wrapT=s5,H.magFilter=r7,H.minFilter=j3,H.generateMipmaps=!0,H.anisotropy=4,H.needsUpdate=!0,H},B={noise:F(W,E),foam:F(Z,Q)};return w4={seed:D,tex:B},B}var w2=56,j4=2.6,jK=0.22,h5=9;function vK(){let D=null,$=null,Y=null,X=null,N=null,K=[],M=0;function J(U){if(K.unshift(U),K.length>w2)K.length=w2}function L(U){K.length=0;let W=U.board;if(W.attach==="held"||W.airborne||W.speed<1)return;let G=Math.sin(W.yaw),C=Math.cos(W.yaw),O=E(U),R=jK/W.speed;for(let Q=w2-1;Q>=0;Q--){let Z=Q*R*2.2;if(Z>j4)continue;let q=-W.edge*0.22*Z*Z*W.speed;J({x:W.pos.x-G*W.speed*Z+C*q,z:W.pos.z-C*W.speed*Z-G*q,dx:G,dz:C,t:U.t-Z,strength:O})}}function E(U){let W=U.board;if(W.attach==="held"||W.airborne)return 0;return T6((W.speed-0.8)/6,0,1)*(W.attach==="ridden"?1:0.75)}return{name:"foam",init(U){D=U;let W=eY(U.seed),G=new l7;X=new M3(new Float32Array(w2*h5*3),3),N=new M3(new Float32Array(w2*h5*4),4),X.setUsage(O2),N.setUsage(O2),G.setAttribute("position",X),G.setAttribute("aux",N);let C=[];for(let O=0;O<w2-1;O++)for(let R=0;R<h5-1;R++){let Q=O*h5+R,Z=Q+h5;C.push(Q,Q+1,Z,Q+1,Z+1,Z)}G.setIndex(C),Y=new D3({side:W3,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4,uniforms:{...U.sky.uniforms,uFoamTex:{value:W.foam},uNoiseTex:{value:W.noise},uMaxAge:{value:j4}},vertexShader:`
          attribute vec4 aux;
          varying vec4 vAux;
          varying vec3 vWorld;
          void main() {
            vAux = aux;
            vWorld = position;
            gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0);
          }`,fragmentShader:`
          ${U.sky.glsl}
          uniform sampler2D uFoamTex;
          uniform sampler2D uNoiseTex;
          uniform float uMaxAge;
          varying vec4 vAux;
          varying vec3 vWorld;
          void main() {
            float side = vAux.x;            // −1..1 across the wake
            float age = vAux.y;
            float hw = vAux.w;              // half width here (m)
            float a01 = clamp(age / uMaxAge, 0.0, 1.0);
            vec2 w = vWorld.xz;
            vec4 n1 = texture2D(uNoiseTex, w * 0.21 + 0.17);
            vec4 n2 = texture2D(uNoiseTex, w * 0.67 + 0.53);
            float bub = texture2D(uFoamTex, w * 0.55).r * 0.6 + texture2D(uFoamTex, w * 1.4 + 0.37).r * 0.4;
            float lump = n1.b * 0.55 + n2.b * 0.45;
            float m = side * hw + (n1.a - 0.5) * 0.25 * smoothstep(0.0, 0.4, age); // metres off the centre line, wandering
            float am = abs(m);
            // turbulent core: bright boil off the tail, gone within about a board length
            float coreLife = 1.0 - smoothstep(0.0, 0.26, age);
            float core = (1.0 - smoothstep(0.08, 0.34 + 0.5 * age, am)) * coreLife;
            float coreMask = smoothstep(1.05 - 1.1 * core, 1.35 - 1.1 * core, lump * 0.55 + bub * 0.45 + 0.12);
            // the V: two thin crests on the spreading edges, soft, broken up, dissolving with age
            float armC = 0.86 * hw;
            float armW = 0.05 + 0.16 * age;
            float armLife = smoothstep(0.02, 0.12, age) * (1.0 - smoothstep(0.15, 0.95, a01));
            float arm = exp(-pow((am - armC) / armW, 2.0)) * armLife;
            float armMask = arm * smoothstep(0.34 + 0.3 * a01, 0.62 + 0.3 * a01, lump * 0.6 + bub * 0.4 + 0.12) * 0.75;
            // churned water between the arms: thin veins that vanish
            vec2 wv = w * 0.42 + (n1.ba - 0.5) * 0.3;
            float v = min(abs(texture2D(uNoiseTex, wv).b - 0.5), abs(texture2D(uNoiseTex, wv * 2.3 + 0.61).a - 0.5) * 1.5 + 0.012);
            float inside = 1.0 - smoothstep(0.5 * armC, armC, am);
            float vw = 0.07 * inside * smoothstep(0.03, 0.2, age) * (1.0 - smoothstep(0.1, 0.7, a01));
            float veins = (1.0 - smoothstep(vw * 0.45, vw + 0.0005, v)) * smoothstep(0.008, 0.025, vw) * 0.7;
            float foam = clamp(max(max(coreMask, armMask), veins), 0.0, 1.0);
            // the board presses a slight trough into the water: a darker, calmer strip between the arms
            float trough = inside * (1.0 - smoothstep(0.0, 0.6, a01)) * 0.16;
            float edge = (1.0 - smoothstep(0.9, 1.0, abs(side))) * smoothstep(0.0, 0.02, a01 + 0.005);
            float alpha = max(foam, trough) * edge * vAux.z * (1.0 - a01 * a01);
            if (alpha < 0.004) discard;
            // billowy foam: warm lit tops, blue-grey folds — never flat white
            vec2 sl = (n1.rg - 0.5) + 0.8 * (n2.rg - 0.5);
            vec3 Nf = normalize(vec3(-sl.x * 1.6, 1.0, -sl.y * 1.6));
            float lit = clamp(dot(Nf, uSunDir) * 1.5 + 0.3, 0.0, 1.0);
            float fold = mix(1.0, smoothstep(0.3, 0.65, lump), coreMask);
            vec3 up = skyColor(vec3(0.0, 1.0, 0.0));
            vec3 shore = skyColor(normalize(vec3(-uSunDir.x, 0.14, -uSunDir.z)));
            vec3 light = mix(shore * vec3(0.8, 0.9, 1.0) * 0.7, mix(shore, up, 0.5) * 0.95, fold) + uSunColor * 0.2 * lit * (0.3 + 0.7 * fold);
            vec3 col = vec3(0.9, 0.93, 0.94) * light * mix(0.82, 1.0, smoothstep(0.25, 0.7, bub));
            col = mix(vec3(0.02, 0.07, 0.085) * up * 1.2, col, foam / max(max(foam, trough), 1e-4));
            col = skyFog(col, vWorld, cameraPosition);
            gl_FragColor = vec4(col, alpha * 0.95);
            #include <tonemapping_fragment>
            #include <colorspace_fragment>
          }`}),$=new g7(G,Y),$.frustumCulled=!1,$.renderOrder=3,$.visible=!1,U.scene.add($)},update(U,W){if(!$||!D||!X||!N)return;let G=!1;for(let B of W.events)if(B.type==="reset")G=!0;if(G||W.time<M-0.000001)L(U);M=W.time;let C=U.board,O=E(U),R=K[0];if(O>0&&(!R||Math.hypot(C.pos.x-R.x,C.pos.z-R.z)>jK))J({x:C.pos.x,z:C.pos.z,dx:Math.sin(C.yaw),dz:Math.cos(C.yaw),t:W.time,strength:O});while(K.length&&W.time-K[K.length-1].t>j4)K.pop();if(K.length<2){$.visible=!1;return}$.visible=!0;let Q=D.water,Z=X.array,q=N.array,F=W.time;for(let B=0;B<w2;B++){let V=K[Math.min(B,K.length-1)],A=V.x,H=V.z,P=V.dx,w=V.dz,j=Math.max(F-V.t,0),I=V.strength;if(B===0&&O>0)P=Math.sin(C.yaw),w=Math.cos(C.yaw),A=C.pos.x-P*0.35,H=C.pos.z-w*0.35,j=0,I=O;if(B>=K.length)I=0;let T=Math.min(0.14+1.25*Math.pow(j,0.85),2.4),_=Math.min(j/j4,1);for(let k=0;k<h5;k++){let z=k/(h5-1)*2-1,f=A+w*T*z,p=H-P*T*z,a=Math.abs(z),g=Math.exp(-(((a-0.86)/0.18)**2))*(1-_)*0.035,i=(B*h5+k)*3;Z[i]=f,Z[i+1]=Q.heightAt(f,p,F)+0.012+g*I,Z[i+2]=p;let d=(B*h5+k)*4;q[d]=z,q[d+1]=j,q[d+2]=I,q[d+3]=T}}X.needsUpdate=!0,N.needsUpdate=!0},dispose(){if($&&D)D.scene.remove($),$.geometry.dispose(),Y?.dispose();$=null,Y=null,K.length=0}}}var bG=-14,hG=56,fK=1900;function xG(D){let $=Math.max(0.4,D/256),Y=[],X=0.32/$,N=bG;for(;N<hG;N+=X)Y.push(N);for(let O=X;N<fK;O*=1.07,N+=O)Y.push(N);Y.push(N);let K=[],M=0;for(let O=0.45/$;M<fK;O*=1.06)M+=O,K.push(M);let J=[...K.slice().reverse().map((O)=>-O),0,...K],L=J.length,E=Y.length,U=new Float32Array(L*E*3);for(let O=0;O<E;O++)for(let R=0;R<L;R++){let Q=(O*L+R)*3;U[Q]=J[R],U[Q+1]=0,U[Q+2]=Y[O]}let W=new Uint32Array((L-1)*(E-1)*6),G=0;for(let O=0;O<E-1;O++)for(let R=0;R<L-1;R++){let Q=O*L+R,Z=Q+L,q=Q+1,F=Z+1;W[G++]=Q,W[G++]=Z,W[G++]=q,W[G++]=q,W[G++]=Z,W[G++]=F}let C=new l7;return C.setAttribute("position",new M3(U,3)),C.setIndex(new M3(W,1)),C}var gG=`
varying vec3 vWorld;
varying vec3 vN;
varying vec2 vRest;
varying vec4 vA; // depth, whitewash, gate, hump height above base
varying vec4 vB; // lipU, Hc (dominant wave), tauB, d
varying vec4 vC; // whitewash age 0..1, breaking, pile, wave id
varying vec3 vD; // surface flow along z (m/s), swash front, swash lace amount (per vertex)
varying vec3 vAmbUp;
varying vec3 vAmbShore;
varying vec3 vAmbSun;
uniform sampler2D uNoiseTex;
uniform vec2 uWavePeel[WATER_MAX_WAVES];
// (Perf) camera frustum side/near planes (world, normals inward) + camera x: vertices far enough
// outside that no triangle touching them can reach the screen skip the wave field entirely
uniform vec4 uCullPlanes[5];
uniform float uCullOn;

// displaced surface point for rest position xz (light: for normals)
vec3 oceanPos(vec2 xz) {
  float b = waterSeabed(xz);
  float still = -b;
  float film = -0.3;
  float humps = 0.0;
  vec2 lip = vec2(0.0);
  for (int i = 0; i < WATER_MAX_WAVES; i++) {
    if (uWaveC[i].z < 0.5) continue;
    WaterWave v = waterWave(i, xz, uWaterTime, still);
    film = max(film, v.film);
    humps += v.hump;
    float lu;
    lip += waterLip(v, lu);
  }
  float base = max(waterChop(xz, uWaterTime, still), b + film);
  float gate = clamp((base - b) / 0.12, 0.0, 1.0);
  return vec3(xz.x, base + gate * (humps + lip.y), xz.y - gate * lip.x);
}

void main() {
  vec2 xz = (modelMatrix * vec4(position, 1.0)).xz;
  float t = uWaterTime;
  if (uCullOn > 0.5) {
    // margin ≥ neighbour spacing (geometric grid) + warp/lip/height displacement of a neighbour
    float m = 12.0 + 1.5 * (0.9 + 0.06 * abs(xz.x - cameraPosition.x) + 0.07 * max(xz.y - 56.0, 0.0));
    vec3 rp = vec3(xz.x, 0.0, xz.y);
    bool out_ = false;
    for (int k = 0; k < 5; k++) out_ = out_ || dot(uCullPlanes[k].xyz, rp) + uCullPlanes[k].w < -m;
    if (out_) {
      // every triangle using this vertex is off-screen: park it at rest, nothing is rasterised
      vWorld = rp; vN = vec3(0.0, 1.0, 0.0); vRest = xz;
      vA = vec4(0.0); vB = vec4(0.0); vC = vec4(0.0); vD = vec3(0.0);
      vAmbUp = vec3(0.0); vAmbShore = vec3(0.0); vAmbSun = vec3(0.0);
      gl_Position = projectionMatrix * viewMatrix * vec4(rp, 1.0);
      return;
    }
  }
  // pull mesh columns toward each wave's two peel points (where the lip is), near that crest only
  for (int i = 0; i < WATER_MAX_WAVES; i++) {
    if (uWaveC[i].z < 0.5) continue;
    vec3 c = waterCrest(i, xz.x, t);
    float near = exp(-pow((xz.y - c.x) / 7.0, 2.0)) * 0.72;
    float dl = xz.x - uWavePeel[i].x;
    float dr = xz.x - uWavePeel[i].y;
    xz.x -= near * (dl * exp(-dl * dl / 100.0) + dr * exp(-dr * dr / 100.0));
  }
  // pull mesh rows toward each crest so the face and lip get ~6x the tessellation
  for (int i = 0; i < WATER_MAX_WAVES; i++) {
    if (uWaveC[i].z < 0.5) continue;
    vec3 c = waterCrest(i, xz.x, t);
    float d = xz.y - c.x;
    float sg = 2.6 + 1.3 * uWaveA[i].z;
    float a = 0.86 * waterSS(1.0, 2.4, c.y) * waterSS(11.5, 9.5, c.y);
    xz.y -= a * d * exp(-d * d / (sg * sg));
  }

  float b = waterSeabed(xz);
  float still = -b;
  float film = -0.3;
  float humps = 0.0;
  float noFoam = 1.0;
  float brk = 0.0;
  vec2 lip = vec2(0.0);
  float lipU = 0.0;
  float best = 1e9;
  vec4 dom = vec4(0.0, 0.0, -100.0, 0.0);
  float domAge = 0.0;
  float domId = 0.0;
  float pileAmt = 0.0;
  float ageW = 0.0;
  // normal samples (rest space), evaluated in the SAME loop as the centre so the compiler can
  // share every x-only term between the centre and the +z sample (same math as oceanPos())
  const float ex = 0.22;
  const float ez = 0.035;
  vec2 xzX = xz + vec2(ex, 0.0);
  vec2 xzZ = xz + vec2(0.0, ez);
  float stillX = -waterSeabed(xzX);
  float stillZ = -waterSeabed(xzZ);
  float filmX = -0.3, humpsX = 0.0, filmZ = -0.3, humpsZ = 0.0;
  vec2 lipX = vec2(0.0), lipZ = vec2(0.0);
  for (int i = 0; i < WATER_MAX_WAVES; i++) {
    if (uWaveC[i].z < 0.5) continue;
    WaterWave v = waterWave(i, xz, t, still);
    film = max(film, v.film);
    humps += v.hump;
    float lu;
    lip += waterLip(v, lu);
    lipU += lu;
    WaterWave vx = waterWave(i, xzX, t, stillX);
    filmX = max(filmX, vx.film);
    humpsX += vx.hump;
    float lux;
    lipX += waterLip(vx, lux);
    WaterWave vz = waterWave(i, xzZ, t, stillZ);
    filmZ = max(filmZ, vz.film);
    humpsZ += vz.hump;
    float luz;
    lipZ += waterLip(vz, luz);
    float tp = (sqrt(max(xz.y - v.zA, 0.0)) - v.q) / WATER_B;
    float tauLoc = v.d > 0.0 ? v.tauB - tp : v.tauB;
    float W = waterSS(0.55, 1.0, tauLoc) * waterSS(-v.toe, -v.toe + 0.4, v.d) * exp(-max(tp, 0.0) / 4.5) * v.fade;
    noFoam *= 1.0 - W;
    ageW = max(ageW, W * clamp(max(tp, 0.0) / 6.0, 0.0, 1.0));
    float bw = v.d < 0.0 ? v.toe : 0.8 * v.Lb;
    brk = max(brk, waterSS(-0.6, 0.0, v.tauB) * (1.0 - 0.6 * waterSS(1.5, 6.0, v.tauB)) * exp(-(v.d / bw) * (v.d / bw)) * waterSS(0.08, 0.3, v.Hc));
    float sc = abs(v.d) / (v.d < 0.0 ? v.toe : 2.0 * v.Lb) + (v.q > 0.0 ? 0.0 : 100.0);
    if (sc < best) {
      best = sc;
      dom = vec4(0.0, v.Hc, v.tauB, v.d);
      domAge = tp;
      domId = uWaveC[i].w;
      pileAmt = waterSS(0.7, 1.15, v.tauB) * (1.0 - waterSS(1.6, 3.2, v.tauB)) * exp(-pow((v.d + 0.9 * v.Hpre) / (1.2 * v.Hpre + 0.3), 2.0));
    }
  }
  float base = max(waterChop(xz, t, still), b + film);
  float gate = clamp((base - b) / 0.12, 0.0, 1.0);
  float raw = base + gate * humps;
  vec3 p = vec3(xz.x, raw + gate * lip.y, xz.y - gate * lip.x);
  // normal of the displaced sheet (finite differences in rest space)
  float baseX = max(waterChop(xzX, t, stillX), -stillX + filmX);
  float gateX = clamp((baseX + stillX) / 0.12, 0.0, 1.0);
  vec3 px = vec3(xzX.x, baseX + gateX * (humpsX + lipX.y), xzX.y - gateX * lipX.x);
  float baseZ = max(waterChop(xzZ, t, stillZ), -stillZ + filmZ);
  float gateZ = clamp((baseZ + stillZ) / 0.12, 0.0, 1.0);
  vec3 pz = vec3(xzZ.x, baseZ + gateZ * (humpsZ + lipZ.y), xzZ.y - gateZ * lipZ.x);
  vec3 n = cross(pz - p, px - p);
  vN = normalize(n + vec3(0.0, 1e-6, 0.0));

  // whitewash is a turbulent, puffed-up mass (render only; physics rides the smooth bore)
  float churn = (1.0 - noFoam) * (1.0 - 0.8 * ageW) * gate;
  vec2 buv = vec2(xz.x, dom.w);
  float tn = (texture2D(uNoiseTex, buv * 0.07 + vec2(0.0, 0.03 * t)).b + 0.5 * texture2D(uNoiseTex, buv * 0.19 + vec2(0.02 * t, 0.05 * t) + 0.37).b) / 1.5;
  p.y += churn * (0.06 + 0.26 * dom.y) * (tn - 0.42) * 1.5;

  // swash film: how fast the foam is carried up / back down the beach (it rides with the
  // nearest front), plus a per-vertex copy of the front / lace amounts for the low tier
  float flowZ = 0.0;
  float frontV = 0.0;
  float laceV = 0.0;
  float bestL = 0.0;
  if (raw - b < 0.8 && xz.y < 40.0) {
    for (int i = 0; i < WATER_MAX_WAVES; i++) {
      if (uWaveC[i].z < 0.5) continue;
      vec3 f = waterFront(i, xz, t);
      if (f.y > 5.0) continue;
      float u = f.x;
      float life = (f.y > 0.0 ? 1.0 : exp(0.5 * f.y)) * f.z;
      frontV = max(frontV, smoothstep(-0.04, 0.06, u) * exp(-max(u, 0.0) / 0.55) * life);
      laceV = max(laceV, smoothstep(0.0, 0.5, u) * exp(-max(u, 0.0) / 7.0) * life);
      float wgt = exp(-abs(u) / 4.0) * life;
      if (wgt > bestL) {
        bestL = wgt;
        float u1 = waterFront(i, xz, t - 0.15).x;
        flowZ = -(u - u1) / 0.15 * 0.7 * min(1.0, wgt * 3.0);
      }
    }
  }
  // foam on the back of a bore is dragged shoreward behind it, slowing as it ages
  flowZ = clamp(flowZ, -4.0, 4.0) - 1.3 * (1.0 - noFoam) * (1.0 - ageW);
  vD = vec3(flowZ, frontV, laceV);

  vWorld = p;
  vRest = xz;
  vAmbUp = skyBase(vec3(0.0, 1.0, 0.0));
  vAmbShore = skyBase(normalize(vec3(-uSunDir.x, 0.14, -uSunDir.z)));
  vAmbSun = skyBase(normalize(vec3(uSunDir.x, 0.2, uSunDir.z)));
  vA = vec4(raw - b, 1.0 - noFoam, gate, gate * max(humps, 0.0));
  vB = vec4(lipU * gate, dom.y, dom.z, dom.w);
  vC = vec4(ageW, brk * gate, pileAmt * gate, domId);
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}
`,mG=`
uniform sampler2D uNoiseTex;
uniform sampler2D uFoamTex;
uniform float uDebug;
varying vec3 vWorld;
varying vec3 vN;
varying vec2 vRest;
varying vec4 vA;
varying vec4 vB;
varying vec4 vC;
varying vec3 vD;
varying vec3 vAmbUp;
varying vec3 vAmbShore;
varying vec3 vAmbSun;

// Distance (in noise units) to the nearest thread of a domain-warped, two-scale ridged
// noise: thresholding it at a small width gives thin, curvy, branching foam veins and at a
// large width fat merging ropes. No cells, no circles, no visible tile.
float oceanVein(vec2 uv) {
#ifdef OCEAN_LOW
  return abs(texture2D(uNoiseTex, uv).b - 0.5);
#else
  vec2 w = texture2D(uNoiseTex, uv * 0.31 + 0.13).ba - 0.5;
  float a = abs(texture2D(uNoiseTex, uv + w * 0.25).b - 0.5);
  float b = abs(texture2D(uNoiseTex, uv * 2.3 + w * 0.4 + 0.61).a - 0.5) * 1.5 + 0.012;
  return min(a, b);
#endif
}

void main() {
  float depth = vA.x;
  if (depth <= 0.0) discard;
  float t = uWaterTime;
  vec3 toCam = cameraPosition - vWorld;
  float dist = length(toCam);
  vec3 V = toCam / dist;
  vec3 N = normalize(vN);
  if (dot(N, V) < 0.0) N = normalize(N - 1.05 * dot(N, V) * V); // FD normals can tip past the silhouette

  float W = vA.y * smoothstep(0.8, 1.4, vB.z); // the pile only whitens once the glassy lip has come down
  float lipU = vB.x;
  float lipA = abs(lipU);
  float Hc = vB.y;
  float tauB = vB.z;
  float dC = vB.w; // distance from the dominant crest (< 0 shoreward: face and toe)
  float hump = vA.w;
  float rel = hump / max(Hc, 0.35); // 0 trough .. 1 crest
  float steep = clamp(1.0 - N.y, 0.0, 1.0);
  float far = smoothstep(40.0, 260.0, dist);
  float faceAmt = smoothstep(0.1, 0.45, steep) * smoothstep(0.3, 0.8, Hc) * (1.0 - far);

  // ── detail normals: wind ripples at three scales, calmer on the thin film ──
  vec4 n1 = texture2D(uNoiseTex, vRest * 0.043 + t * vec2(0.004, -0.013));
  vec4 n2 = texture2D(uNoiseTex, vRest * 0.151 + t * vec2(-0.012, -0.031) + 0.31);
  vec2 dn = (n1.rg - 0.5) * 0.9 + (n2.rg - 0.5) * 0.75;
#ifndef OCEAN_LOW
  vec4 n3 = texture2D(uNoiseTex, vRest * 0.57 + t * vec2(0.028, -0.07) + 0.57);
  dn += (n3.rg - 0.5) * 0.5;
  // wind patches: rougher and smoother areas of sea
  float macro = texture2D(uNoiseTex, vRest * 0.0047 + t * 0.0013).b;
  dn *= mix(0.55, 1.5, smoothstep(0.38, 0.62, macro));
  // on a steep face the ripples are drawn out up the face by the orbital flow
  vec4 f1 = texture2D(uNoiseTex, vec2(vRest.x * 0.83, vRest.y * 0.15 - t * 0.11));
  vec4 f2 = texture2D(uNoiseTex, vec2(vRest.x * 0.29, vRest.y * 0.06 - t * 0.06) + 0.43);
  dn += faceAmt * ((f1.rg - 0.5) * vec2(2.2, 0.5) + (f2.rg - 0.5) * vec2(1.6, 0.4));
  // open sea: swell lines the mesh is too coarse to carry
  float sl = sin(vRest.y * 0.23 + vRest.x * 0.027 + t * 0.9 + 5.0 * n1.b) + 0.6 * sin(vRest.y * 0.61 - vRest.x * 0.05 + t * 1.4 + 7.0 * n1.a);
  dn.y += 0.3 * sl * far;
#else
  vec4 n3 = n2;
#endif
  float calm = mix(0.3, 1.0, smoothstep(0.03, 0.7, depth));
  dn *= 0.2 * calm;
  vec3 pert = vec3(dn.x, 0.0, dn.y);
  pert -= N * dot(pert, N);
  vec3 Nd = normalize(N + pert);

  // ── reflection: sky gradient + clouds smeared vertically like real water ──
  float nv = max(dot(Nd, V), 0.0);
  float fres = 0.025 + 0.975 * pow(1.0 - nv, 4.5);
  // distant water is a field of unresolved facets: it never becomes a perfect mirror
  fres = mix(fres, min(fres, 0.42 + 0.26 * n1.b), far);
  vec3 R = reflect(-V, Nd);
  R.y = abs(R.y) + 0.02 + 0.1 * far;
  R = normalize(R);
  vec3 Rs = normalize(mix(reflect(-V, N), R, 0.45) + vec3(0.0, 0.02, 0.0));
  Rs.y = abs(Rs.y);
#ifdef OCEAN_LOW
  vec4 cl = skyClouds(normalize(Rs + vec3(0.0, 0.1, 0.0))) * 0.8;
#else
  vec4 cl = (skyClouds(Rs) + skyClouds(normalize(Rs + vec3(0.03, 0.07, 0.0))) + skyClouds(normalize(Rs + vec3(-0.04, 0.16, 0.02))) + skyClouds(normalize(Rs + vec3(0.02, 0.3, -0.03)))) * 0.2;
#endif
  vec3 refl = skyBase(R) * (1.0 - cl.a) + cl.rgb;
  vec3 Hh = normalize(uSunDir + V);
  float nh = max(dot(Nd, Hh), 0.0);
  float glint = pow(nh, 700.0) * 2.2 + pow(nh, 120.0) * 0.16;
  float sparkle = smoothstep(0.55, 0.9, n3.b * 0.6 + n2.a * 0.5);
  vec3 spec = uSunColor * glint * (0.3 + 1.5 * sparkle) * (0.15 + 0.85 * fres);

  // ── body colour: sand through the film → grey-teal → dark slate, darker at grazing angles ──
  vec3 light = vAmbUp * 0.6 + uSunColor * 0.045;
  float k = 1.0 - exp(-depth * 0.8);
  vec3 body = mix(vec3(0.22, 0.45, 0.41), vec3(0.03, 0.135, 0.15), k) * light;
  body *= mix(0.72, 1.0, nv);
  float aBody = 1.0 - exp(-depth * 2.6);

  // ── subsurface glow: only where the water is thin and back-lit — the top third and the lip ──
  vec3 sunH = normalize(vec3(uSunDir.x, 0.0, uSunDir.z));
  float back = pow(clamp(dot(-V, sunH) * 0.5 + 0.5, 0.0, 1.0), 1.5);
  float under = smoothstep(0.15, -0.35, N.y); // the lip's underside / tube ceiling
  float thin = smoothstep(0.1, 1.0, rel);
  float sssAmt = thin * (0.3 + 0.7 * steep) * smoothstep(0.25, 0.9, Hc) * (0.4 + 0.6 * back);
  float lipEdge = smoothstep(0.35, 1.0, lipA);
  sssAmt = max(sssAmt, lipA * mix(1.0, 0.5, under) * (0.45 + 0.55 * back));
  vec3 sssCol = mix(vec3(0.17, 0.37, 0.31), vec3(0.46, 0.56, 0.24), lipEdge * step(0.0, lipU));
  vec3 sss = sssCol * uSunColor * 0.105 * sssAmt;
  body += sss;
  aBody = max(aBody, sssAmt);
  // the thrown sheet is thin glass: you see through it
  aBody = mix(aBody, 0.62, lipEdge * step(0.0, lipU));
  // the tube ceiling mirrors the dark water below it, not the sky
  refl = mix(refl, body * 0.8, under);

  vec3 col = mix(body, refl, fres) + spec * (1.0 - under);
  float alpha = fres + (1.0 - fres) * aBody;

  // ── foam ──
  float age = vC.x;
  float cover = W * (1.0 - 0.55 * age);
  // bubbles: on the thrown lip the rest-space sheet is hugely stretched → world-space uvs there
  float onLip = clamp(lipA * 3.0, 0.0, 1.0);
  vec2 fuv = vec2(vRest.x, mix(vRest.y, vWorld.z + 0.7 * vWorld.y, onLip));
  vec4 fa = texture2D(uFoamTex, fuv * 0.115 + vec2(0.0, -0.035 * t));
  vec4 fb = texture2D(uFoamTex, fuv * 0.37 + vec2(0.0, -0.08 * t) + 0.41);
  float bub = fa.r * 0.55 + fb.r * 0.45;

  // billows: the same travelling lumps the vertex shader displaces the pile with (bore frame),
  // handing over to lumps at rest on the water as the foam is left behind
  vec2 buv = vec2(vRest.x, dC);
  vec4 l1 = texture2D(uNoiseTex, buv * 0.07 + vec2(0.0, 0.03 * t));
  vec4 l2 = texture2D(uNoiseTex, buv * 0.19 + vec2(0.02 * t, 0.05 * t) + 0.37);
  vec4 l3 = texture2D(uNoiseTex, vRest * 0.45 + vec2(-0.03 * t, 0.02 * t) + 0.71);
  float lump = (l1.b + 0.55 * l2.b + 0.3 * l3.b) / 1.85;
  vec2 lslope = (l1.rg - 0.5) + 0.8 * (l2.rg - 0.5) + 0.6 * (l3.rg - 0.5);

  // whitewash: solid billows while fresh; torn by its own lumps into patches at the edges
  // and with age; what is left behind are thin veins stretched along the flow
  float thr = 1.0 - cover * 1.3;
  float solid = smoothstep(thr, thr + 0.22, lump * 0.6 + bub * 0.4 + 0.08);

  // foam marbling drawn up the face out of the trough: broad, soft, low contrast, stretched
  // along the flow; dense next to the breaking section, absent on clean face far from it
  float faceVein = 0.0;
#ifndef OCEAN_LOW
  float nearBreak = smoothstep(-3.2, -0.2, tauB) * (1.0 - smoothstep(0.2, 0.9, tauB));
  float fvAmt = smoothstep(0.5, 1.0, Hc) * nearBreak * smoothstep(-10.0, -3.0, dC) * (1.0 - smoothstep(-0.5, 0.4, dC)) * (1.0 - smoothstep(0.35, 0.9, rel)) * smoothstep(0.015, 0.14, rel) * (1.0 - far);
  if (fvAmt > 0.01) {
    vec2 muv = vec2(vRest.x * 0.13, vRest.y * 0.028 - t * 0.02);
    vec2 mw = texture2D(uNoiseTex, muv * 0.6 + 0.3).rg - 0.5;
    float m1 = texture2D(uNoiseTex, muv + mw * 0.12).b;
    float m2 = texture2D(uNoiseTex, muv * vec2(2.6, 2.1) + mw * 0.2 + 0.47).a;
    float mar = smoothstep(0.52 - 0.14 * fvAmt, 0.78, m1 * 0.6 + m2 * 0.4);
    faceVein = mar * (0.1 + 0.22 * fvAmt) * smoothstep(0.0, 0.25, fvAmt);
  }
#endif

  // the lip: glass while it throws, streaking white as it falls, ragged feathered edge
  float lipS = step(0.0, lipU);
  float ln = texture2D(uNoiseTex, vec2(vRest.x * 0.55, lipA * 0.07 + vRest.x * 0.03)).b * 0.75 + fa.a * 0.25;
  float fall = smoothstep(0.15, 1.15, tauB);
  float lcov = smoothstep(0.45, 1.0, lipA) * (0.05 + 1.15 * fall) * lipS;
  float lipWhite = smoothstep(0.75 - 1.25 * lcov, 1.55 - 1.25 * lcov, ln + 0.2) * smoothstep(0.0, 0.25, lcov);
  lipWhite = max(lipWhite, max(smoothstep(0.95, 1.4, tauB) * smoothstep(0.05, 0.6, lipA), smoothstep(0.45, 1.0, W + 0.3 * (ln - 0.5)) * onLip));
  float edgeT = 0.998 - 0.04 * ln * smoothstep(-0.4, 0.3, tauB);
  float lipFeather = lipS * smoothstep(edgeT - 0.06, edgeT - 0.012, lipA) * (0.2 + 0.8 * fall);
  float lipFoam = max(lipWhite, lipFeather);
  float lipCut = lipS * smoothstep(edgeT - 0.012, edgeT, lipA);

  // swash: thick lumpy advancing front, thinning to fine stretched netting behind it
  float shallow = 1.0 - smoothstep(0.25, 0.6, depth);
#ifdef OCEAN_LOW
  float front = vD.y;
  float laceAmt = vD.z;
  float sv1 = oceanVein(vec2(vRest.x * 0.26, vRest.y * 0.1));
  float sv2 = sv1;
  float ph = 0.0;
#else
  float front = 0.0;
  float laceAmt = 0.0;
  if (depth < 0.6 && vWorld.z < 40.0) {
    float wob = (fa.b - 0.5) * 1.6 + (n2.b - 0.5) * 0.7;
    for (int i = 0; i < WATER_MAX_WAVES; i++) {
      if (uWaveC[i].z < 0.5) continue;
      vec3 f = waterFront(i, vRest, t);
      if (f.y > 5.0) continue;
      float u = f.x + wob;
      float life = (f.y > 0.0 ? 1.0 : exp(0.5 * f.y)) * f.z;
      front = max(front, smoothstep(-0.04, 0.06, u) * exp(-max(u, 0.0) / 0.55) * life);
      laceAmt = max(laceAmt, smoothstep(0.0, 0.5, u) * exp(-max(u, 0.0) / 7.0) * life);
    }
  }
  // the foam rides the flow: two copies of the pattern, each carried along for a few
  // seconds then faded out while the other takes over (no unbounded stretching)
  float p1 = fract(t / 2.6);
  float p2 = fract(t / 2.6 + 0.5);
  float ph = abs(2.0 * p1 - 1.0);
  float sv1 = 1.0;
  float sv2 = 1.0;
  if (laceAmt > 0.03 || cover > 0.03) {
    sv1 = oceanVein(vec2(vRest.x * 0.26, (vRest.y - vD.x * (p1 - 0.5) * 2.6) * 0.1));
    sv2 = oceanVein(vec2(vRest.x * 0.26 + 0.37, (vRest.y - vD.x * (p2 - 0.5) * 2.6) * 0.1 + 0.61));
  }
#endif
  float swid = 0.2 * laceAmt * laceAmt * (0.25 + 1.5 * smoothstep(0.3, 0.7, n2.b));
  float laceMask = mix(1.0 - smoothstep(swid * 0.45, swid + 0.0005, sv1), 1.0 - smoothstep(swid * 0.45, swid + 0.0005, sv2), ph);
  laceMask *= smoothstep(0.006, 0.02, swid) * mix(0.5, 1.0, smoothstep(0.015, 0.07, swid)) * shallow;
  float frontMask = front * smoothstep(0.2, 0.55, bub + 0.35) * shallow;
  // the same carried veins are what an old bore leaves on its back
  float wwid = 0.14 * cover * cover + 0.012;
  float webs = mix(1.0 - smoothstep(wwid * 0.45, wwid, sv1), 1.0 - smoothstep(wwid * 0.45, wwid, sv2), ph) * smoothstep(0.03, 0.25, cover);
  float white = max(solid, webs) * smoothstep(0.02, 0.1, W) * (1.0 - onLip);
  lipFoam = max(lipFoam, 0.0);

  float foam = clamp(max(max(white, lipFoam), max(max(laceMask, frontMask), faceVein)), 0.0, 1.0);

  // foam shading: billows lit by the low sun — warm bright tops, blue-grey shade in the folds
  float thick = smoothstep(0.35, 0.95, cover) * solid;
  vec3 Nf = normalize(N + vec3(-lslope.x, 0.0, -lslope.y) * (0.35 + 2.6 * thick) + vec3(fa.r - 0.5, 0.0, fb.r - 0.5) * 0.45);
  float lit = clamp(dot(Nf, uSunDir) * 1.5 + 0.3, 0.0, 1.0);
  float fold = mix(1.0, smoothstep(0.3, 0.68, lump), thick); // 0 deep in a fold .. 1 on a billow top
  float pores = mix(0.8, 1.0, smoothstep(0.25, 0.7, bub));
  vec3 shade = vAmbShore * vec3(0.8, 0.9, 1.0) * 0.7;
  vec3 open = mix(vAmbShore, vAmbUp, 0.5) * 0.92 + vAmbSun * 0.2;
  vec3 foamLight = mix(shade, open, fold * (0.45 + 0.55 * clamp(Nf.y, 0.0, 1.0))) + uSunColor * 0.2 * lit * (0.3 + 0.7 * fold);
  vec3 foamCol = vec3(0.9, 0.93, 0.94) * foamLight * pores;
  // the thrown sheet is thin: sunlight comes through it
  foamCol += vec3(0.75, 0.95, 0.8) * uSunColor * 0.07 * back * smoothstep(0.05, 0.5, lipA);

  col = mix(col, foamCol, foam);
  alpha = mix(alpha, 1.0, foam);
  alpha *= 1.0 - lipCut;

  col = skyFog(col, vWorld, cameraPosition);
  if (uDebug > 0.5) {
    if (uDebug < 1.5) col = N * 0.5 + 0.5;
    else if (uDebug < 2.5) col = vec3(max(lipU, 0.0), W, max(-lipU, 0.0));
    else if (uDebug < 3.5) col = vec3(fres, under, alpha);
    else if (uDebug < 4.5) col = vec3(white, foam, cover);
    else if (uDebug < 5.5) col = vec3(clamp(depth, 0.0, 1.0), W, age);
    else if (uDebug < 6.5) col = vec3(lump, sv1 * 4.0, vD.x * 0.25 + 0.5);
    else col = vec3(fract(vRest.y), fract(vRest.x), sssAmt);
    alpha = 1.0;
  }
  // soft waterline: fade out over the last centimetre so the sand edge never z-fights
  alpha *= smoothstep(0.0, 0.012, depth);
  if (alpha < 0.01) discard;
  gl_FragColor = vec4(col, alpha);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;function yK(){let D=null,$=null,Y=null,X=null,N=null,K=new c,M=new T5,J=new Z7,L=[0,1,2,3,5],E=(W,G,C)=>{if(!Y)return;J.multiplyMatrices(C.projectionMatrix,C.matrixWorldInverse),M.setFromProjectionMatrix(J);let O=Y.uniforms.uCullPlanes.value;for(let R=0;R<L.length;R++){let Q=M.planes[L[R]];O[R*4]=Q.normal.x,O[R*4+1]=Q.normal.y,O[R*4+2]=Q.normal.z,O[R*4+3]=Q.constant}};function U(W){if(!D||!Y)return;if($)D.scene.remove($),$.geometry.dispose();$=new g7(xG(W.waterGrid),Y),$.frustumCulled=!1,$.renderOrder=1,$.onBeforeRender=E,D.scene.add($)}return{name:"water",init(W){D=W;let G=eY(W.seed);if(Y=new D3({side:W3,transparent:!0,depthWrite:!0,defines:W.quality.tier==="low"?{OCEAN_LOW:""}:{},uniforms:{...W.water.shader.uniforms,...W.sky.uniforms,uNoiseTex:{value:G.noise},uFoamTex:{value:G.foam},uWavePeel:{value:Array(r3*2).fill(1e5)},uCullPlanes:{value:Array(20).fill(0)},uCullOn:{value:typeof location<"u"&&/[?&]wcull=0/.test(location.search)?0:1},uDebug:{value:typeof location<"u"?Number(new URLSearchParams(location.search).get("odbg")??0)||0:0}},vertexShader:`${W.water.shader.glsl}
${W.sky.glsl}
${gG}`,fragmentShader:`${W.water.shader.glsl}
${W.sky.glsl}
${mG}`}),U(W.quality),typeof location<"u"){let C=new URLSearchParams(location.search).get("ocam"),O=C?C.split(",").map(Number):[];if(O.length===6&&O.every(Number.isFinite)){X=O;let{scene:R,camera:Q}=W;N=R.onBeforeRender,R.onBeforeRender=(...Z)=>{N?.apply(R,Z),Q.position.set(O[0],O[1],O[2]),Q.lookAt(K.set(O[3],O[4],O[5])),Q.updateMatrixWorld(!0)}}}},update(W,G){if(!$||!D||!Y)return;let C=Y.uniforms.uWavePeel.value,O=D.water.sets.setWaves?.(G.time)??[];for(let Q=0;Q<r3;Q++){let Z=O[Q],q=1e5,F=1e5;if(Z){let B=c3*(Z.tApex-G.time)+c3*0.45,V=(Z.breakZ-(Z.apexZ+B*B))/Z.peelSlope;if(B>0&&V>0&&Z.apexZ+B*B>Z.breakZMin+1){let A=Math.sqrt((V+6)*(V+6)-36);q=Z.peakX-A,F=Z.peakX+A}}C[Q*2]=q,C[Q*2+1]=F}let R=X?X[0]:D.camera.position.x;$.position.x=Math.round(R/0.5)*0.5,$.updateMatrixWorld()},onQualityChange(W){if(Y)Y.defines=W.tier==="low"?{OCEAN_LOW:""}:{},Y.needsUpdate=!0;U(W)},dispose(){if($&&D)D.scene.remove($),$.geometry.dispose();Y?.dispose(),$=null,Y=null}}}var DX=9.81,q5=16,$X={x:0.5,y:0,z:1.6},x5=1.32,YX=0.25,j2=0,bK=1,v4=2,XX=3,hK=4,pG=5,K2=192,NX=K2*4,xK=K2*2;function uG(){let D=new Uint8Array(NX*xK*4),$=t7(90210),Y=(E,U,W)=>{let G=Math.imul(E|0,374761393)+Math.imul(U|0,668265263)+Math.imul(W|0,1274126177)|0;return G=Math.imul(G^G>>>13,1103515245),((G^G>>>16)>>>0)/4294967296},X=(E,U,W)=>{let G=Math.floor(E),C=Math.floor(U),O=E-G,R=U-C,Q=O*O*(3-2*O),Z=R*R*(3-2*R),q=Y(G,C,W),F=Y(G+1,C,W),B=Y(G,C+1,W),V=Y(G+1,C+1,W);return q+(F-q)*Q+(B-q)*Z+(q-F-B+V)*Q*Z},N=(E,U,W,G=4)=>{let C=0,O=0.5,R=0;for(let Q=0;Q<G;Q++)C+=O*X(E,U,W+Q*17),R+=O,E*=2.03,U*=2.03,O*=0.5;return C/R},K=s6,M=[],J=[];for(let E=0;E<2;E++){let U=[],W=16;for(let C=0;C<16;C++){let O=$()*Math.PI*2,R=Math.sqrt($())*0.68;U.push({x:Math.cos(O)*R,y:Math.sin(O)*R,r:0.035+$()*$()*0.085})}M.push(U);let G=[];for(let C=0;C<6;C++){let O=$()*Math.PI*2,R=$()*0.42;G.push({x:Math.cos(O)*R,y:Math.sin(O)*R,r:0.22+$()*0.22})}J.push(G)}for(let E=0;E<2;E++)for(let U=0;U<4;U++){let W=100+U*31+E*57;for(let G=0;G<K2;G++)for(let C=0;C<K2;C++){let O=(C+0.5)/K2*2-1,R=(G+0.5)/K2*2-1,Q=Math.hypot(O,R),Z=K(0.97,0.8,Math.max(Math.abs(O),Math.abs(R)))*K(1.12,0.92,Q),q=0,F=0,B=0.5;if(U===0&&E===0)q=K(0.92,0.35,Q),q=q*q*(3-2*q)*0.75+0.25*Math.exp(-Q*Q*6),q*=K(1,0.85,Q),F=Math.exp(-((O+0.22)*(O+0.22)+(R-0.25)*(R-0.25))*28),B=0.55+0.45*K(0.9,0,Q);else if(U===0){for(let A of M[1]){let H=Math.hypot(O-A.x,R-A.y)/A.r;q=Math.max(q,K(1,0.6,H)),F=Math.max(F,Math.exp(-H*H*5)*(A.r<0.12?1:0.5))}B=0.7}else if(U===1){let A=0;for(let w of J[E]){let j=Math.hypot(O-w.x,R-w.y)/w.r;A+=Math.exp(-j*j*1.1)}let H=N(O*3.2+9,R*3.2+4,W),P=N(O*9+2,R*9+7,W+5,3);A=A*0.55+(H-0.5)*0.9,q=K(0.3,0.42,A)*(0.72+0.28*K(0.3,0.6,P)),q*=1-K(0.62,0.42,A)*K(0.5,0.36,P)*0.9,F=K(0.68,0.85,P)*K(0.4,0.7,A),B=0.35+0.65*K(0.25,0.75,P*0.6+A*0.4)}else if(U===2){let A=(N(R*1.4+3,1.5,W,2)-0.5)*0.5,H=O+A,P=N(H*3.1+11,R*1.25+5,W,4),w=N(H*9+3,R*3.6+1,W+9,3),j=0.8-0.28*R*R-0.12*R,I=Math.hypot(H/Math.max(j,0.05),R/0.92)+(w-0.5)*0.9+(P-0.5)*0.5,T=K(0.95,0.6,I)*K(0.98,0.8,Q),_=0.47+0.12*R;q=K(_-0.03,_+0.035,P*0.72+w*0.28)*T;let k=K(0.6,0.78,N(H*13+7,R*13+2,W+21,2))*K(0.42,0.56,P)*T;q=Math.max(q,k*0.9),F=k,B=0.4+0.6*K(0.4,0.75,w)}else{let A=N(O*2.2+5,R*2.2+8,W,4),H=N(O*5.5+1,R*5.5+3,W+3,3);q=Math.exp(-Q*Q*2.6)*T6(0.25+1.5*(A-0.3)+0.5*(H-0.5),0,1)*K(1,0.62,Q),F=0,B=0.45+0.55*H}q*=Z;let V=((E*K2+G)*NX+U*K2+C)*4;D[V]=Math.round(T6(q,0,1)*255),D[V+1]=Math.round(T6(F*q,0,1)*255),D[V+2]=Math.round(T6(B,0,1)*255),D[V+3]=255}}let L=new a3(D,NX,xK,J3,$3);return L.magFilter=r7,L.minFilter=j3,L.generateMipmaps=!0,L.needsUpdate=!0,L}var lG=`
attribute vec3 aPos;
attribute vec3 aVel;
attribute vec4 aTime;  // spawn time, life, size (m), seed 0..1 (variant = seed >= 0.5)
attribute vec4 aKind;  // kind, drag (1/s), gravity scale, opacity
uniform float uNow;
uniform vec3 uWind;
uniform float uPixel;  // world size of one pixel at unit distance
varying vec2 vUv;
varying vec4 vColor;
varying vec3 vFx;      // additive fraction, glint gain, detail contrast

float pHash(float n) { return fract(sin(n * 91.3458) * 47453.5453); }

void main() {
  float age = uNow - aTime.x;
  float life = aTime.y;
  gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
  vUv = vec2(0.0);
  vColor = vec4(0.0);
  vFx = vec3(0.0);
  if (age >= 0.0 && age < life) {
    int kind = int(aKind.x + 0.5);
    float seed = aTime.w;
    float k = max(aKind.y, 0.05);
    float n = age / life;
    bool soft = kind == 3 || kind == 5;
    bool sand = kind >= 4;

    vec3 vT = uWind * (soft ? 1.0 : 0.6) + vec3(0.0, -9.81 * aKind.z / k, 0.0);
    float e = exp(-k * age);
    vec3 p = aPos + vT * age + (aVel - vT) * (1.0 - e) / k;
    vec3 vel = vT + (aVel - vT) * e;

    float size = aTime.z;
    float grow = kind == 0 || kind == 4 ? 0.15 : kind == 1 ? 0.8 : kind == 2 ? 0.9 : 2.4;
    size *= 1.0 + grow * (soft ? sqrt(n) : n);

    // surface: die below it, fade softly into it
    float h = waterHeight(p.xz, uWaterTime);
    float above = p.y - h;
    float surf = soft ? smoothstep(-0.25 * size, 0.55 * size, above) : smoothstep(-0.04, 0.02 + 0.25 * size, above);

    float fin = soft ? 0.18 : kind == 0 || kind == 4 ? 0.02 : 0.06;
    float fout = soft ? 0.25 : kind == 2 ? 0.35 : 0.55;
    float alpha = aKind.w * smoothstep(0.0, fin, n) * (1.0 - smoothstep(fout, 1.0, n)) * surf;

    if (alpha > 0.003) {
      vec4 mv = viewMatrix * vec4(p, 1.0);
      vec3 vv = mat3(viewMatrix) * vel;
      float sp = length(vv.xy);
      float dist = max(-mv.z, 0.1);
      alpha *= smoothstep(0.5, 1.6 + size * 8.0, dist) * (1.0 - smoothstep(0.1, 0.28, size / dist));

      // never thinner than ~1.2 px: widen and dim instead of flickering
      float minSize = dist * uPixel * 1.2;
      if (size < minSize) {
        alpha *= max(size / minSize, 0.25);
        size = minSize;
      }

      vec2 dir;
      float halfLen = size;
      float halfWid = size;
      if (soft || kind == 1) {
        float ang = seed * 43.0 + age * (seed - 0.5) * (soft ? 0.9 : 2.5);
        dir = vec2(sin(ang), cos(ang));
        if (kind == 1) halfLen += min(sp * 0.012, size * 0.8);
      } else {
        dir = sp > 0.02 ? vv.xy / sp : vec2(0.0, 1.0);
        if (kind == 2) {
          halfLen = size * 1.2 + min(sp * 0.02, size * 0.9);
          halfWid = size * 0.72;
        } else {
          float st = min(sp * (seed >= 0.5 ? 0.012 : 0.022), size * 7.0);
          halfLen = size + st;
          alpha *= mix(1.0, 0.72, clamp(st / (size * 4.0), 0.0, 1.0));
        }
      }
      vec2 perp = vec2(dir.y, -dir.x);
      mv.xy += dir * position.y * halfLen + perp * position.x * halfWid;
      gl_Position = projectionMatrix * mv;

      // atlas cell
      float col = kind == 4 ? 0.0 : kind == 5 ? 3.0 : float(kind);
      float row = seed >= 0.5 ? 1.0 : 0.0;
      vec2 q = position.xy * 0.5 + 0.5;
      if (kind != 2 && pHash(seed * 7.7) > 0.5) q.x = 1.0 - q.x;
      vUv = (vec2(col, row) + q) * vec2(0.25, 0.5);

      // lighting: cool sky ambient, warm back-lit sun toward the sun
      vec3 V = normalize(p - cameraPosition);
      float fwd = max(dot(V, uSunDir), 0.0);
      float back = fwd * fwd * fwd;
      vec3 amb = skyColor(normalize(vec3(-V.x * 0.5, 0.55, -V.z * 0.5)));
      vec3 sun = uSunColor * (0.035 + 0.06 * back + 0.08 * pow(fwd, 24.0));
      vec3 lit;
      float add;
      float glint = 0.0;
      if (sand) {
        vec3 albedo = kind == 4 ? vec3(0.62, 0.47, 0.30) : vec3(0.80, 0.66, 0.48);
        lit = albedo * (amb * 0.8 + uSunColor * (0.08 + (kind == 5 ? 0.22 : 0.12) * back));
        add = 0.0;
      } else {
        float thick = kind == 1 ? 1.0 : kind == 2 ? 0.9 : kind == 0 ? 0.85 : 0.7;
        lit = amb * 0.80 * thick + sun * (kind == 3 ? 1.25 : 1.0);
        add = kind == 0 ? 0.55 : kind == 3 ? 0.35 : 0.2;
        float tw = pHash(seed * 13.1 + floor(uNow * 16.0 + seed * 9.0) * 0.37);
        glint = (0.25 + 2.2 * pow(tw, 6.0)) * (0.2 + 0.8 * back) * (kind == 3 ? 0.0 : 1.0);
      }
      lit = skyFog(lit, p, cameraPosition);
      vColor = vec4(lit, alpha);
      vFx = vec3(add, glint, soft || (kind == 0 && seed < 0.5) ? 0.25 : 0.45);
    }
  }
}
`,dG=`
uniform sampler2D uAtlas;
uniform vec3 uGlintColor;
varying vec2 vUv;
varying vec4 vColor;
varying vec3 vFx;
void main() {
  vec4 t = texture2D(uAtlas, vUv);
  float cov = t.r;
  if (vFx.z > 0.4) {
    // magnified water sprites stay crisp: threshold the soft coverage by its screen-space gradient
    float w = clamp(fwidth(cov) * 1.8, 0.09, 0.5);
    cov = smoothstep(0.42 - w, 0.42 + w, cov) * smoothstep(0.0, 0.2, cov);
  }
  float a = cov * vColor.a;
  if (a < 0.004) discard;
  vec3 c = vColor.rgb * (1.0 - vFx.z + vFx.z * 1.6 * t.b) + uGlintColor * (t.g * vFx.y);
  gl_FragColor = vec4(c, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  gl_FragColor = vec4(gl_FragColor.rgb * a, a * (1.0 - vFx.x));
}
`,cG=`
attribute vec4 aLine; // angle, seed, length, width (half-height units)
uniform vec2 uCenter;
uniform float uAspect;
uniform float uTime;
uniform float uIntensity;
varying vec3 vL; // across −1..1, along 0..1, alpha
void main() {
  float seed = aLine.y;
  float show = smoothstep(seed * 0.9, seed * 0.9 + 0.12, uIntensity);
  float p = fract(seed * 7.13 + uTime * (1.1 + 1.3 * fract(seed * 3.71)));
  float r0 = mix(0.5, 1.55, p * p);
  float len = aLine.z * (0.45 + 1.5 * p);
  float rr = r0 + position.y * len;
  float w = aLine.w * (0.5 + 1.2 * p);
  vec2 dir = vec2(cos(aLine.x), sin(aLine.x));
  vec2 perp = vec2(dir.y, -dir.x);
  vec2 q = dir * rr + perp * (position.x * w);
  float alpha = show * uIntensity * smoothstep(0.0, 0.12, p) * (1.0 - smoothstep(0.75, 1.0, p)) * (0.4 + 0.6 * fract(seed * 5.31));
  // keep the middle of the frame (the rider) clear
  alpha *= smoothstep(0.42, 0.75, rr);
  vL = vec3(position.x, position.y, alpha);
  gl_Position = alpha > 0.002 ? vec4(uCenter + q * vec2(1.0 / uAspect, 1.0), 0.0, 1.0) : vec4(2.0, 2.0, 2.0, 1.0);
}
`,nG=`
varying vec3 vL;
void main() {
  float across = 1.0 - abs(vL.x);
  // comet: needle-thin inner tail widening to a soft head
  float shape = smoothstep(0.0, 0.5, across - (1.0 - vL.y) * 0.7) * smoothstep(0.0, 0.25, vL.y) * (1.0 - smoothstep(0.9, 1.0, vL.y));
  float a = vL.z * shape;
  if (a < 0.003) discard;
  gl_FragColor = vec4(vec3(1.15, 1.12, 1.05), 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  gl_FragColor = vec4(gl_FragColor.rgb * a, a * 0.35);
}
`;function gK(){let D=null,$=null,Y=null,X=null,N=null,K=null,M=null,J=new Float32Array(0),L=0,E=0,U=-1,W=0,G=t7(1),C=0,O=!0,R=1,Q=1,Z=0,q=0,F={rail:0,nose:0,tail:0,lip:0,drip:0,curtain:0,sandKick:0,heroWash:0,heroLip:0},B=0,V=0,A=!1,H=[],P=[0,0,0,0,0,0,0,0],w={height:0,normal:{x:0,y:1,z:0},velocity:{x:0,y:0,z:0},foam:0,breaking:0,depth:0,wetness:0,seabed:0},j={waveId:-1,strength:0,whitewash:0,pos:{x:0,y:0,z:0},vel:{x:0,y:0,z:0},crestZ:0,height:0,speed:0,sinceBreak:-1000},I=new c,T=new C7(0,0.12),_=(s,K6)=>s+(K6-s)*G(),k=(s,K6)=>{F[s]+=K6;let y=Math.floor(F[s]);return F[s]-=y,y},z=(s)=>{let K6=s*R,y=Math.floor(K6);return y+(G()<K6-y?1:0)};function f(s,K6,y,Z6,F6,h6,D6,P6,H6,u6,j6,v,S,t){if(L===0)return;let U6=E;E=(E+1)%L;let L6=U6*q5;if(J[L6]=y,J[L6+1]=Z6,J[L6+2]=F6,J[L6+3]=h6,J[L6+4]=D6,J[L6+5]=P6,J[L6+6]=H6,J[L6+7]=u6,J[L6+8]=j6*Q,J[L6+9]=(K6+G()*0.998)*0.5,J[L6+10]=s,J[L6+11]=S,J[L6+12]=t,J[L6+13]=v,U<0)U=U6;W++}let p=(s,K6,y,Z6,F6,h6,D6,P6=1)=>f(j2,0,s,K6,y,Z6,F6,h6,D6,_(0.55,1.15),_(0.008,0.02)*P6,_(0.8,1),_(0.25,0.7),1),a=(s,K6,y,Z6,F6,h6,D6,P6=1)=>f(j2,1,s,K6,y,Z6,F6,h6,D6,_(0.5,1),_(0.07,0.15)*P6,_(0.75,1),_(0.5,1.1),1),g=(s,K6,y,Z6,F6,h6,D6,P6=1)=>f(bK,G()<0.5?0:1,s,K6,y,Z6,F6,h6,D6,_(0.3,0.55),_(0.05,0.1)*P6,_(0.6,0.85),_(0.9,1.8),1),i=(s,K6,y,Z6,F6,h6,D6,P6=1)=>f(v4,G()<0.5?0:1,s,K6,y,Z6,F6,h6,D6,_(0.4,0.75),_(0.09,0.2)*P6,_(0.7,0.95),_(0.6,1.3),1),d=(s,K6,y,Z6,F6,h6,D6,P6=1,H6=1)=>f(XX,G()<0.5?0:1,s,K6,y,Z6,F6,h6,D6,_(0.9,1.9),_(0.22,0.5)*P6,_(0.16,0.3)*H6,_(1.6,2.8),_(0.03,0.12));function u(s,K6,y,Z6,F6,h6){let D6=T6(y,0.05,1.5),P6=z(h6*D6);for(let H6=0;H6<P6;H6++){let u6=G()*Math.PI*2,j6=Math.sqrt(G())*Z6,v=_(0.4,1.25),S=K6.x*_(0.5,1.1)+Math.cos(u6)*j6,t=K6.z*_(0.5,1.1)+Math.sin(u6)*j6,U6=Math.max(K6.y,0.6)*v+G()*Z6*0.5,L6=s.x+Math.cos(u6)*G()*0.22,I6=s.z+Math.sin(u6)*G()*0.22,V6=s.y+0.03+G()*0.06,J6=G();if(J6<0.46)p(L6,V6,I6,S*1.15,U6*1.2,t*1.15,F6);else if(J6<0.68)a(L6,V6,I6,S,U6,t,F6,0.8+0.5*D6);else if(J6<0.86)i(L6,V6,I6,S*0.9,U6*0.9,t*0.9,F6,0.7+0.6*D6);else if(J6<0.95)g(L6,V6,I6,S*0.6,U6*0.6,t*0.6,F6,0.7+0.6*D6);else d(L6,V6+0.1,I6,S*0.3,U6*0.35,t*0.3,F6,0.7+0.8*D6)}}function b(s,K6,y,Z6){let F6=T6(y,0.1,1.2),h6=z(220*F6);for(let D6=0;D6<h6;D6++){let P6=G()*Math.PI*2,H6=Math.cos(P6),u6=Math.sin(P6),j6=_(1.6,5.2)*(0.5+0.7*F6),v=_(1,4.4)*(0.5+0.7*F6),S=_(0.25,0.6),t=s.x+H6*S,U6=s.z+u6*S*1.6,L6=s.y+0.03,I6=H6*j6+K6.x*0.5,V6=u6*j6+K6.z*0.5,J6=G();if(J6<0.42)p(t,L6,U6,I6*1.2,v*1.25,V6*1.2,Z6,1.1);else if(J6<0.72)a(t,L6,U6,I6,v,V6,Z6,1.2);else if(J6<0.86)i(t,L6,U6,I6,v*0.9,V6,Z6,0.8+0.3*F6);else if(J6<0.95)g(t,L6,U6,I6*0.6,v*0.6,V6*0.6,Z6,1.2);else d(t,L6+0.15,U6,I6*0.35,v*0.3,V6*0.35,Z6,1.2+F6)}}function n(s,K6,y){let Z6=z(420);for(let F6=0;F6<Z6;F6++){let h6=G()*Math.PI*2,D6=_(0.25,1.45),P6=_(2,7.5),H6=Math.cos(D6)*P6,u6=Math.sin(D6)*P6,j6=Math.cos(h6)*H6+K6.x*0.6,v=Math.sin(h6)*H6+K6.z*0.6,S=s.x+Math.cos(h6)*G()*0.4,t=s.z+Math.sin(h6)*G()*0.4,U6=s.y+0.05+G()*0.2,L6=G();if(L6<0.4)p(S,U6,t,j6*1.15,u6*1.15,v*1.15,y,1.2);else if(L6<0.6)a(S,U6,t,j6,u6,v,y,1.4);else if(L6<0.82)i(S,U6,t,j6,u6,v,y,1.5);else if(L6<0.93)g(S,U6,t,j6*0.6,u6*0.7,v*0.6,y,1.5);else d(S,U6+0.2,t,j6*0.3,u6*0.3,v*0.3,y,2.2,1.2)}}function x(s,K6,y,Z6){let F6=T6(y,0.1,1.5),h6=z(26*F6);for(let P6=0;P6<h6;P6++){let H6=G()*Math.PI*2,u6=_(0.2,1.3),j6=Math.cos(H6)*u6+K6.x,v=Math.sin(H6)*u6+K6.z,S=_(0.6,2.4)*(0.6+0.4*F6)+K6.y;f(hK,1,s.x+Math.cos(H6)*0.06,s.y+0.03,s.z+Math.sin(H6)*0.06,j6,S,v,Z6,_(0.35,0.7),_(0.07,0.15),_(0.8,1),_(0.8,1.6),1)}let D6=z(9*F6);for(let P6=0;P6<D6;P6++)f(pG,G()<0.5?0:1,s.x+_(-0.1,0.1),s.y+0.08,s.z+_(-0.1,0.1),K6.x*0.4+_(-0.3,0.3),_(0.2,0.7),K6.z*0.4+_(-0.3,0.3),Z6,_(0.7,1.3),_(0.24,0.44),_(0.26,0.42),2.5,0.05)}function G6(s,K6){if(!$)return;let y=K6.intensity??1,Z6=K6.count??24,F6=K6.vel??{x:0,y:1.5,z:0},h6=K6.spread??2;if(s==="sand")x(K6.pos,{x:F6.x,y:0,z:F6.z},y*(Z6/16),C);else if(s==="mist"){let D6=z(Z6*y*0.5);for(let P6=0;P6<D6;P6++)d(K6.pos.x+_(-0.3,0.3),K6.pos.y+_(0,0.3),K6.pos.z+_(-0.3,0.3),F6.x+_(-1,1)*h6*0.3,F6.y*_(0.3,1),F6.z+_(-1,1)*h6*0.3,C,1+y)}else if(s==="wake")u(K6.pos,{x:F6.x,y:Math.min(F6.y,1),z:F6.z},y,h6*0.5,C,Z6);else u(K6.pos,F6,y,h6,C,Z6)}function A6(s,K6,y,Z6,F6){let h6=D,D6=s.board,P6=y-K6;if(D6.attach==="held"||P6<=0)return;let H6=D6.speed,u6=Math.sin(D6.yaw),j6=Math.cos(D6.yaw),v=u6,S=j6,t=j6,U6=-u6,L6=D6.pos.x,I6=D6.pos.y,V6=D6.pos.z;if(F6>0){if(L6-=D6.vel.x*F6,V6-=D6.vel.z*F6,!D6.airborne)I6+=h6.water.heightAt(L6,V6,Z6)-h6.water.heightAt(D6.pos.x,D6.pos.z,Z6+F6)}if(D6.airborne){let F7=D6.airTime-F6;if(F7>0&&F7<0.55){let A7=(1-F7/0.55)*T6(H6/8,0.3,1.2),G7=I6,P7=k("drip",260*A7*P6*R);for(let i6=0;i6<P7;i6++){let H7=G(),T7=K6+P6*H7,I7=_(-0.6,0.3),z7=L6+v*I7*x5*0.5+t*_(-0.22,0.22)-D6.vel.x*(y-T7),o7=V6+S*I7*x5*0.5+U6*_(-0.22,0.22)-D6.vel.z*(y-T7),X3=D6.vel.x*_(0.55,0.95)+_(-0.6,0.6),E3=D6.vel.z*_(0.55,0.95)+_(-0.6,0.6),i3=D6.vel.y*_(0.2,0.8)+_(-0.5,0.6);if(G()<0.7)p(z7,G7-0.05,o7,X3,i3,E3,T7);else a(z7,G7-0.05,o7,X3,i3,E3,T7,0.8)}}return}if(H6<1.2)return;let J6=D6.depth,o=D6.attach==="ridden",Q6=s6(0,0.012,J6),m=0.6+0.4*s6(0.02,0.25,J6),M6=s6(1.5,9.5,H6)*(o?1:0.5);if(Q6<0.05){h6.water.sample(L6,V6,Z6,w);let F7=k("sandKick",70*M6*P6*R);for(let A7=0;A7<F7;A7++){let G7=G(),P7=K6+P6*G7,i6=G()<0.5?-1:1,H7=L6+t*i6*0.22+v*_(-0.5,0.4)-D6.vel.x*(y-P7),T7=V6+U6*i6*0.22+S*_(-0.5,0.4)-D6.vel.z*(y-P7),I7=_(0.3,1.4);f(hK,1,H7,I6+0.02,T7,t*i6*I7+D6.vel.x*0.25,_(0.4,1.6),U6*i6*I7+D6.vel.z*0.25,P7,_(0.3,0.6),_(0.03,0.07),_(0.6,0.9)*(1-w.wetness*0.5),1.2,1)}return}let Y6=T6(D6.edge,-1,1),X6=Math.abs(Y6),w6=M6*Q6*m;if(w6<=0.01)return;h6.water.sample(L6,V6,Z6,w);let v6=w.normal.x,p6=w.normal.y,l6=w.normal.z,x6=v*v6+S*l6,e=v-v6*x6,f6=-p6*x6,W6=S-l6*x6,z6=Math.hypot(e,f6,W6)||1;e/=z6,f6/=z6,W6/=z6,x6=t*v6+U6*l6;let S6=t-v6*x6,d6=-p6*x6,t6=U6-l6*x6;z6=Math.hypot(S6,d6,t6)||1,S6/=z6,d6/=z6,t6/=z6;let L7=0.35+0.065*H6,_7=k("rail",900*w6*(1+1.2*X6)*P6*R);for(let F7=0;F7<_7;F7++){let A7=K6+P6*G(),G7=G()<0.5?-1:1;if(G()<X6*0.8)G7=Y6>0?-1:1;let P7=(Y6>0?-1:1)===G7,i6=P7?1+0.6*X6:1-0.45*X6,H7=w7(-0.3,0.4,G())*x5,T7=y-A7,I7=G7*(YX+G()*0.05),z7=L6+e*H7+S6*I7+v6*0.03-D6.vel.x*T7,o7=V6+W6*H7+t6*I7+l6*0.03-D6.vel.z*T7,X3=I6+f6*H7+d6*I7+0.02+G()*0.03,E3=G(),i3=_(0.28,0.5+0.4*E3)*(P7?1+0.35*X6:1),A0=(2+3.2*E3)*L7*i6*(0.6+0.4*m),h=A0*Math.cos(i3),N6=A0*Math.sin(i3)*(P7?1+0.35*X6:1),k6=H6*_(0.3,0.6),B6=e*k6+S6*G7*h+v6*N6,C6=f6*k6+d6*G7*h+p6*N6,o6=W6*k6+t6*G7*h+l6*N6,$7=G(),a6=(0.75+0.04*H6)*(0.85+0.25*i6);if(E3>0.62&&$7<0.75)if($7<0.5)p(z7,X3,o7,B6*1.1,C6*1.3,o6*1.1,A7);else a(z7,X3,o7,B6,C6*1.15,o6,A7,a6*0.8);else if($7<0.3)a(z7,X3,o7,B6,C6,o6,A7,a6*0.8);else if($7<0.86)i(z7,X3,o7,B6,C6,o6,A7,a6);else if($7<0.95)g(z7,X3,o7,B6*0.8,C6*0.7,o6*0.8,A7,a6);else d(z7,X3+0.1,o7,B6*0.45,C6*0.4+0.3,o6*0.45,A7,0.7*a6,0.8)}let q7=k("nose",110*w6*s6(5,11,H6)*P6*R);for(let F7=0;F7<q7;F7++){let A7=K6+P6*G(),G7=y-A7,P7=_(-0.16,0.16),i6=L6+e*x5*0.46+S6*P7-D6.vel.x*G7,H7=V6+W6*x5*0.46+t6*P7-D6.vel.z*G7,T7=I6+f6*x5*0.46+0.02,I7=H6*_(0.7,1.05),z7=P7*_(5,12),o7=_(0.5,1.8),X3=e*I7+S6*z7+v6*o7,E3=f6*I7+p6*o7,i3=W6*I7+t6*z7+l6*o7;if(G()<0.65)p(i6,T7,H7,X3,E3,i3,A7,0.9);else a(i6,T7,H7,X3*0.9,E3*0.8,i3*0.9,A7,0.6)}let j7=k("tail",(40+90*X6)*w6*P6*R);for(let F7=0;F7<j7;F7++){let A7=K6+P6*G(),G7=y-A7,P7=_(-0.2,0.2),i6=L6-e*x5*0.5+S6*P7-D6.vel.x*G7,H7=V6-W6*x5*0.5+t6*P7-D6.vel.z*G7,T7=I6-f6*x5*0.5+0.03,I7=_(0.8,2.4)*L7*(1+0.6*X6),z7=H6*_(0.1,0.4);if(G()<0.4)d(i6,T7+0.1,H7,e*z7*0.5+_(-0.4,0.4),_(0.3,1),W6*z7*0.5+_(-0.4,0.4),A7,0.7+0.03*H6,0.7);else a(i6,T7,H7,e*z7+v6*I7+_(-0.6,0.6),f6*z7+p6*I7,W6*z7+l6*I7+_(-0.6,0.6),A7,0.8)}}function O6(s,K6){for(let y=H.length-1;y>=0;y--){let Z6=H[y],F6=Math.max(s,Z6.t0),h6=Math.min(K6,Z6.t0+Z6.dur);if(h6>F6){let D6=k("curtain",2300*Z6.strength*(h6-F6)*R),P6=Math.hypot(Z6.vx,Z6.vz)||1,H6=Z6.vx/P6,u6=Z6.vz/P6;for(let j6=0;j6<D6;j6++){let v=F6+(h6-F6)*G(),S=v-Z6.t0,t=1-S/Z6.dur,U6=_(-0.3,0.3),L6=Z6.px+Z6.vx*S-H6*0.5+-u6*U6,I6=Z6.pz+Z6.vz*S-u6*0.5+H6*U6,V6=Z6.py+Z6.vy*S-0.5*DX*S*S-0.08,J6=Z6.vy-DX*S,o=_(0.4,1),Q6=_(0.3,1.05),m=Z6.vx*o+-u6*_(-1.1,1.1)+_(-0.4,0.4),M6=Z6.vz*o+H6*_(-1.1,1.1)+_(-0.4,0.4),Y6=Math.max(J6,1.5)*Q6+_(-0.3,1.2),X6=G();if(X6<0.5)f(j2,0,L6,V6,I6,m,Y6,M6,v,_(0.9,1.7),_(0.008,0.022),_(0.8,1),_(0.3,0.8),1);else if(X6<0.8)f(j2,1,L6,V6,I6,m,Y6,M6,v,_(0.8,1.5),_(0.08,0.17),_(0.7,0.95),_(0.6,1.2),1);else if(X6<0.93)f(v4,G()<0.5?0:1,L6,V6,I6,m,Y6*0.95,M6,v,_(0.6,1.1),_(0.1,0.2)*(0.6+0.6*t),_(0.6,0.9),_(0.7,1.3),1);else if(X6<0.97)g(L6,V6,I6,m*0.7,Y6*0.6,M6*0.7,v,1.3);else d(L6,V6,I6,m*0.4,Y6*0.35,M6*0.4,v,1.6,1.1)}}if(K6>Z6.t0+Z6.dur)H.splice(y,1)}}function b6(s,K6,y,Z6,F6,h6,D6=0){let P6=D.water,H6=P6.lipAt(s,K6,Z6,j);if(!H6)return;let u6=Math.hypot(H6.pos.x-F6,H6.pos.z-h6),j6=1+u6*0.03,v=T6(H6.height,0.15,2.5),S=H6.strength;if(S>0.04){let L6=1+Math.floor(G()*2.4*S+0.5);for(let I6=0;I6<L6;I6++){let V6=H6.pos.x+_(-0.6,0.6),J6=H6.pos.y+_(0,0.25)*v,o=H6.pos.z+_(-0.3,0.3),Q6=_(0.5,1.05),m=_(-0.9,0.9),M6=H6.vel.z*Q6+_(-0.6,0.6),Y6=_(0.4,2.4)*(0.45+0.4*v)*(0.4+0.6*S),X6=G();if(X6<0.34+0.14*D6)f(XX,G()<0.5?0:1,V6,J6+0.15,o,m*0.5,Y6*0.5+0.4+0.5*D6,M6*0.4,y,_(1.2,2.4)*(1+0.25*D6),_(0.3,0.6)*v*j6*(1+1.5*D6),_(0.24,0.4)*S*(1+0.35*D6),_(1.4,2.4),_(0.02,0.1));else if(X6<(u6>22?0.85:0.6))f(j2,1,V6,J6,o,m,Y6,M6,y,_(0.7,1.3),_(0.07,0.13)*j6,_(0.65,0.9),_(0.6,1.2),1);else if(X6<0.85)f(v4,G()<0.5?0:1,V6,J6,o,m,Y6*0.8,M6,y,_(0.5,0.95),_(0.08,0.15)*(0.6+0.4*v)*j6,_(0.6,0.9),_(0.8,1.4),1);else f(j2,0,V6,J6,o,m*1.3,Y6*1.25,M6,y,_(0.7,1.3),_(0.016,0.034)*j6,_(0.7,1),_(0.3,0.7),1)}}let t=1-0.7*s6(2,7,H6.sinceBreak),U6=H6.whitewash*t*s6(0.12,0.55,v);if(U6>0.05&&G()<U6+0.15){let L6=H6.crestZ-_(-0.3,1)*(0.5+v),I6=K6+_(-0.5,0.5),V6=P6.heightAt(I6,L6,Z6)+0.06,J6=-H6.speed*_(0.4,0.95),o=G();if(o<0.42)f(XX,G()<0.5?0:1,I6,V6+0.2*v,L6,_(-0.4,0.4),_(0.4,1.7)+0.4*D6,J6*0.45,y,_(1.4,2.8),_(0.32,0.62)*v*j6*(1+1.4*D6),_(0.22,0.38)*U6*(1+0.35*D6),_(1.5,2.5),_(0.01,0.06));else if(o<(u6>22?0.9:0.75))f(j2,1,I6,V6,L6,_(-1,1),_(1.2,4)*(0.45+0.5*v),J6+_(-1,1),y,_(0.5,1),_(0.07,0.13)*j6,_(0.6,0.88),_(0.7,1.3),1);else if(o<0.9)f(v4,G()<0.5?0:1,I6,V6,L6,_(-0.8,0.8),_(1.2,3.4)*(0.45+0.5*v),J6+_(-0.6,0.6),y,_(0.45,0.85),_(0.08,0.14)*(0.6+0.4*v)*j6,_(0.55,0.85),_(0.9,1.5),1);else f(bK,G()<0.5?0:1,I6,V6,L6,_(-0.8,0.8),_(0.8,2.6)*(0.5+0.5*v),J6+_(-0.6,0.6),y,_(0.4,0.8),_(0.09,0.17)*(0.6+0.4*v)*j6,_(0.5,0.8),_(1,1.8),1)}}function _6(s,K6,y){let Z6=D,F6=Z6.water;if(!F6.lipAt)return;let h6=K6-s,D6=Z6.camera;D6.getWorldDirection(I);let P6=D6.position.x,H6=D6.position.z,u6=Math.abs(I.z)<=0.25,j6=u6?0:T6(I.x/I.z,-2.5,2.5),v=F6.wavesAt?F6.wavesAt(P6,y):F6.waves(y);for(let S=0;S<v.length&&S<P.length;S++){let t=v[S],U6=t.crestZ-H6,L6=u6?Math.abs(U6)-30:U6*(I.z>=0?1:-1);if(L6<=-30||L6>=170)continue;let I6=t.breakXMin??-1e4,V6=t.breakXMax??1e4;if(I6>V6&&t.breaking<0.05)continue;let J6=Math.max(Math.abs(U6),4),o=u6?55:Math.min(40+J6*0.7,100),Q6=u6?P6+(I.x>=0?40:-40):P6+j6*U6,m=Math.max(I6,Q6-o),M6=Math.min(V6,Q6+o),Y6=1/(1+J6*0.012);if(M6>m){P[S]+=Math.min((M6-m)*5.5*Y6,360)*h6*R;let v6=Math.floor(P[S]);P[S]-=v6;while(v6-- >0)b6(t.id,_(m,M6),s+h6*G(),y,P6,H6)}for(let v6=0;v6<2;v6++){let p6=I6>V6?t.peakX??Q6:v6===0?I6:V6;if(Math.abs(p6)>5000||p6<Q6-o-8||p6>Q6+o+8)continue;let l6=k("lip",110*Y6*h6*R);while(l6-- >0)b6(t.id,p6+_(-9,9),s+h6*G(),y,P6,H6);if(I6>V6)break}let X6=B,w6=V;if(Math.abs(t.crestZ-w6)<34&&A){let v6=Math.max(I6,X6-18),p6=Math.min(V6,X6+18);if(p6>v6){let l6=k("heroWash",(p6-v6)*13*h6*R);while(l6-- >0)b6(t.id,_(v6,p6),s+h6*G(),y,P6,H6,1)}for(let l6=0;l6<2;l6++){let x6=I6>V6?t.peakX??X6:l6===0?I6:V6;if(Math.abs(x6-X6)>24)continue;let e=k("heroLip",170*h6*R),f6=I6>V6?0:l6===0?-1:1;while(e-- >0)b6(t.id,x6+f6*1.5+_(-3.5,3.5),s+h6*G(),y,P6,H6,1);if(I6>V6)break}}}}function c6(s,K6,y,Z6,F6){let h6=D,D6=K6.board;switch(s.type){case"splash":{let P6=Z6?0.16:0,H6={x:s.pos.x,y:s.pos.y,z:s.pos.z};if(Z6&&s.kind!=="lip")H6.x-=D6.vel.x*P6,H6.z-=D6.vel.z*P6;if(s.kind==="lip"){if(Z6&&D6.airborne)P6=Math.max(D6.airTime,0.05);let u6=C-P6;u(H6,{x:s.vel.x,y:s.vel.y*1.1+1,z:s.vel.z},s.intensity,1.8,u6,70)}else if(s.kind==="land")b(H6,s.vel,s.intensity,C-P6);else if(s.kind==="wipeout")n(H6,s.vel,C-P6);else if(s.kind==="rail")u(H6,s.vel,s.intensity,1.2,C-P6,60);else if(h6.water.sample(H6.x,H6.z,y,w),w.depth>0.004)H6.y=Math.max(H6.y,w.height),u(H6,s.vel,s.intensity,1.2+1.6*s.intensity,C-P6,80);else x(H6,{x:s.vel.x*0.2,y:0,z:s.vel.z*0.2},s.intensity,C-P6);break}case"launch":{let P6=C,H6=s.vel.y;if(Z6&&D6.airborne&&D6.airTime>0.02)P6=C-D6.airTime,H6=(D6.pos.y-s.pos.y)/D6.airTime+0.5*DX*D6.airTime;let u6=Math.hypot(s.vel.x,s.vel.z);H.push({t0:P6,dur:0.34,px:s.pos.x,py:s.pos.y,pz:s.pos.z,vx:s.vel.x,vy:Math.max(H6,2),vz:s.vel.z,strength:T6(0.35+u6/14+H6/12,0.3,1.3)});break}case"wipeout":{let P6=!1;for(let H6 of F6)if(H6.type==="splash"&&H6.kind==="wipeout")P6=!0;if(!P6)n({x:s.pos.x,y:h6.water.heightAt(s.pos.x,s.pos.z,y),z:s.pos.z},{x:D6.vel.x*0.4,y:0,z:D6.vel.z*0.4},C-(Z6?0.22:0));break}case"pump":if(s.down&&!D6.airborne&&D6.depth>0.005&&D6.attach==="ridden"){let P6=Math.sin(D6.yaw),H6=Math.cos(D6.yaw),u6=T6(D6.speed/10,0.3,1);for(let j6 of[-1,1])u({x:D6.pos.x+H6*j6*0.25+P6*0.3,y:D6.pos.y,z:D6.pos.z-P6*j6*0.25+H6*0.3},{x:H6*j6*2.2+D6.vel.x*0.3,y:1.8,z:-P6*j6*2.2+D6.vel.z*0.3},0.55*u6,1,C,60)}break;case"judgement":{if(s.what!=="mount"||D6.depth<=0.004)break;let P6=Math.sin(D6.yaw),H6=Math.cos(D6.yaw),u6=T6(D6.speed/9,0.5,1.2)*(s.grade==="perfect"?1:s.grade==="good"?0.85:0.7),j6=C-(Z6?0.12:0),v=z(150*u6);for(let S=0;S<v;S++){let t=S&1?1:-1,U6=G(),L6=_(-0.45,0.5),I6=D6.pos.x+H6*t*(YX+0.04)+P6*L6,V6=D6.pos.z-P6*t*(YX+0.04)+H6*L6,J6=_(0.3,0.75),o=(2.4+3.4*U6)*u6,Q6=o*Math.cos(J6),m=o*Math.sin(J6),M6=D6.speed*_(0.35,0.7),Y6=H6*t*Q6+P6*M6,X6=-P6*t*Q6+H6*M6,w6=G();if(w6<0.45)i(I6,D6.pos.y+0.02,V6,Y6,m,X6,j6,1.25);else if(w6<0.75)a(I6,D6.pos.y+0.02,V6,Y6,m*1.1,X6,j6,1);else if(w6<0.92)p(I6,D6.pos.y+0.02,V6,Y6*1.15,m*1.3,X6*1.15,j6);else d(I6,D6.pos.y+0.12,V6,Y6*0.4,m*0.4+0.3,X6*0.4,j6,0.9,0.9)}break}case"footstep":{if(h6.water.sample(s.pos.x,s.pos.z,y,w),w.depth<=0.01)x({x:s.pos.x,y:w.seabed,z:s.pos.z},{x:0,y:0,z:-0.6},0.9*(1-0.6*w.wetness),C);break}case"waveBreak":{let P6=T6(s.size/1.4,0.3,1.5),H6=z(50*P6);for(let u6=0;u6<H6;u6++){let j6=s.pos.x+_(-4,4),v=s.pos.z+_(-0.6,0.6);if(G()<0.5)d(j6,s.pos.y+0.2,v,_(-0.5,0.5),_(0.8,2.6),_(-2.5,-0.5),C,2.4*P6,1.1);else a(j6,s.pos.y,v,_(-1.2,1.2),_(1.5,4.5)*P6,_(-3.5,-1),C,1.5)}break}default:break}}function y6(){for(let s=0;s<L;s++)J[s*q5+7]=0;if(E=0,C=0,H.length=0,F.rail=F.nose=F.tail=F.lip=F.drip=F.curtain=F.sandKick=0,P.fill(0),D)G=t7(D.seed*31+7);if(M)M.clearUpdateRanges(),M.needsUpdate=!0;U=-1,W=0}function m6(){if(!M||W===0)return;if(W>=L)M.clearUpdateRanges();else if(U+W<=L)M.addUpdateRange(U*q5,W*q5);else M.addUpdateRange(U*q5,(L-U)*q5),M.addUpdateRange(0,(U+W-L)*q5);M.needsUpdate=!0,U=-1,W=0}function g6(s){let K6=T6(s.maxParticles/3000,0.05,2);R=Math.pow(K6,0.72),Q=T6(Math.pow(K6,-0.22),1,1.5)}function l(s){L=Math.max(64,Math.floor(s.quality.maxParticles)),J=new Float32Array(L*q5),g6(s.quality);let K6=new E4;K6.setAttribute("position",new S7([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),K6.setIndex([0,1,2,0,2,3]),M=new G4(J,q5,1),K6.setAttribute("aPos",new t5(M,3,0)),K6.setAttribute("aVel",new t5(M,3,3)),K6.setAttribute("aTime",new t5(M,4,6)),K6.setAttribute("aKind",new t5(M,4,10)),K6.instanceCount=L,K??=uG(),X=new D3({vertexShader:`${s.water.shader.glsl}
${s.sky.glsl}
${lG}`,fragmentShader:dG,uniforms:{...s.water.shader.uniforms,...s.sky.uniforms,uAtlas:{value:K},uNow:{value:0},uWind:{value:new c($X.x,$X.y,$X.z)},uPixel:{value:0.001},uGlintColor:{value:new c(2.6,2.1,1.5)}},transparent:!0,depthWrite:!1,depthTest:!0,blending:z5,blendSrc:D5,blendDst:S5,blendSrcAlpha:D5,blendDstAlpha:S5}),$=new g7(K6,X),$.frustumCulled=!1,$.renderOrder=6,$.name="particles",s.scene.add($)}function $6(s){let y=t7(4242),Z6=[],F6=[],h6=[];for(let P6=0;P6<72;P6++){let H6=(P6+y()*0.9)/72*Math.PI*2,u6=y(),j6=0.16+y()*0.3,v=0.0035+y()*0.0045,S=[[-1,0],[1,0],[1,1],[-1,1]];for(let[U6,L6]of S)Z6.push(U6,L6,0),F6.push(H6,u6,j6,v);let t=P6*4;h6.push(t,t+1,t+2,t,t+2,t+3)}let D6=new l7;D6.setAttribute("position",new S7(Z6,3)),D6.setAttribute("aLine",new S7(F6,4)),D6.setIndex(h6),N=new D3({vertexShader:cG,fragmentShader:nG,uniforms:{uCenter:{value:new C7(0,0.12)},uAspect:{value:1.7777777777777777},uTime:{value:0},uIntensity:{value:0}},transparent:!0,depthWrite:!1,depthTest:!1,blending:z5,blendSrc:D5,blendDst:S5,blendSrcAlpha:D5,blendDstAlpha:S5}),Y=new g7(D6,N),Y.frustumCulled=!1,Y.renderOrder=50,Y.name="speedLines",Y.visible=!1,s.scene.add(Y)}function E6(){if(D){if($)D.scene.remove($);if(Y)D.scene.remove(Y)}$?.geometry.dispose(),X?.dispose(),Y?.geometry.dispose(),N?.dispose(),$=null,Y=null,X=null,N=null,M=null}function r(s,K6){C=3.4;let F6=Math.round(72);for(let h6=F6;h6>0;h6--){let D6=(h6-1)*0.03333333333333333,P6=C-h6*0.03333333333333333,H6=C-D6;if(_6(P6,H6,K6-D6),D6<1.5)A6(s,P6,H6,K6-D6,D6)}}function q6(s,K6){if(!Y||!N||!D)return;let y=s.board,Z6=s.run.phase,F6=0;if((Z6==="skim"||Z6==="wave"||Z6==="air"||Z6==="mount")&&y.attach==="ridden"){let u6=T6((s.score.multiplier-1+s.score.flow)/3,0,1),j6=y.vel.z<-1?s6(4,16,y.pos.z):1;F6=s6(8.5,12,y.speed)*(0.5+0.5*u6)*j6}if(F6=Math.max(F6,Z),K6.frozen||O)q=F6;else q+=(F6-q)*(1-Math.exp(-K6.dt*5));let h6=N.uniforms;h6.uIntensity.value=q,h6.uTime.value=K6.time,h6.uAspect.value=K6.width/Math.max(K6.height,1);let D6=Math.hypot(y.vel.x,y.vel.z),P6=0,H6=0.12;if(D6>1){if(I.set(y.pos.x+y.vel.x/D6*300,y.pos.y+2,y.pos.z+y.vel.z/D6*300).project(D.camera),I.z<1&&Number.isFinite(I.x)&&Number.isFinite(I.y))P6=T6(I.x,-0.45,0.45),H6=T6(I.y,-0.2,0.4)}if(K6.frozen||K6.dt<=0)T.set(P6,H6);else T.lerp(R6.set(P6,H6),1-Math.exp(-K6.dt*4));h6.uCenter.value.copy(T),Y.visible=q>0.01}let R6=new C7;return{name:"particles",init(s){D=s,l(s),$6(s),y6(),O=!0},emit:G6,setSpeedLines(s){Z=T6(s,0,1)},update(s,K6){if(!$||!X||!D)return;let y=!1;for(let P6 of K6.events)if(P6.type==="reset")y=!0;if(y)y6(),O=!0;let Z6=O;if(B=s.rider.pos.x,V=s.rider.pos.z,A=s.run.phase!=="summary",O)O=!1,r(s,K6.time);else if(!K6.frozen&&K6.dt>0){let P6=C;C+=K6.dt,_6(P6,C,K6.time),A6(s,P6,C,K6.time,0)}if(Z6||!K6.frozen){for(let P6 of K6.events)c6(P6,s,K6.time,Z6,K6.events);O6(Z6?-1:C-K6.dt,C)}m6();let h6=X.uniforms;h6.uNow.value=C;let D6=D.camera.fov*Math.PI/180;h6.uPixel.value=2*Math.tan(D6/2)/Math.max(K6.height*K6.dpr,1),q6(s,K6)},onQualityChange(s){if(!D)return;if(Math.floor(s.maxParticles)!==L){let K6=D;if($)K6.scene.remove($);$?.geometry.dispose(),X?.dispose(),L=Math.max(64,Math.floor(s.maxParticles)),J=new Float32Array(L*q5),l({...K6,quality:s}),y6(),O=!0}g6(s)},onContextRestored(){if(M)M.clearUpdateRanges(),M.needsUpdate=!0;if(K)K.needsUpdate=!0},dispose(){E6(),K?.dispose(),K=null,D=null}}}var V7={hips:0,spine:1,chest:2,neck:3,head:4,clavL:5,armL:6,foreL:7,handL:8,clavR:9,armR:10,foreR:11,handR:12,thighL:13,shinL:14,footL:15,thighR:16,shinR:17,footR:18,kneeL:19,kneeR:20,elbowL:21,elbowR:22},mK=23,h2=9*Math.PI/180,M2=40*Math.PI/180,r6={hipsY:0.97,spineUp:0.1,chestUp:0.15,neckUp:0.27,headUp:0.08,clavX:0.03,clavUp:0.19,shoulderX:0.168,shoulderUp:0.015,upperArm:0.285,foreArm:0.255,hand:0.1,hipX:0.092,hipDown:0.04,thigh:0.44,shin:0.415,ankleH:0.075,footFwd:0.2,footBack:0.06,armRestDir:(D)=>new c(D*Math.sin(M2),-Math.cos(M2),0)};function lK(){let D=[],$=new c(0,r6.hipsY,0),Y=$.clone().add(new c(0,r6.spineUp,0)),X=Y.clone().add(new c(0,r6.chestUp,0)),N=X.clone().add(new c(0,r6.neckUp,0)),K=N.clone().add(new c(0,r6.headUp,0));D[V7.hips]=$,D[V7.spine]=Y,D[V7.chest]=X,D[V7.neck]=N,D[V7.head]=K;for(let M of[1,-1]){let J=M>0?0:4,L=X.clone().add(new c(M*r6.clavX,r6.clavUp,0)),E=L.clone().add(new c(M*r6.shoulderX,r6.shoulderUp,0)),U=r6.armRestDir(M),W=E.clone().addScaledVector(U,r6.upperArm),G=W.clone().addScaledVector(U,r6.foreArm);D[V7.clavL+J]=L,D[V7.armL+J]=E,D[V7.foreL+J]=W,D[V7.handL+J]=G;let C=M>0?0:3,O=new c(M*r6.hipX,r6.hipsY-r6.hipDown,0);D[V7.thighL+C]=O,D[V7.shinL+C]=new c(O.x,O.y-r6.thigh,0),D[V7.footL+C]=new c(O.x,O.y-r6.thigh-r6.shin,0),D[V7.kneeL+(M>0?0:1)]=D[V7.shinL+C].clone(),D[V7.elbowL+(M>0?0:1)]=W.clone()}return D}function b4(D,$){let Y=$*r6.hipX,X=r6.hipsY-r6.hipDown,N=Math.cos($*h2),K=Math.sin($*h2),M=D.x-Y,J=D.y-X;return D.set(Y+M*N-J*K,X+M*K+J*N,D.z)}var dK=[[V7.thighL,V7.shinL,V7.footL,V7.kneeL],[V7.thighR,V7.shinR,V7.footR,V7.kneeR]];function cK(){let D=lK();return dK.forEach(($,Y)=>$.forEach((X)=>b4(D[X],Y===0?1:-1))),D}class nK{pos=[];col=[];mat=[];si=[];sw=[];idx=[];vert(D,$,Y,X){let N=this.pos.length/3;this.pos.push(D.x,D.y,D.z),this.col.push($.r,$.g,$.b),this.mat.push(Y);let K=X[1]??1,M=X[3]??0,J=K+M||1;return this.si.push(X[0]??0,X[2]??0,X[4]??0,X[6]??0),this.sw.push(K/J,M/J,0,0),N}loft(D,$,Y,X,N,K){let M=X.length,J=this.pos.length/3,L=new c;for(let Z of Y){let q=2/(Z.n??2);for(let F of X){let B=Math.cos(F),V=Math.sin(F),A=Math.sign(B)*Math.pow(Math.abs(B),q)*Z.ru,H=Math.sign(V)*Math.pow(Math.abs(V),q)*(V>=0?Z.rv:Z.rvb??Z.rv);if(Z.f){let P=Z.f(F,A,H);A+=P[0],H+=P[1]}L.copy(Z.c).addScaledVector(D,A).addScaledVector($,H),this.vert(L,Z.colf?Z.colf(F):Z.col,Z.mat,Z.w)}}let E=(Z)=>new c(this.pos[Z*3],this.pos[Z*3+1],this.pos[Z*3+2]),U=E(J),W=E(J+1),G=E(J+M),O=W.clone().sub(U).cross(G.clone().sub(U)).dot(U.clone().sub(Y[0].c))<0,R=(Z,q,F)=>O?this.idx.push(Z,F,q):this.idx.push(Z,q,F);for(let Z=0;Z<Y.length-1;Z++)for(let q=0;q<M;q++){let F=(q+1)%M,B=J+Z*M+q,V=J+Z*M+F,A=B+M,H=V+M;R(B,V,A),R(V,H,A)}let Q=(Z,q,F,B)=>{let V=Y[Z],A=V.c.clone().sub(Y[q].c).normalize(),H=this.vert(V.c.clone().addScaledVector(A,F),V.col,V.mat,V.w),P=J+Z*M;for(let w=0;w<M;w++){let j=(w+1)%M;if(B)R(P+j,P+w,H);else R(P+w,P+j,H)}};if(N!==null)Q(0,1,N,!0);if(K!==null)Q(Y.length-1,Y.length-2,K,!1)}build(){let D=new l7;return D.setAttribute("position",new S7(this.pos,3)),D.setAttribute("color",new S7(this.col,3)),D.setAttribute("aMat",new S7(this.mat,1)),D.setAttribute("skinIndex",new E0(this.si,4)),D.setAttribute("skinWeight",new S7(this.sw,4)),D.setIndex(this.idx),D.computeVertexNormals(),MX(D),D}}function MX(D,$=0.0002){let Y=D.getAttribute("position"),X=D.getAttribute("normal"),N=new Map,K=1/$;for(let J=0;J<Y.count;J++){let L=`${Math.round(Y.getX(J)*K)},${Math.round(Y.getY(J)*K)},${Math.round(Y.getZ(J)*K)}`,E=N.get(L);if(E)E.push(J);else N.set(L,[J])}let M=new c;for(let J of N.values()){if(J.length<2)continue;M.set(0,0,0);for(let L of J)M.x+=X.getX(L),M.y+=X.getY(L),M.z+=X.getZ(L);if(M.lengthSq()<0.000000000001)continue;M.normalize();for(let L of J)X.setXYZ(L,M.x,M.y,M.z)}X.needsUpdate=!0}var O0=(D)=>Array.from({length:D},($,Y)=>Y/D*Math.PI*2),q0=(D,$,Y)=>{let X=Math.min(1,Math.max(0,(Y-D)/($-D)));return X*X*(3-2*X)},R0=(D,$,Y)=>D+($-D)*Y,v2=(D,$=1)=>new E7().setHex(D).multiplyScalar($),f2={skin:0,cloth:1,hair:2,gear:3},iG=0.4,f4=[[1.553,0.02,0.018,0.02,0.05],[1.565,0.04,0.032,0.046,0.042],[1.58,0.056,0.046,0.068,0.03],[1.6,0.066,0.058,0.084,0.02],[1.625,0.072,0.068,0.094,0.013],[1.65,0.075,0.074,0.099,0.009],[1.675,0.077,0.078,0.102,0.006],[1.7,0.078,0.081,0.103,0.004],[1.725,0.076,0.079,0.1,0.003],[1.745,0.069,0.071,0.091,0.002],[1.762,0.056,0.058,0.075,0.001],[1.774,0.036,0.038,0.05,0]];function pK(D){let $=0;while($<f4.length-2&&D>f4[$+1][0])$++;let Y=f4[$],X=f4[$+1],N=Math.min(1,Math.max(0,(D-Y[0])/(X[0]-Y[0])));return[R0(Y[1],X[1],N),R0(Y[2],X[2],N),R0(Y[3],X[3],N),R0(Y[4],X[4],N)]}var m3=(D,$)=>Math.exp(-(D*D)/($*$)),q3=1.1,iK=1.535,KX=(D)=>iK+(D-1.553)*q3;function y2(D,$,Y,X){let N=X.b[0]-X.a[0],K=X.b[1]-X.a[1],M=X.b[2]-X.a[2],J=N*N+K*K+M*M,L=X.r1-X.r2,E=J-L*L,U=1/J,W=D-X.a[0],G=$-X.a[1],C=Y-X.a[2],O=W*N+G*K+C*M,R=O-J,Q=W*J-N*O,Z=G*J-K*O,q=C*J-M*O,F=Q*Q+Z*Z+q*q,B=O*O*J,V=R*R*J,A=Math.sign(L)*L*L*F,H;if(Math.sign(R)*E*V>A)H=Math.sqrt(F+V)*U-X.r2;else if(Math.sign(O)*E*B<A)H=Math.sqrt(F+B)*U-X.r1;else H=(Math.sqrt(F*E*U)+O*L)*U-X.r1;if(X.cut!==void 0)H=Math.max(H,O/Math.sqrt(J)-X.cut);return H}function y4(D,$,Y,X){let N=D-X.c[0],K=$-X.c[1],M=Y-X.c[2],J=N/X.r[0],L=K/X.r[1],E=M/X.r[2],U=Math.sqrt(J*J+L*L+E*E),W=J/X.r[0],G=L/X.r[1],C=E/X.r[2],O=Math.sqrt(W*W+G*G+C*C);return O<0.000000001?-Math.min(X.r[0],X.r[1],X.r[2]):U*(U-1)/O}var b2=(D,$,Y)=>{let X=Math.max(Y-Math.abs(D-$),0)/Y;return Math.min(D,$)-X*X*Y*0.25};function sG(){let D=r6.clavX+r6.shoulderX,$=r6.hipsY+r6.spineUp+r6.chestUp+r6.clavUp+r6.shoulderUp,Y=r6.hipX,X=r6.hipsY-r6.hipDown,N=Math.sin(M2),K=Math.cos(M2),M=Math.cos(h2),J=Math.sin(h2),L=(V,A=0)=>[D+N*V,$-K*V,A],E=[{a:L(0.09),b:L(0.275),r1:0.049,r2:0.04},{a:L(0.13,0.012),b:L(0.225,0.01),r1:0.037,r2:0.035},{a:L(0.14,-0.012),b:L(0.24,-0.008),r1:0.036,r2:0.034},{a:L(0.285),b:L(0.535),r1:0.0405,r2:0.0255},{a:L(0.31,0.007),b:L(0.4,0.005),r1:0.04,r2:0.034},{a:L(0.545,0.015),b:L(0.628,0.022),r1:0.0165,r2:0.0152},{a:L(0.545,-0.013),b:L(0.626,-0.022),r1:0.016,r2:0.0138},{a:L(0.56,0.026),b:L(0.588,0.037),r1:0.015,r2:0.013}],U=[{a:[0,1.42,-0.006],b:[0,1.63,-0.014],r1:0.063,r2:0.056}],W={c:[0,1.4,0],r:[0.13,0.09,0.085]},G=[{a:[Y,0.87,0],b:[Y,0.505,0.004],r1:0.078,r2:0.055},{a:[Y+0.004,0.8,0.014],b:[Y,0.6,0.012],r1:0.062,r2:0.05},{a:[Y,0.495,0.013],b:[Y,0.468,0.011],r1:0.049,r2:0.047},{a:[Y,0.47,0.002],b:[Y,0.092,0],r1:0.05,r2:0.0315},{a:[Y+0.002,0.405,-0.021],b:[Y,0.27,-0.014],r1:0.05,r2:0.039},{a:[Y,0.042,-0.034],b:[Y,0.036,0.02],r1:0.036,r2:0.034},{a:[Y-0.012,0.034,0],b:[Y-0.018,0.02,0.15],r1:0.032,r2:0.02},{a:[Y+0.014,0.03,0],b:[Y+0.024,0.018,0.134],r1:0.03,r2:0.018},{a:[Y-0.022,0.016,0.172],b:[Y+0.028,0.014,0.15],r1:0.015,r2:0.012}],C=[{c:[0,1.31,0.004],r:[0.178,0.165,0.104]},{c:[0,1.1,-0.004],r:[0.142,0.17,0.084]},{c:[0,0.985,-0.008],r:[0.172,0.19,0.108]}],O=[{a:[-0.14,1.42,-0.004],b:[0.14,1.42,-0.004],r1:0.07,r2:0.07},{a:[0.13,1.44,-0.01],b:[0.0001,1.5,-0.012],r1:0.045,r2:0.056},{a:L(-0.02),b:L(0.21),r1:0.056,r2:0.056,cut:0.205}],R={c:[0,0.925,-0.01],r:[0.154,0.105,0.1]},Q={a:[Y,0.9,0],b:[Y,0.54,0],r1:0.086,r2:0.078},Z=0.91,q=0.566,F={d:0,g:0};return{field:(V,A,H)=>{let P=Math.abs(V),w=P-Y,j=A-X,I=Y+w*M+j*J,T=X-w*J+j*M,_=y4(P,A,H,W);for(let b of U)_=b2(_,y2(P,A,H,b),0.03);let k=1e9;for(let b of E)k=k>1e8?y2(P,A,H,b):b2(k,y2(P,A,H,b),0.022);_=b2(_,k,0.03);let z=1e9;for(let b of G)z=z>1e8?y2(I,T,H,b):b2(z,y2(I,T,H,b),0.028);z=Math.max(z,0.003-T),_=Math.min(_,z);let f=1e9;for(let b of C)f=f>1e8?y4(P,A,H,b):b2(f,y4(P,A,H,b),0.045);for(let b of O)f=b2(f,y2(P,A,H,b),0.05);f=Math.max(f,0.91-A);let p=V,a=A-1.512,g=H-0.012;f=Math.max(f,0.084-Math.sqrt(p*p+a*a+g*g));let i=b2(y4(P,A,H,R),Math.max(y2(I,T,H,Q),0.566-T),0.045);i=Math.max(i,Math.min(0.012-P,0.83-A));let d=_,u=0;if(f<d)d=f,u=1;if(i<d)d=i,u=2;return F.d=d,F.g=u,d},out:F}}function oG(D,$,Y,X){let[N,K,M]=Y,J=N+1,L=K+1,E=new Float32Array(J*L*(M+1));for(let Z=0;Z<=M;Z++)for(let q=0;q<=K;q++)for(let F=0;F<=N;F++)E[F+J*(q+L*Z)]=D($[0]+F*X,$[1]+q*X,$[2]+Z*X);let U=new Int32Array(N*K*M).fill(-1),W=[],G=[[0,0,0],[1,0,0],[0,1,0],[1,1,0],[0,0,1],[1,0,1],[0,1,1],[1,1,1]],C=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]],O=new Float64Array(8);for(let Z=0;Z<M;Z++)for(let q=0;q<K;q++)for(let F=0;F<N;F++){let B=0;for(let w=0;w<8;w++)if(O[w]=E[F+G[w][0]+J*(q+G[w][1]+L*(Z+G[w][2]))],O[w]<0)B++;if(B===0||B===8)continue;let V=0,A=0,H=0,P=0;for(let[w,j]of C){let I=O[w],T=O[j];if(I<0===T<0)continue;let _=I/(I-T);V+=G[w][0]+(G[j][0]-G[w][0])*_,A+=G[w][1]+(G[j][1]-G[w][1])*_,H+=G[w][2]+(G[j][2]-G[w][2])*_,P++}U[F+N*(q+K*Z)]=W.length/3,W.push($[0]+(F+V/P)*X,$[1]+(q+A/P)*X,$[2]+(Z+H/P)*X)}let R=[],Q=(Z,q,F)=>U[Z+N*(q+K*F)];for(let Z=1;Z<M;Z++)for(let q=1;q<K;q++)for(let F=1;F<N;F++){let B=E[F+J*(q+L*Z)];if(B<0!==E[F+1+J*(q+L*Z)]<0)R.push(Q(F,q-1,Z-1),Q(F,q,Z-1),Q(F,q,Z),Q(F,q-1,Z));if(B<0!==E[F+J*(q+1+L*Z)]<0)R.push(Q(F-1,q,Z-1),Q(F,q,Z-1),Q(F,q,Z),Q(F-1,q,Z));if(B<0!==E[F+J*(q+L*(Z+1))]<0)R.push(Q(F-1,q-1,Z),Q(F,q-1,Z),Q(F,q,Z),Q(F-1,q,Z))}return{pos:W,quads:R}}var aG=0.0215;function rG(D,$,Y,X){let{field:N,out:K}=sG(),M=aG,J=[-0.68,-0.03,-0.2],L=[Math.ceil(1.36/M),Math.ceil(1.7/M),Math.ceil(0.46/M)],{pos:E,quads:U}=oG(N,J,L,M),W=E.length/3,G=Array(W*3),C=(_,k,z,f,p)=>{p[0]=N(_+f,k,z)-N(_-f,k,z),p[1]=N(_,k+f,z)-N(_,k-f,z),p[2]=N(_,k,z+f)-N(_,k,z-f);let a=Math.hypot(p[0],p[1],p[2])||1;p[0]/=a,p[1]/=a,p[2]/=a},O=[0,0,0],R=Array.from({length:W},()=>[]);for(let _=0;_<U.length;_+=4)for(let k=0;k<4;k++){let z=U[_+k],f=U[_+(k+1)%4];R[z].push(f),R[f].push(z)}for(let _=0;_<3;_++){let k=E.slice();for(let z=0;z<W;z++){let f=R[z];if(!f.length)continue;let p=0,a=0,g=0;for(let i of f)p+=E[i*3],a+=E[i*3+1],g+=E[i*3+2];k[z*3]=E[z*3]*0.5+p/f.length*0.5,k[z*3+1]=E[z*3+1]*0.5+a/f.length*0.5,k[z*3+2]=E[z*3+2]*0.5+g/f.length*0.5}for(let z=0;z<W;z++){let f=k[z*3],p=k[z*3+1],a=k[z*3+2];for(let g=0;g<2;g++){let i=N(f,p,a);C(f,p,a,0.002,O);let d=Math.max(-M*0.5,Math.min(M*0.5,i));f-=O[0]*d,p-=O[1]*d,a-=O[2]*d}E[z*3]=f,E[z*3+1]=p,E[z*3+2]=a}}let Q=cK(),Z=V7,q=[],F=(_,k,z,f,p=0,a=1)=>q.push({bone:_,a:k,b:z,r:f,k:a,side:p}),B=(_,k,z)=>new c(_,k,z);F(Z.hips,B(-0.09,0.945,0),B(0.09,0.945,0),0.12),F(Z.hips,B(0,0.95,0),B(0,1.04,0),0.13),F(Z.spine,B(0,1.08,0),B(0,1.2,0),0.125),F(Z.chest,B(0,1.23,0),B(0,1.42,0),0.13),F(Z.chest,B(-0.08,1.41,0),B(0.08,1.41,0),0.12),F(Z.neck,Q[Z.neck],Q[Z.head],0.05),F(Z.head,B(0,1.6,0),B(0,1.72,0),0.09);for(let _ of[1,-1]){let k=_>0?0:4,z=_>0?0:3,f=_>0?0:1,p=r6.armRestDir(_);F(Z.clavL+k,Q[Z.clavL+k],Q[Z.armL+k],0.06,_),F(Z.armL+k,Q[Z.armL+k].clone().addScaledVector(p,0.03),Q[Z.foreL+k],0.047,_),F(Z.foreL+k,Q[Z.foreL+k],Q[Z.handL+k],0.038,_),F(Z.handL+k,Q[Z.handL+k],Q[Z.handL+k].clone().addScaledVector(p,0.1),0.03,_),F(Z.elbowL+f,Q[Z.foreL+k],Q[Z.foreL+k],0.04,_,1.8);let a=Q[Z.thighL+z],g=Q[Z.shinL+z],i=Q[Z.footL+z];F(Z.thighL+z,a.clone().lerp(g,0.16),g,0.074,_),F(Z.shinL+z,g,i,0.05,_),F(Z.footL+z,i,b4(B(_*r6.hipX,0.025,0.14),_),0.04,_),F(Z.kneeL+f,g,g,0.052,_,1.8)}let V=0.04,A=new c,H=new c,P=new c,w=new Float64Array(mK),j=D.pos.length/3;for(let _=0;_<W;_++){let k=E[_*3],z=E[_*3+1],f=E[_*3+2];N(k,z,f);let p=K.g;C(k,z,f,0.004,O),G[_*3]=O[0],G[_*3+1]=O[1],G[_*3+2]=O[2],A.set(k,z,f),w.fill(0);for(let d of q){H.copy(d.b).sub(d.a),P.copy(A).sub(d.a);let u=H.lengthSq(),b=u>0?Math.min(1,Math.max(0,P.dot(H)/u)):0,n=P.addScaledVector(H,-b).length(),x=Math.max(0,n*d.k-d.r)/V,G6=Math.exp(-x*x);if(d.side!==0)G6*=q0(-0.012,0.012,d.side*k);if(G6>w[d.bone])w[d.bone]=G6}let a=[];for(let d=0;d<4;d++){let u=-1,b=0.000001;for(let n=0;n<mK;n++)if(w[n]>b)b=w[n],u=n;if(u<0)break;a.push(u,b),w[u]=0}if(!a.length)a.push(Z.hips,1);let g=0;for(let d=1;d<a.length;d+=2)g+=a[d];D.pos.push(k,z,f);let i=p===0?$:p===1?Y:X;D.col.push(i.r,i.g,i.b),D.mat.push(iG+0.02*p),D.si.push(a[0]??0,a[2]??0,a[4]??0,a[6]??0),D.sw.push((a[1]??0)/g,(a[3]??0)/g,(a[5]??0)/g,(a[7]??0)/g)}let I=(_,k,z)=>{let f=E[k*3]-E[_*3],p=E[k*3+1]-E[_*3+1],a=E[k*3+2]-E[_*3+2],g=E[z*3]-E[_*3],i=E[z*3+1]-E[_*3+1],d=E[z*3+2]-E[_*3+2],u=p*d-a*i,b=a*g-f*d,n=f*i-p*g;if(u*(G[_*3]+G[k*3]+G[z*3])+b*(G[_*3+1]+G[k*3+1]+G[z*3+1])+n*(G[_*3+2]+G[k*3+2]+G[z*3+2])>=0)D.idx.push(j+_,j+k,j+z);else D.idx.push(j+_,j+z,j+k)},T=(_,k)=>(E[_*3]-E[k*3])**2+(E[_*3+1]-E[k*3+1])**2+(E[_*3+2]-E[k*3+2])**2;for(let _=0;_<U.length;_+=4){let k=U[_],z=U[_+1],f=U[_+2],p=U[_+3];if(k<0||z<0||f<0||p<0)continue;if(T(k,f)<=T(z,p))I(k,z,f),I(k,f,p);else I(k,z,p),I(z,f,p)}return{normals:G}}function tG(){let D=new nK,$=new c(1,0,0),Y=new c(0,1,0),X=new c(0,0,1),N=V7,K=new E7(0.25,0.168,0.124),M=new E7(0.37,0.38,0.4),J=v2(2568255),L=v2(3116963),E=v2(15328472),U=v2(14182474),W=v2(1184790),G=(q,F)=>q.clone().multiplyScalar(F),C=[];for(let q=0;q<360;)C.push(q*Math.PI/180),q+=q>=52.5&&q<127.5?7.5:q>=30&&q<150?11.25:22.5;{let F=[1.553,1.563,1.575,1.589,1.603,1.616,1.627,1.637,1.649,1.662,1.674,1.686,1.697,1.712,1.728,1.745,1.76,1.772].map((B)=>{let[V,A,H,P]=pK(B),w=B<1.622?0:B<1.638?(B-1.622)/0.016:Math.max(0,1-(B-1.638)/0.062)*0.9+0.1*m3(B-1.638,0.02),j=m3(B-1.674,0.011),I=m3(B-1.697,0.009),T=m3(B-1.604,0.008),_=m3(B-1.57,0.012),k=B<1.58?0.85:1;return{c:new c(0,KX(B),P*q3),ru:V*q3,rv:A*q3,rvb:H*q3,n:2.2,col:G(K,k),mat:f2.skin,w:B<1.57?[N.head,0.85,N.neck,0.15]:[N.head,1],f:(z,f,p)=>{if(p<=0)return[0,0];let a=f/q3,g=Math.abs(a);return[0,(0.023*w*m3(a,0.0125)+-0.0095*j*m3(g-0.031,0.016)+0.0058*I*q0(0.062,0.045,g)+0.0045*T*m3(a,0.022)+0.004*_*m3(a,0.025)+0.0048*m3(B-1.648,0.018)*m3(g-0.047,0.02)-0.002*m3(B-1.612,0.014)*m3(g-0.04,0.015))*q3]}}});D.loft($,X,F,C,0.004,0.007);for(let B of[1,-1]){let V=(A,H,P)=>({c:new c(B*A*q3,KX(1.655),(-0.012-(A-0.07)*0.5)*q3),ru:H*q3,rv:P*q3,col:G(K,0.92),mat:f2.skin,w:[N.head,1]});D.loft(Y,X,[V(0.068,0.014,0.012),V(0.082,0.021,0.014),V(0.088,0.017,0.009)],O0(8),null,0.002)}}{let q=v2(2365200),F=v2(4862496),V=[1.592,1.61,1.63,1.65,1.67,1.69,1.708,1.724,1.74,1.756,1.77,1.782,1.792].map((A)=>{let[H,P,w,j]=pK(Math.min(A,1.774)),I=A>1.774?Math.max(0.35,1-(A-1.774)*28):1,T=(_)=>{let k=Math.abs(_-Math.PI/2);if(k>Math.PI)k=Math.PI*2-k;let z=R0(1.724,1.6,q0(0.55,2.3,k))+0.004*Math.sin(_*5)-0.008*m3(k-0.75,0.25),f=q0(z-0.006,z+0.012,A),p=Math.sin(_*5+A*60)*Math.sin(A*90+_*2),a=q0(1.69,1.76,A),g=0.02*m3(k,0.8)*q0(1.71,1.75,A);return{m:f,lump:p,off:R0(-0.01,0.015+0.02*a+0.0065*p+g,f)}};return{c:new c(0,KX(A),j*q3),ru:H*I*q3,rv:P*I*q3,rvb:w*I*q3,n:2.2,col:q,mat:f2.hair,w:[N.head,1],f:(_,k,z)=>{let f=Math.hypot(k,z)||1,p=T(_).off*q3*1.25;return[k/f*p,z/f*p]},colf:(_)=>q.clone().lerp(F,Math.max(0,T(_).lump)*0.8+0.1)}});D.loft($,X,V,O0(30).map((A)=>A+0.05236),null,0.006)}{let q=[[0.096,0.03],[0.1,0.0415],[0.135,0.043],[0.139,0.032]];for(let F of[1,-1]){let B=b4(new c(F*r6.hipX+1,r6.hipsY-r6.hipDown,0),F).sub(new c(F*r6.hipX,r6.hipsY-r6.hipDown,0));D.loft(B,X,q.map((V)=>({c:b4(new c(F*r6.hipX,V[0],0),F),ru:V[1],rv:V[1]+0.003,col:W,mat:F>0?3.5:f2.gear,w:[F>0?N.shinL:N.shinR,1]})),O0(12),null,null)}}for(let q of[1,-1]){let F=q>0?0:4,B=N.foreL+F,V=N.handL+F,A=r6.armRestDir(q),H=new c(q*Math.cos(M2),Math.sin(M2),0),P=new c(q*(r6.clavX+r6.shoulderX),r6.hipsY+r6.spineUp+r6.chestUp+r6.clavUp+r6.shoulderUp,0),w=(z)=>P.clone().addScaledVector(A,z);[[0.031,0.07,0.0095],[0.0105,0.078,0.0098],[-0.0105,0.072,0.0093],[-0.03,0.056,0.0082]].forEach(([z,f,p],a)=>{let g=0.32+a*0.09,i=w(0.626).addScaledVector(X,z).addScaledVector(H,-0.002),d=g*1.6,u=H.clone().multiplyScalar(Math.cos(d)).addScaledVector(A,Math.sin(d)),b=[],n=g*0.4;for(let x=0;x<4;x++){let G6=x===0?1.18:x===1?1.06:1-0.1*(x-1);b.push({c:i.clone().addScaledVector(H,x===0?0.003:0),ru:p*G6,rv:p*G6*1.05,col:K,mat:f2.skin,w:[V,1]});let A6=f*(x===0?0.42:x===1?0.33:0.25);i.addScaledVector(A,Math.cos(n)*A6).addScaledVector(H,-Math.sin(n)*A6),n+=g}D.loft(u,X,b,O0(6),null,p*0.7)});let I=A.clone().multiplyScalar(0.8).addScaledVector(X,0.55).addScaledVector(H,-0.35).normalize(),T=new c().crossVectors(I,X).normalize(),_=new c().crossVectors(T,I).normalize(),k=w(0.568).addScaledVector(X,0.03).addScaledVector(H,-0.006);if(D.loft(T,_,[0,0.032,0.058,0.076].map((z,f)=>({c:k.clone().addScaledVector(I,z).addScaledVector(H,-0.004*f),ru:0.0135-f*0.0013,rv:0.014-f*0.0013,col:K,mat:f2.skin,w:[V,1]})),O0(6),null,0.007),q>0){let z=[[0.486,0.024],[0.49,0.0335],[0.512,0.0325],[0.516,0.023]];D.loft(H,X,z.map((f)=>({c:w(f[0]),ru:f[1],rv:f[1]+0.004,col:W,mat:f2.gear,w:[B,1]})),O0(10),null,null)}}let O=D.pos.length/3,R=rG(D,K,M,J),Q=D.build(),Z=Q.getAttribute("normal");for(let q=0;q<R.normals.length/3;q++)Z.setXYZ(O+q,R.normals[q*3],R.normals[q*3+1],R.normals[q*3+2]);return Q}var h4=(D)=>{let $=new E7().setHex(D);return`${$.r.toFixed(4)}, ${$.g.toFixed(4)}, ${$.b.toFixed(4)}`},eG=r6.clavX+r6.shoulderX,DW=r6.hipsY+r6.spineUp+r6.chestUp+r6.clavUp+r6.shoulderUp,uK=r6.hipsY-r6.hipDown,$W="0.2500, 0.1680, 0.1240",YW="0.3700, 0.3800, 0.4000",XW=h4(2568255),NW=h4(15328472),KW=h4(3116963),MW=h4(14182474);function sK(){let D=tG(),$=lK(),X=cK().map((J,L)=>{let E=new c0;return E.name=Object.keys(V7)[L]??`b${L}`,E.position.copy(J),E});dK.forEach((J,L)=>J.forEach((E)=>X[E].quaternion.setFromAxisAngle(new c(0,0,1),(L===0?1:-1)*h2)));let N={uRimColor:{value:new E7(1,0.7,0.45)},uSunView:{value:new c(0,0.2,-1)},uGoofy:{value:0},uTime:{value:0},uFlutter:{value:0}},K=new $5({vertexColors:!0,roughness:0.7,metalness:0});K.onBeforeCompile=(J)=>{J.uniforms.uRimColor=N.uRimColor,J.uniforms.uSunView=N.uSunView,J.uniforms.uGoofy=N.uGoofy,J.uniforms.uTime=N.uTime,J.uniforms.uFlutter=N.uFlutter,J.vertexShader=J.vertexShader.replace("#include <common>",`#include <common>
attribute float aMat;
varying float vMat;
varying vec3 vRest;
uniform float uTime;
uniform float uFlutter;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vMat = aMat;
        vRest = position;
        if (aMat > 0.41 && aMat < 0.5 && uFlutter > 0.0) {
          // loose cloth near the tee hem, sleeve cuffs and shorts legs ripples in the wind
          float w = position.y > 0.88 ? smoothstep(1.06, 0.91, position.y) * step(abs(position.x), 0.2) + step(0.2, abs(position.x)) * 0.5
                                      : smoothstep(0.7, 0.575, position.y);
          float ph = uTime * 17.0 + position.x * 31.0 + position.z * 27.0 + position.y * 19.0;
          transformed += normal * (sin(ph) + 0.5 * sin(ph * 1.73 + 1.3)) * 0.0065 * uFlutter * w;
        }`).replace("#include <project_vertex>",`#include <project_vertex>
      { // win the depth test against the few cm of froth lying on the water
        vec4 pb = projectionMatrix * (mvPosition + vec4(0.0, 0.0, 0.05, 0.0));
        gl_Position.z = pb.z / pb.w * gl_Position.w;
      }`),J.fragmentShader=J.fragmentShader.replace("#include <common>",`#include <common>
varying float vMat;
varying vec3 vRest;
float gMat;
uniform vec3 uRimColor;
uniform vec3 uSunView;
uniform float uGoofy;`).replace("#include <color_fragment>",`#include <color_fragment>
        // leash cuff: only on the back foot
        if (vRest.y < 0.2 && vMat > 2.75 && ((vMat > 3.25) != (uGoofy > 0.5))) discard;
        gMat = vMat;
        if (vMat > 0.3 && vMat < 0.5) {
          // clothing is painted on the one body surface, by rest-space region (crisp hems)
          float axr = abs(vRest.x);
          vec2 apv = vec2(axr - ${eG.toFixed(4)}, vRest.y - ${DW.toFixed(4)});
          float at = apv.x * ${Math.sin(M2).toFixed(5)} - apv.y * ${Math.cos(M2).toFixed(5)};
          float perp = sqrt(max(dot(apv, apv) - at * at, 0.0) + vRest.z * vRest.z);
          vec2 lq = vec2(axr - ${r6.hipX.toFixed(4)}, vRest.y - ${uK.toFixed(4)});
          float ly = ${uK.toFixed(4)} - lq.x * ${Math.sin(h2).toFixed(5)} + lq.y * ${Math.cos(h2).toFixed(5)};
          if (at > 0.12 && perp < 0.075) gMat = at < 0.195 ? 1.0 : 0.0;
          else if (vRest.y > 0.898) gMat = vRest.y < 1.56 && length(vRest - vec3(0.0, 1.512, 0.012)) > 0.079 && !(vRest.y > 1.455 && length(vec2(vRest.x, vRest.z + 0.01)) < 0.0705) ? 1.0 : 0.0;
          else gMat = ly > 0.557 ? 1.1 : 0.0;
          diffuseColor.rgb = gMat < 0.5 ? vec3(${$W}) : gMat < 1.05 ? vec3(${YW}) : vec3(${XW});
          if (gMat > 1.05) {
            // board-short stripes along the (bind-pose splayed) leg
            float e = 0.0012;
            float white = smoothstep(0.685 + e, 0.685 - e, ly) * smoothstep(0.596 - e, 0.596 + e, ly);
            float teal = smoothstep(0.672 + e, 0.672 - e, ly) * smoothstep(0.622 - e, 0.622 + e, ly);
            float coral = smoothstep(0.612 + e, 0.612 - e, ly) * smoothstep(0.596 - e, 0.596 + e, ly);
            diffuseColor.rgb = mix(diffuseColor.rgb, vec3(${NW}), white);
            diffuseColor.rgb = mix(diffuseColor.rgb, vec3(${KW}), teal);
            diffuseColor.rgb = mix(diffuseColor.rgb, vec3(${MW}), coral);
          }
        }
        float skinMask = 1.0 - smoothstep(0.2, 0.8, gMat);
        if (vMat < 0.2 && vRest.y > 1.54 && vRest.z > 0.03) {
          // face paint in rest space: eyes, brows, mouth
          vec2 fp = vec2(abs(vRest.x) / ${q3.toFixed(3)}, 1.553 + (vRest.y - ${iK.toFixed(3)}) / ${q3.toFixed(3)});
          vec2 ec = vec2(0.031, 1.6735);
          vec2 ed = (fp - ec) / vec2(0.0138, 0.0062);
          // almond eye: white, brown iris looking ahead, pupil, catch-light, dark upper lid
          float eye = 1.0 - smoothstep(0.75, 1.0, length(ed * vec2(1.0, 1.0 + 0.5 * abs(ed.x))));
          float iris = 1.0 - smoothstep(0.0046, 0.0058, length(fp - ec - vec2(-0.0012, 0.0004)));
          float pupil = 1.0 - smoothstep(0.0018, 0.0028, length(fp - ec - vec2(-0.0012, 0.0004)));
          float glint = 1.0 - smoothstep(0.0006, 0.0014, length(fp - ec - vec2(0.0008, 0.0022)));
          float lid = eye * smoothstep(0.25, 0.75, ed.y) + (1.0 - smoothstep(0.7, 1.0, length((fp - ec - vec2(0.0, 0.0052)) / vec2(0.0155, 0.0022))));
          float brow = 1.0 - smoothstep(0.55, 1.0, length((fp - vec2(0.033, 1.6935 - 0.1 * (fp.x - 0.033))) / vec2(0.0195, 0.0042)));
          float mouth = 1.0 - smoothstep(0.5, 1.0, length((fp - vec2(0.0, 1.6045 + 3.2 * fp.x * fp.x)) / vec2(0.022, 0.0022)));
          float lips = 1.0 - smoothstep(0.5, 1.0, length((fp - vec2(0.0, 1.6005)) / vec2(0.019, 0.0075)));
          vec3 skinC = diffuseColor.rgb;
          diffuseColor.rgb = mix(skinC, skinC * vec3(0.86, 0.62, 0.6), lips * 0.75);
          diffuseColor.rgb = mix(diffuseColor.rgb, skinC * vec3(0.42, 0.26, 0.24), mouth * 0.9);
          diffuseColor.rgb *= 1.0 + 0.14 * (1.0 - smoothstep(0.0, 0.03, length(fp - vec2(0.047, 1.642)))) * vec3(1.0, 0.25, 0.15);
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.5, 0.47, 0.43), eye);
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.085, 0.045, 0.022), eye * iris);
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.008), eye * pupil);
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.9), eye * glint * 0.8);
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.022, 0.014, 0.01), max(clamp(lid, 0.0, 1.0) * 0.85, brow * 0.88));
        }`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
        roughnessFactor = gMat < 0.5 ? 0.66 : gMat < 1.5 ? 0.9 : gMat < 2.5 ? 0.45 : 0.35;`).replace("#include <opaque_fragment>",`{
          vec3 rV = normalize(vViewPosition);
          float ndv = saturate(dot(normal, rV));
          float ndl = dot(normal, uSunView);
          float fres = pow(1.0 - ndv, 3.0);
          // golden backlight: strongest on silhouettes that face the sun
          // turned-under hems face away at grazing angles: no rim there
          float hemMask = 1.0;
          float rim = hemMask * fres * (0.2 + 0.8 * saturate(ndl * 0.5 + 0.5)) * (0.45 + 1.1 * saturate(-uSunView.z));
          outgoingLight += uRimColor * rim * mix(0.15, 0.32, skinMask) * (gMat > 1.5 && gMat < 2.5 ? 0.8 : 1.0);
          // cheap subsurface: warm light wrapping past the terminator on skin
          float wrap = saturate((ndl + 0.5) / 1.5) - saturate(ndl);
          outgoingLight += skinMask * diffuseColor.rgb * vec3(1.0, 0.42, 0.28) * wrap * uRimColor * 0.45;
        }
        #include <opaque_fragment>`)};let M=new tD(D,K);M.name="rider-body";for(let J of X)M.add(J);return M.updateMatrixWorld(!0),M.bind(new n0(X)),M.castShadow=!0,M.receiveShadow=!0,M.frustumCulled=!1,{mesh:M,bones:X,rest:$,material:K,uniforms:N,triangles:(D.getIndex()?.count??0)/3,dispose(){D.dispose(),K.dispose(),M.skeleton.dispose()}}}var b3={length:1.32,halfWidth:0.262,thickness:0.02,y0:-0.026,deckY:-0.016,plug:[0,-0.015,-0.6]},x4=(D,$,Y)=>{let X=Math.min(1,Math.max(0,(Y-D)/($-D)));return X*X*(3-2*X)};function JX(D){let $=Math.min(1,Math.max(0,D)),Y=Math.sin(Math.PI*Math.pow($,0.9));return b3.halfWidth*Math.pow(Math.max(Y,0),0.56)*(1-0.2*x4(0.5,1,$))*(1-0.1*x4(0.4,0,$))}function JW(D){let $=x4(0.5,1,D),Y=x4(0.22,0,D);return 0.06*$*$+0.01*Y*Y}function LW(){let $=[-1,-0.8,-0.55,-0.28,0,0.28,0.55,0.8,1],Y=[30,60,90].map((L)=>L*Math.PI/180),X=[],N=[],K=[],M=$.length+Y.length*2;for(let L of[1,-1]){let E=X.length/3;for(let U=0;U<=36;U++){let W=0.5-0.5*Math.cos(Math.PI*U/36),G=(W-0.5)*b3.length,C=JX(W),O=Math.min(b3.thickness/2,C),R=b3.y0+JW(W),Q=[];for(let Z=Y.length-1;Z>=0;Z--)Q.push([-(C-O+O*Math.sin(Y[Z])),O*Math.cos(Y[Z])]);for(let Z of $)Q.push([Z*(C-O),O]);for(let Z of Y)Q.push([C-O+O*Math.sin(Z),O*Math.cos(Z)]);for(let[Z,q]of Q){X.push(Z,R+L*q,G);let F=0.5+Z/0.28*0.5;N.push(L>0?0.01+0.48*F:0.51+0.48*(1-F),W)}}for(let U=0;U<36;U++)for(let W=0;W<M-1;W++){let G=E+U*M+W,C=G+1,O=G+M,R=O+1;if(L>0)K.push(G,O,C,C,O,R);else K.push(G,C,O,C,R,O)}}let J=new l7;return J.setAttribute("position",new S7(X,3)),J.setAttribute("uv",new S7(N,2)),J.setIndex(K),J.computeVertexNormals(),MX(J),J}function EW(){let X=document.createElement("canvas"),N=document.createElement("canvas");X.width=N.width=1024,X.height=N.height=1024;let K=X.getContext("2d"),M=N.getContext("2d"),J=(O,R)=>O*512+(0.01+0.48*(0.5+(O?-R:R)/0.28*0.5))*1024,L=(O)=>(1-O)*1024,E=(O,R,Q,Z=0,q=1)=>{O.beginPath();let F=96;for(let B=0;B<=F;B++){let V=Z+(q-Z)*B/F,A=Math.max(0,JX(V)-Q);if(B===0)O.moveTo(J(R,A),L(V));else O.lineTo(J(R,A),L(V))}for(let B=F;B>=0;B--){let V=Z+(q-Z)*B/F;O.lineTo(J(R,-Math.max(0,JX(V)-Q)),L(V))}O.closePath()},U=(O,R,Q,Z,q,F)=>{O.fillStyle=F,O.beginPath(),O.moveTo(J(R,-0.3),L(Q-Z*0.3)),O.lineTo(J(R,0.3),L(Q+Z*0.3)),O.lineTo(J(R,0.3),L(Q+Z*0.3+q)),O.lineTo(J(R,-0.3),L(Q-Z*0.3+q)),O.closePath(),O.fill()};M.fillStyle="rgb(0,46,0)",M.fillRect(0,0,1024,1024),K.fillStyle="#1f7f95",K.fillRect(0,0,512,1024),K.save(),E(K,0,0.014),K.clip();let W=K.createLinearGradient(0,L(1),0,L(0));W.addColorStop(0,"#f4efe2"),W.addColorStop(1,"#e7e1d2"),K.fillStyle=W,K.fillRect(0,0,512,1024),U(K,0,0.8,0.35,0.05,"#1f7f95"),U(K,0,0.862,0.35,0.018,"#e0603f"),U(K,0,0.893,0.35,0.2,"#232c3b"),K.fillStyle="#e0603f",K.beginPath(),K.arc(J(0,0),L(0.72),15,0,Math.PI*2),K.fill(),K.strokeStyle="#232c3b",K.lineWidth=3;for(let O=0;O<3;O++)K.beginPath(),K.arc(J(0,0),L(0.72)+8,24+O*9,Math.PI*1.15,Math.PI*1.85),K.stroke();K.restore(),K.strokeStyle="#e0603f",K.lineWidth=3,E(K,0,0.03),K.stroke();let G=(O,R)=>{O.fillStyle=R;for(let q of[-1,1]){O.save(),E(O,0,0.045,0.045,0.43),O.clip();let F=J(0,q*0.006),B=J(0,q*0.3);O.fillRect(Math.min(F,B),L(0.43),Math.abs(B-F),L(0.045)-L(0.43)),O.restore()}let Q=L(0.66),Z=L(0.56);O.beginPath(),O.roundRect(J(0,-0.12),Q,J(0,0.12)-J(0,-0.12),Z-Q,14),O.fill()};G(K,"#23262b"),G(M,"rgb(0,225,0)"),K.save(),K.beginPath(),E(K,0,0.045,0.045,0.43),K.clip(),K.strokeStyle="rgba(255,255,255,0.08)",K.lineWidth=2;for(let O=-40;O<80;O++)K.beginPath(),K.moveTo(O*18,L(0.03)),K.lineTo(O*18+500,L(0.03)-500),K.moveTo(O*18,L(0.03)),K.lineTo(O*18-500,L(0.03)-500),K.stroke();K.restore(),K.fillStyle="#1f7f95",K.fillRect(J(0,-0.2),L(0.105),J(0,0.2)-J(0,-0.2),7),K.strokeStyle="rgba(255,255,255,0.1)",K.lineWidth=2;for(let O=1;O<6;O++)K.beginPath(),K.moveTo(J(0,-0.12),L(0.66)+O*13),K.lineTo(J(0,0.12),L(0.66)+O*13),K.stroke();K.fillStyle="#232c3b",K.fillRect(512,0,512,1024),K.save(),E(K,1,0.012),K.clip();let C=K.createLinearGradient(0,L(1),0,L(0));return C.addColorStop(0,"#f0a23c"),C.addColorStop(0.55,"#e0603f"),C.addColorStop(1,"#b9383f"),K.fillStyle=C,K.fillRect(512,0,512,1024),U(K,1,0.14,0.55,0.11,"#232c3b"),U(K,1,0.275,0.55,0.025,"#f4efe2"),U(K,1,0.33,0.55,0.14,"#1f7f95"),U(K,1,0.5,0.55,0.02,"#f4efe2"),U(K,1,0.74,0.55,0.035,"#f4efe2"),U(K,1,0.8,0.55,0.3,"#232c3b"),K.fillStyle="#f4efe2",K.beginPath(),K.arc(J(1,0),L(0.62),46,0,Math.PI*2),K.fill(),K.fillStyle="#e0603f",K.beginPath(),K.arc(J(1,0),L(0.62),30,Math.PI,0),K.fill(),K.restore(),{color:X,rough:N}}function oK(D,$){let Y=LW(),{color:X,rough:N}=EW(),K=new i0(X);K.colorSpace=L0,K.anisotropy=$,K.minFilter=j3;let M=new i0(N);M.anisotropy=$;let J=new $5({map:K,roughnessMap:M,roughness:1,metalness:0});J.onBeforeCompile=(E)=>{Object.assign(E.uniforms,D.uniforms),E.vertexShader=E.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
      { // win the depth test against the few cm of froth lying on the water
        vec4 pb = projectionMatrix * (mvPosition + vec4(0.0, 0.0, 0.05, 0.0));
        gl_Position.z = pb.z / pb.w * gl_Position.w;
      }`),E.fragmentShader=E.fragmentShader.replace("#include <common>",`#include <common>
${D.glsl}`).replace("#include <opaque_fragment>",`{
          // wet gloss: fresnel sky reflection (no env map in the scene)
          vec3 bV = normalize(vViewPosition);
          vec3 bR = reflect(-bV, normal);
          vec3 bRw = normalize((vec4(bR, 0.0) * viewMatrix).xyz);
          float bF = 0.05 + 0.95 * pow(1.0 - saturate(dot(normal, bV)), 5.0);
          outgoingLight += skyColor(normalize(vec3(bRw.x, abs(bRw.y) + 0.02, bRw.z))) * bF * (1.0 - roughnessFactor) * 0.85;
        }
        #include <opaque_fragment>`)};let L=new g7(Y,J);return L.name="rider-board",L.castShadow=!0,L.receiveShadow=!0,{mesh:L,triangles:(Y.getIndex()?.count??0)/3,dispose(){Y.dispose(),J.dispose(),K.dispose(),M.dispose()}}}var K5={chest:new c,hips:new c,valid:!1},I3=0,g5=1,QD=Math.PI*2,LX=(r6.thigh+r6.shin)*0.995,GW=(r6.upperArm+r6.foreArm)*0.995,xU=new c(1,0,0),ZD=new c(0,1,0),X1=new c(0,0,1),WW=new G5,QW=new Z7,L3=new c7,J7=new c,l3=new c,J2=new c,p3=new c,P0=new c,aK=new c;function n3(D,$,Y,X){return D.setFromEuler(WW.set(Y,$,X,"YXZ"))}function _0(D,$,Y){if(p3.copy($).normalize(),P0.copy(Y).addScaledVector(p3,-Y.dot(p3)),P0.lengthSq()<0.00000001)P0.set(p3.y,p3.z,p3.x).addScaledVector(p3,-(p3.x*p3.y+p3.y*p3.z+p3.z*p3.x));return P0.normalize(),aK.crossVectors(p3,P0),D.setFromRotationMatrix(QW.makeBasis(p3,P0,aK))}var rK=_0(new c7,new c(0,-1,0),X1).invert(),tK=[1,-1].map((D)=>_0(new c7,r6.armRestDir(D),new c(0,0,-1)).invert());function eK(D,$,Y,X,N,K,M){J7.copy($).sub(D);let J=J7.length();if(J<0.0001)J7.set(0,-1,0),J=0.0001;if(J7.multiplyScalar(1/J),J>K)J=K,$.copy(D).addScaledVector(J7,J);let L=T6((Y*Y+J*J-X*X)/(2*Y*J),-1,1),E=Math.sqrt(1-L*L);if(l3.copy(N).addScaledVector(J7,-N.dot(J7)),l3.lengthSq()<0.00000001)l3.set(J7.y,J7.z,J7.x).addScaledVector(J7,-(J7.x*J7.y+J7.y*J7.z+J7.z*J7.x));l3.normalize(),M.copy(D).addScaledVector(J7,Y*L).addScaledVector(l3,Y*E)}class L2{hip=new c;hipQ=new c7;spPitch=0;spRoll=0;spTwist=0;headYaw=0;headPitch=0;footP=[new c,new c];footQ=[new c7,new c7];knee=[new c,new c];handP=[new c,new c];elbow=[new c,new c];handAbs=[new c,new c];handAbsW=[0,0];planted=0;clear(){this.hip.set(0,0,0),this.hipQ.set(0,0,0,0),this.spPitch=this.spRoll=this.spTwist=this.headYaw=this.headPitch=this.planted=0;for(let D=0;D<2;D++)this.footP[D].set(0,0,0),this.footQ[D].set(0,0,0,0),this.knee[D].set(0,0,0),this.handP[D].set(0,0,0),this.elbow[D].set(0,0,0),this.handAbs[D].set(0,0,0),this.handAbsW[D]=0;return this}add(D,$){let Y=(X,N)=>{let K=X.x*N.x+X.y*N.y+X.z*N.z+X.w*N.w<0?-$:$;X.x+=N.x*K,X.y+=N.y*K,X.z+=N.z*K,X.w+=N.w*K};this.hip.addScaledVector(D.hip,$),Y(this.hipQ,D.hipQ),this.spPitch+=D.spPitch*$,this.spRoll+=D.spRoll*$,this.spTwist+=D.spTwist*$,this.headYaw+=D.headYaw*$,this.headPitch+=D.headPitch*$,this.planted+=D.planted*$;for(let X=0;X<2;X++)this.footP[X].addScaledVector(D.footP[X],$),Y(this.footQ[X],D.footQ[X]),this.knee[X].addScaledVector(D.knee[X],$),this.handP[X].addScaledVector(D.handP[X],$),this.elbow[X].addScaledVector(D.elbow[X],$),this.handAbs[X].addScaledVector(D.handAbs[X],$*D.handAbsW[X]),this.handAbsW[X]+=D.handAbsW[X]*$;return this}finish(){this.hipQ.normalize();for(let D=0;D<2;D++)if(this.footQ[D].normalize(),this.handAbsW[D]>0.0001)this.handAbs[D].multiplyScalar(1/this.handAbsW[D]);return this}shift(D){this.hip.add(D);for(let $=0;$<2;$++)this.footP[$].add(D),this.handAbs[$].add(D);return this}}var u3={run:0,ride:1,air:2,wipe:3,glide:4},ZW={idle:u3.run,run:u3.run,throw:u3.run,jumpOn:u3.ride,ride:u3.ride,carve:u3.ride,pump:u3.ride,land:u3.ride,stumble:u3.ride,air:u3.air,wipeout:u3.wipe,glide:u3.glide},D1=[10,16,16,14,4],x2=[-0.3,0.13,0.1,-0.25,0.05,-1.95];if(typeof location<"u"){let D=new URLSearchParams(location.search).get("carry");if(D)D.split(",").forEach(($,Y)=>x2[Y]=Number($))}var $1=(D,$,Y,X)=>D+($-D)*(1-Math.exp(-Y*X)),HW=(D)=>D-Math.floor(D),Y1=(D,$,Y,X,N)=>{let K=1-N;return K*K*K*D+3*K*K*N*$+3*K*N*N*Y+N*N*N*X};function N1(){let D=null,$=null,Y=null,X=new n5;X.name="rider-root";let N=null,K=14,M=5,J=!0,L=[1,0,0,0,0],E=[new L2,new L2,new L2,new L2,new L2],U=new L2,W=new L2,G=!1,C=!0,O=new c,R=new c,Q=10,Z=0.3,q=new c,F=new c7,B=10,V=0,A=0,H=0,P=0,w=1,j=0,I=0,T=0,_=0,k,z=0,f=0,p=[new c,new c],a=[new c,new c],g=new c,i=new c,d=new c,u=!1,b=new c,n=new c7,x=new c7,G6=new Z7,A6=new Z7,O6=new c,b6=new c7,_6=new Z7,c6=new c7,y6=new c,m6=new c,g6=new c7,l=new c(1,1,1),$6={st:null,time:0,sgn:1,front:I3,speedN:0,crouch:0,trim:0,toe:0,lean:0,depth:0},E6=(e,f6)=>{return J7.set(e,0,f6).applyQuaternion(n),(D?D.water.heightAt(b.x+J7.x,b.z+J7.z,$6.time):b.y)-b.y},r=(e,f6,W6,z6,S6,d6)=>{e.footP[f6].set(W6,b3.deckY+r6.ankleH,z6).applyMatrix4(_6),e.footQ[f6].copy(c6).multiply(n3(L3,S6,0,0)),e.knee[f6].set(0,0.15,1).applyQuaternion(e.footQ[f6]).addScaledVector(J7.set(0,0,d6).applyQuaternion(c6),1)},q6=(e,f6,W6,z6,S6,d6)=>{let{sgn:t6,front:L7}=$6,_7=1-L7;r(e,L7,t6*0.05,0.22,-t6*0.92,0.04),r(e,_7,t6*0.075,-0.33,-t6*1.42,0.1);let q7=1-0.75*V;J2.set(($6.lean*d6+y6.x*0.18)*q7,1,y6.z*0.14*q7).normalize(),e.hip.set(t6*0.02,b3.deckY,-0.07+$6.trim*0.09).applyMatrix4(_6).addScaledVector(J2,f6),e.hip.x+=t6*S6,e.hipQ.setFromUnitVectors(ZD,J2).multiply(n3(L3,W6,z6,0)),e.planted=1},R6=(e)=>{let{sgn:f6,front:W6}=$6,z6=$6.st.rider.poseTime,S6=Math.max($6.toe,0),d6=Math.max(-$6.toe,0),t6=A,L7=H,_7=T6(w7($6.crouch,Math.min($6.crouch,0.5),V)+0.08*$6.speedN+0.28*t6+0.1*Math.abs($6.toe),0,1.1),q7=-f6*(1.12-0.12*d6)+0.2*z;q6(e,w7(0.83,0.63,_7),q7,0.08+0.16*_7,0.04+0.11*_7-0.06*S6+0.05*d6+f6*0.05*L7*Math.sin(z6*13),0.5),e.spPitch=0.12+0.38*_7+0.2*S6-0.1*d6+0.08*$6.speedN,e.spTwist=f6*(0.5+0.12*S6-0.1*d6)+0.35*z,e.spRoll=-f6*$6.trim*0.12+0.4*L7*Math.sin(z6*13+1),e.headYaw=T6(-(q7+e.spTwist)+0.5*z,-1.25,1.25),e.headPitch=-0.35*e.spPitch;for(let j7=0;j7<2;j7++){let F7=j7===I3?1:-1,A7=j7===W6,G7=e.handP[j7],P7=T6(Math.max($6.speedN*0.9,Math.abs($6.lean),L7,V),0,1);if(A7)G7.set(F7*(0.33+0.07*P7),-0.27+0.1*P7,0.17);else G7.set(F7*(0.34+0.08*P7),-0.31+0.09*P7,0.1);if(A7)G7.lerp(J7.set(F7*0.36,-0.04,0.26),S6);else G7.lerp(J7.set(F7*0.3,-0.5,0.3),S6);G7.lerp(J7.set(F7*0.34,-0.1,0.36),d6),G7.lerp(J7.set(F7*0.42,-0.34,A7?0.16:0.04),V*0.8),G7.y-=0.16*($6.crouch-0.35)+0.16*t6-0.05*$6.speedN,G7.x+=F7*0.04*t6,G7.z-=0.07*$6.speedN;let i6=z6*15+j7*Math.PI;G7.y+=0.26*L7*Math.sin(i6)+0.018*Math.sin($6.time*2.3+j7*2.1)*(0.4+$6.speedN),G7.z+=0.2*L7*Math.cos(i6)+0.014*Math.sin($6.time*1.7+j7),e.elbow[j7].set(0,-1,-0.55)}},s=(e)=>{let f6=$6.sgn,W6=Math.sin($6.time*1.3);q6(e,0.8-0.012*W6,-f6*0.95,0.04,0.02,0.4),e.spPitch=0.1,e.spTwist=f6*0.4,e.spRoll=0.02*W6,e.headYaw=f6*0.45,e.headPitch=-0.05;for(let z6=0;z6<2;z6++){let S6=z6===I3?1:-1;e.handP[z6].set(S6*(0.2+0.015*W6),-0.46,0.08),e.elbow[z6].set(S6*0.3,-0.4,-1)}},K6=(e)=>{let{sgn:f6,front:W6}=$6,z6=$6.st.board.airTime,S6=s6(0.04,0.3,z6),d6=-f6*1.05;q6(e,w7(0.78,0.43,S6),d6,0.1+0.15*S6,0.03+0.05*S6,0.15);for(let t6=0;t6<2;t6++)e.knee[t6].addScaledVector(J7.set(0,0,t6===W6?0.5:-0.5).applyQuaternion(c6),S6);e.spPitch=0.25+0.45*S6,e.spTwist=f6*0.45,e.headYaw=T6(-(d6+e.spTwist),-1.2,1.2),e.headPitch=0.1*S6;for(let t6=0;t6<2;t6++){let L7=t6===I3?1:-1;if(t6===W6)e.handP[t6].set(L7*0.22,-0.45,0.3),e.handAbs[t6].set(-f6*(b3.halfWidth-0.01),b3.deckY+0.05,0).applyMatrix4(_6),e.handAbsW[t6]=S6*j,e.elbow[t6].set(L7*0.6,-0.3,-0.6);else e.handP[t6].set(L7*0.4,w7(0,0.2,S6),-0.06),e.elbow[t6].set(0,-1,-0.4)}},y=(e)=>{let f6=$6.sgn,W6=$6.st.rider.poseTime,z6=Math.max(0,-E6(0,0)),S6=s6(0.45,0.02,z6)*s6(0.08,0.4,W6),d6=s6(2,3,W6)*S6,t6=1-0.85*S6,L7=0.025*Math.sin($6.time*2.2),_7=Math.max(0.3-$6.depth,-0.42)+L7;e.hip.set(0,w7(w7(w7(0.8,0.45,s6(0,0.3,W6)),0.1+L7,S6),_7,d6),0.1*S6),n3(e.hipQ,-f6*0.5*Math.min(W6*2,1)*(1-d6),w7(w7(Math.min(W6*5.5,1.7),1.48,S6),-0.15,d6),0.7*Math.sin(W6*3.2)*(1-S6)),e.spPitch=0.3*Math.sin(W6*9)*t6-0.25*S6*(1-d6)+0.3*d6,e.spTwist=0.4*Math.sin(W6*7+1)*t6,e.headPitch=-0.45*S6*(1-d6)+0.1*d6,e.headYaw=0.5*d6*Math.sin($6.time*1.1);for(let q7=0;q7<2;q7++){let j7=q7===I3?1:-1;e.handP[q7].set(j7*(0.36+0.08*S6),0.22+0.2*Math.sin(W6*17+q7*2)*t6+0.1*S6,0.15+0.2*Math.cos(W6*13+q7)*t6),e.handP[q7].lerp(J7.set(j7*0.36,-0.3+0.03*Math.sin($6.time*2.6+q7*2),0.26),d6),e.elbow[q7].set(j7*0.4,-0.6,-0.6),J7.set(j7*0.13,-0.66+0.14*Math.sin(W6*15+q7*3)*t6,0.1+0.3*Math.cos(W6*11+q7*3)*t6-0.12*S6),J7.lerp(l3.set(j7*0.2,-0.36,0.5),d6),e.footP[q7].copy(J7.applyQuaternion(e.hipQ)).add(e.hip),e.footQ[q7].copy(e.hipQ).multiply(n3(L3,j7*0.3*d6,w7(0.7,0.2,d6),0)),e.knee[q7].set(j7*(0.2+0.5*d6),0.6*d6,1).applyQuaternion(e.hipQ)}e.planted=0},Z6=(e)=>{let{sgn:f6,front:W6}=$6;e.hip.set(0,0.98,0),n3(e.hipQ,-f6*0.55,0.12,0),e.spPitch=0.05,e.spTwist=f6*0.25,e.headYaw=f6*0.3,e.headPitch=0.25;for(let z6=0;z6<2;z6++){let S6=z6===I3?1:-1,d6=z6===W6;if(d6)e.handP[z6].set(S6*0.3,-0.16,0.3);else e.handP[z6].set(S6*0.42,-0.1,-0.16);if(e.elbow[z6].set(S6*0.3,-1,-0.6),d6)J7.set(S6*0.1,-0.62,0.42);else J7.set(S6*0.1,-0.5,-0.4);e.footP[z6].copy(J7.applyQuaternion(L3.setFromAxisAngle(ZD,-f6*0.25))).add(e.hip),n3(e.footQ[z6],-f6*0.5,d6?0.25:1,0),e.knee[z6].set(0,0,1)}e.planted=0},F6=(e)=>{let f6=$6.st.rider,W6=Math.hypot(f6.vel.x,f6.vel.z),z6=T6(W6/8,0,1),S6=1-s6(0.3,1.6,W6),d6=f6.stride,t6=Math.cos(QD*d6),L7=Math.sin(QD*d6),_7=P,q7=0.36;for(let G7=0;G7<2;G7++){let P7=G7===I3?1:-1,i6=HW(d6+(G7===I3?0:0.5)),H7,T7,I7;if(i6<0.36){let z7=i6/0.36,o7=w7(0.36,-0.5,z7);if(I7=z7<0.15?w7(-0.2,0,z7/0.15):s6(0.5,1,z7),I7>0)H7=r6.ankleH*Math.cos(I7)+0.13*Math.sin(I7),T7=o7+0.13+r6.ankleH*Math.sin(I7)-0.13*Math.cos(I7);else H7=r6.ankleH+0.02*-I7*5,T7=o7}else{let z7=(i6-0.36)/0.64;T7=Y1(-0.377,-0.62,0.52,0.36,z7),H7=Y1(0.15,0.25+0.42*z6,0.26+0.22*z6,0.095,z7),I7=w7(1,-0.2,s6(0.2,1,z7))}e.footP[G7].set(P7*0.07,w7(H7,r6.ankleH,S6),w7(T7,0,S6)).lerp(J7.set(P7*0.1,r6.ankleH,0),S6),n3(e.footQ[G7],P7*0.12*S6,I7*(1-S6),0),e.knee[G7].set(P7*0.06,0.1,1)}let j7=w7(r6.hipsY-0.06-0.02*z6+0.03*z6*Math.cos(2*QD*d6+0.9),r6.hipsY-0.02,S6)-0.1*_7;e.hip.set(0.012*L7*z6,j7,0.03);let F7=-0.13*z6*t6*(1-S6);n3(e.hipQ,F7,(0.12+0.13*z6)*(1-S6)+0.25*_7,0.05*z6*L7*(1-S6)),e.spPitch=(0.1+0.13*z6)*(1-S6)+0.5*_7,e.spTwist=0.3*z6*t6*(1-S6)-0.25*_7,e.spRoll=-0.04*z6*L7,e.headYaw=-0.5*(e.spTwist+F7),e.headPitch=-(0.18+0.2*z6)*(1-S6)-0.35*_7;let A7=0.5-0.5*t6;e.handP[I3].set(0.05,-0.36,-0.2).lerp(J7.set(-0.05,-0.2,0.27),A7).lerp(J7.set(0.07,-0.5,0.03),S6),e.handP[I3].lerp(J7.set(0.16,-0.4,-0.14),_7),e.elbow[I3].set(0.3,-0.4-0.3*_7,-1),e.handP[g5].set(-0.05,-0.36,-0.2).lerp(J7.set(0.05,-0.2,0.27),1-A7).lerp(J7.set(-0.07,-0.5,0.03),S6),e.handP[g5].lerp(J7.set(-0.04,-0.36,0.44),_7),e.elbow[g5].set(-0.5,-0.4,-1),m6.set(x2[0],x2[1],x2[2]).applyQuaternion(L3.setFromAxisAngle(ZD,F7*0.5)).add(e.hip),m6.y+=0.012*Math.cos(2*QD*d6)*z6,n3(g6,x2[3]+0.03*L7*z6,x2[4]+0.03*t6*z6,x2[5]+0.03*L7*z6),J7.set(b3.halfWidth-0.03,b3.y0,0.04).applyQuaternion(g6),l3.set(-(b3.halfWidth-0.03),b3.y0,0.04).applyQuaternion(g6),e.handAbs[g5].copy(J7.y<l3.y?J7:l3).add(m6),e.handAbs[g5].y+=0.06,e.handAbs[g5].x-=0.02,e.handAbsW[g5]=w,e.planted=0},h6=[F6,R6,K6,y,s],D6=new c,P6=new c,H6=new c,u6=new c,j6=new c,v=new c7,S=new c7,t=new c7,U6=new c7,L6=new c7,I6=new c,V6=new c,J6=new c,o=new c,Q6=new c,m=new c,M6=new c,Y6=new c7,X6=(e)=>{if(!$)return;let f6=$.bones,W6=(z6,S6,d6)=>{let t6=f6[z6];t6.position.copy(S6),t6.quaternion.copy(d6)};if(e.planted>0.5)for(let z6=0;z6<3;z6++)for(let S6=0;S6<2;S6++){D6.set((S6===I3?1:-1)*r6.hipX,-r6.hipDown,0).applyQuaternion(e.hipQ).add(e.hip),J7.copy(e.footP[S6]).sub(D6);let d6=J7.length();if(d6>LX)e.hip.addScaledVector(J7,(d6-LX)/d6)}W6(V7.hips,e.hip,e.hipQ),P6.set(0,r6.spineUp,0).applyQuaternion(e.hipQ).add(e.hip),v.copy(e.hipQ).multiply(n3(L3,e.spTwist*0.35,e.spPitch*0.45,e.spRoll*0.5)),W6(V7.spine,P6,v),H6.set(0,r6.chestUp,0).applyQuaternion(v).add(P6),S.copy(v).multiply(n3(L3,e.spTwist*0.65,e.spPitch*0.55,e.spRoll*0.5)),W6(V7.chest,H6,S),u6.set(0,r6.neckUp,0).applyQuaternion(S).add(H6),t.copy(S).multiply(n3(L3,e.headYaw*0.4,e.headPitch*0.4,0)),W6(V7.neck,u6,t),j6.set(0,r6.headUp,0).applyQuaternion(t).add(u6),U6.copy(t).multiply(n3(L3,e.headYaw*0.6,e.headPitch*0.6,0)),W6(V7.head,j6,U6);for(let z6=0;z6<2;z6++){let S6=z6===I3?1:-1,d6=z6===I3?0:4,t6=z6===I3?0:3,L7=e.handP[z6];J2.copy(L7).add(p[z6]);let _7=T6((J2.y+0.1)/0.45,-0.15,1)*0.32;if(I6.set(S6*r6.clavX,r6.clavUp,0).applyQuaternion(S).add(H6),L6.copy(S).multiply(L3.setFromAxisAngle(X1,S6*_7)),W6(V7.clavL+d6,I6,L6),V6.set(S6*r6.shoulderX,r6.shoulderUp,0).applyQuaternion(L6).add(I6),J6.copy(J2).applyQuaternion(S).add(V6),e.handAbsW[z6]>0)J6.lerp(e.handAbs[z6],T6(e.handAbsW[z6],0,1));M6.copy(e.elbow[z6]).applyQuaternion(S),eK(V6,J6,r6.upperArm,r6.foreArm,M6,GW,o),_0(Y6,J7.copy(o).sub(V6),M6).multiply(tK[z6]),W6(V7.armL+d6,V6,Y6),_0(L3,J7.copy(J6).sub(o),M6).multiply(tK[z6]),W6(V7.foreL+d6,o,L3),W6(V7.elbowL+z6,o,Y6.slerp(L3,0.5)),W6(V7.handL+d6,J6,L3),D6.set(S6*r6.hipX,-r6.hipDown,0).applyQuaternion(e.hipQ).add(e.hip),m.copy(e.footP[z6]),M6.copy(e.knee[z6]),eK(D6,m,r6.thigh,r6.shin,M6,LX,Q6),_0(Y6,J7.copy(Q6).sub(D6),M6).multiply(rK),W6(V7.thighL+t6,D6,Y6),_0(L3,J7.copy(m).sub(Q6),M6).multiply(rK),W6(V7.shinL+t6,Q6,L3),W6(V7.kneeL+z6,Q6,Y6.slerp(L3,0.5)),W6(V7.footL+t6,m,e.footQ[z6])}},w6=new c,v6=new c,p6=new c,l6=new c,x6=(e)=>{if(!N||!$)return;if(N.visible=e,!e)return;let f6=N.geometry.getAttribute("position"),W6=N.geometry.getAttribute("normal"),z6=$6.front===I3?3:0,S6=J7.copy($.bones[V7.footL+z6].position);S6.y+=0.04,S6.applyMatrix4(G6);let d6=l3.set(b3.plug[0],b3.plug[1],b3.plug[2]).applyQuaternion(b6).add(O6),t6=S6.distanceTo(d6),L7=Math.max(0.04,(1.15-t6)*0.45),_7=J2.copy(S6).add(d6).multiplyScalar(0.5);_7.y=Math.max(Math.min(S6.y,d6.y)-L7,Math.min(S6.y,d6.y)-0.3,O6.y-0.02);let q7=w6,j7=v6,F7=p6,A7=l6;for(let G7=0;G7<K;G7++){let P7=G7/(K-1),i6=1-P7;if(q7.set(0,0,0).addScaledVector(S6,i6*i6).addScaledVector(_7,2*i6*P7).addScaledVector(d6,P7*P7),j7.set(0,0,0).addScaledVector(S6,-2*i6).addScaledVector(_7,2*i6-2*P7).addScaledVector(d6,2*P7).normalize(),F7.crossVectors(j7,ZD),F7.lengthSq()<0.000001)F7.set(1,0,0);F7.normalize(),A7.crossVectors(j7,F7);for(let H7=0;H7<M;H7++){let T7=H7/M*QD,I7=Math.cos(T7),z7=Math.sin(T7),o7=F7.x*I7+A7.x*z7,X3=F7.y*I7+A7.y*z7,E3=F7.z*I7+A7.z*z7,i3=G7*M+H7;f6.setXYZ(i3,q7.x+o7*0.006,q7.y+X3*0.006,q7.z+E3*0.006),W6.setXYZ(i3,o7,X3,E3)}}f6.needsUpdate=!0,W6.needsUpdate=!0};return{name:"rider",init(e){D=e,k=e.water.sample(0,0,0),$=sK(),Y=oK(e.sky,Math.min(8,e.renderer.gl.capabilities.getMaxAnisotropy())),X.add($.mesh);let f6=new l7,W6=K*M;f6.setAttribute("position",new M3(new Float32Array(W6*3),3)),f6.setAttribute("normal",new M3(new Float32Array(W6*3),3));let z6=[];for(let S6=0;S6<K-1;S6++)for(let d6=0;d6<M;d6++){let t6=S6*M+d6,L7=S6*M+(d6+1)%M;z6.push(t6,t6+M,L7,L7,t6+M,L7+M)}f6.setIndex(z6),N=new g7(f6,new $5({color:1382428,roughness:0.5,side:W3})),N.frustumCulled=!1,N.castShadow=!1,e.scene.add(X,Y.mesh,N),J=!0,K5.valid=!1},update(e,f6){if(!D||!$||!Y)return;let{rider:W6,board:z6}=e,S6=f6.dt,d6=J;J=!1;for(let i6 of f6.events)if(i6.type==="reset")d6=!0;if($6.st=e,$6.time=f6.time,$6.sgn=W6.stance==="regular"?1:-1,$6.front=W6.stance==="regular"?I3:g5,$6.speedN=T6(z6.speed/12,0,1),$6.crouch=W6.crouch,$6.trim=z6.trim,W6.onBoard)b.set(z6.pos.x,z6.pos.y,z6.pos.z);else if(b.set(W6.pos.x,W6.pos.y,W6.pos.z),W6.pose==="wipeout")b.y=Math.max(b.y,D.water.heightAt(b.x,b.z,f6.time)-0.12);$6.depth=Math.max(0,D.water.heightAt(b.x,b.z,f6.time)-D.water.seabedAt(b.x,b.z));let t6=2*Math.atan2(W6.quat.y,W6.quat.w);n.setFromAxisAngle(ZD,t6),x.copy(n).invert(),G6.compose(b,n,l),A6.copy(G6).invert();let L7=z6.attach==="held",_7=ZW[W6.pose]??u3.run;if(d6){Q=B=10;for(let i6=0;i6<L.length;i6++)L[i6]=i6===_7?1:0;V=W6.pose==="jumpOn"?1:0,A=0,H=W6.pose==="stumble"?1:0,P=W6.pose==="throw"?1:0,w=L7?1:0,j=z6.airborne?1:0,T=z=0;for(let i6=0;i6<2;i6++)p[i6].set(0,0,0),a[i6].set(0,0,0);u=!1,i.set(0,0,0),d.set(0,0,0)}else{if(W6.onBoard&&!G){R.copy(O).sub(b).applyQuaternion(x),Q=0,Z=T6(0.16+R.length()/6,0.2,0.42);for(let i6=0;i6<L.length;i6++)L[i6]=i6===_7?1:0}if(!L7&&C)q.copy(O6),F.copy(b6),B=0}Q+=S6,B+=S6;let q7=(i6,H7,T7)=>d6?H7:$1(i6,H7,T7,S6);V=q7(V,W6.pose==="jumpOn"?1:0,9),A=q7(A,W6.pose==="land"?Math.sin(Math.PI*T6(W6.poseTime/0.4,0,1)):0,22),H=q7(H,Math.max(W6.pose==="stumble"?1:0,W6.onBoard?T6((z6.wobble??0)*1.6,0,1):0),8),P=q7(P,W6.pose==="throw"?1:0,18),w=q7(w,L7?1:0,30),D.water.sample(z6.pos.x,z6.pos.z,f6.time,k),_=q7(_,L7?0:0.03*s6(0.2,0.8,k.foam),10);let j7=z6.pos.y-k.height;if(j=q7(j,z6.airborne?s6(0.05,0.25,z6.airTime)*s6(0.25,0.8,j7):0,12),d6)f=z6.yaw;if(S6>0){let i6=z6.yaw-f;i6=Math.atan2(Math.sin(i6),Math.cos(i6)),z=$1(z,T6(i6/S6,-2,2)*(W6.onBoard?1:0),8,S6),f=z6.yaw}for(let i6=0;i6<L.length;i6++){let H7=i6===_7?1:0;L[i6]=q7(L[i6],H7,H7?D1[i6]:D1[_7])}if(!L7){if(O6.set(z6.pos.x,z6.pos.y,z6.pos.z),b6.set(z6.quat.x,z6.quat.y,z6.quat.z,z6.quat.w),j>0.001)b6.multiply(n3(L3,0,-0.24*j,$6.sgn*0.3*j));if(!z6.airborne)O6.y+=_;if(B<0.24){let i6=s6(0,0.24,B);J7.copy(q).addScaledVector(l3.set(W6.vel.x,0,W6.vel.z),B),O6.lerpVectors(J7,O6,i6),O6.y+=0.05*Math.sin(Math.PI*i6),b6.copy(L3.copy(F).slerp(b6,s6(0,0.7,i6)))}}_6.compose(O6,b6,l).premultiply(A6),c6.copy(x).multiply(b6),y6.set(0,1,0).applyQuaternion(c6);let F7=W6.onBoard&&!z6.airborne?T6(W6.lean,-1,1):0;if(d6)I=F7;else if(S6>0){let i6=Math.min(S6,0.03333333333333333);T+=(-(I-F7)*110-T*15)*i6,I+=T*i6}$6.lean=T6(I,-1.2,1.2),$6.toe=-$6.sgn*$6.lean,W.clear();let A7=0;for(let i6=0;i6<h6.length;i6++){let H7=L[i6];if(H7<0.002)continue;h6[i6](E[i6].clear()),W.add(E[i6],H7),A7+=H7}if(W.finish(),A7>0&&Math.abs(A7-1)>0.0001){let i6=1/A7;W.hip.multiplyScalar(i6),W.spPitch*=i6,W.spRoll*=i6,W.spTwist*=i6,W.headYaw*=i6,W.headPitch*=i6,W.planted*=i6;for(let H7=0;H7<2;H7++)W.footP[H7].multiplyScalar(i6),W.knee[H7].multiplyScalar(i6),W.handP[H7].multiplyScalar(i6),W.elbow[H7].multiplyScalar(i6),W.handAbsW[H7]*=i6}if(Q<Z){let i6=Q/Z,H7=s6(0,1,i6),T7=J2.copy(R).multiplyScalar(1-H7);T7.y+=(0.16+0.06*R.length())*Math.sin(Math.PI*i6);let I7=new c().copy(T7),z7=1-s6(0,0.3,i6),o7=s6(0.4,1,i6),X3=E[u3.ride];if(R6(X3.clear()),W.clear(),z7>0.001){let E3=E[u3.run];F6(E3.clear()),E3.handAbsW[g5]=0,E3.shift(I7),W.add(E3,z7)}Z6(U.clear()),U.shift(I7),W.add(U,1-z7-o7),W.add(X3,o7),W.finish(),W.planted=o7>0.98?1:0}if(S6>0&&u){let i6=Math.min(S6,0.03333333333333333);if(J7.copy(K5.chest).sub(g).multiplyScalar(1/S6),l3.copy(J7).sub(i).multiplyScalar(1/S6),i.copy(J7),l3.lengthSq()>3600)l3.setLength(60);d.lerp(l3,1-Math.exp(-S6*18)),J7.copy(d).applyQuaternion(x).applyQuaternion(L3.copy(S).invert());for(let H7=0;H7<2;H7++){let T7=p[H7],I7=a[H7];if(I7.addScaledVector(T7,-130*i6).addScaledVector(I7,-13*i6).addScaledVector(J7,-0.9*i6),T7.addScaledVector(I7,i6),T7.lengthSq()>0.019600000000000003)T7.setLength(0.14)}}if(X6(W),L7)O6.copy(m6).applyMatrix4(G6),b6.copy(n).multiply(g6);if(X.position.copy(b),X.quaternion.copy(n),X.updateMatrixWorld(!0),Y.mesh.position.copy(O6),Y.mesh.quaternion.copy(b6),g.copy(K5.chest),K5.chest.copy(H6).applyMatrix4(G6),K5.hips.copy(W.hip).applyMatrix4(G6),!u||d6)g.copy(K5.chest);u=!0,K5.valid=!0,x6(W6.onBoard||W6.pose==="wipeout");let G7=D.renderer.sunDirection;$.uniforms.uSunView.value.set(G7.x,G7.y,G7.z).transformDirection(D.camera.matrixWorldInverse);let P7=D.renderer.sun;$.uniforms.uRimColor.value.copy(P7.color).multiplyScalar(P7.intensity*0.42),$.uniforms.uGoofy.value=$6.sgn<0?1:0,$.uniforms.uTime.value=f6.time,$.uniforms.uFlutter.value=T6((W6.onBoard?z6.speed:Math.hypot(W6.vel.x,W6.vel.z))/11,0,1),G=W6.onBoard,C=L7,O.copy(b)},dispose(){if(D&&$&&Y&&N)D.scene.remove(X,Y.mesh,N),N.geometry.dispose(),N.material.dispose(),$.dispose(),Y.dispose();K5.valid=!1,D=null,$=null,Y=null,N=null}}}var BW={menu:"runup",runup:"runup",throw:"runup",mount:"chase",skim:"chase",wave:"wave",air:"air",wipeout:"chase",summary:"summary"},g4=(D)=>Math.atan2(Math.sin(D),Math.cos(D)),g2=(D,$)=>1-Math.exp(-D*$);function K1(){let D=null,$=null,Y=!0,X=0,N=new c,K=new c,M=new c,J=new c,L=new c,E=new c,U=Math.PI,W=4,G=1.5,C=A3.camera.fov,O=0,R=-1,Q=-1,Z,q=0,F=0,B=0,V=-10,A="chase",H=!1,P=0,w=-1,j=1,I=0,T=-1,_=1,k=null,z={az:Math.PI,dist:4,height:1.5,lookUp:0.9,lookAhead:3,fov:55,rate:4},f=(d,u)=>{let b=X<w?P*((w-X)/j):0;if(d>=b)P=d,j=Math.max(u,0.001),w=X+u},p=(d,u)=>{I=d,_=Math.max(u,0.001),T=X+u},a=(d,u,b)=>{let x=D.water.sample(d,u,b,Z),G6=x.height,A6=x.lip;if(A6&&A6.waveId>=0&&A6.strength>0.05&&u>A6.pos.z-0.7&&u<A6.crestZ+0.4)G6=Math.max(G6,A6.pos.y+0.15,A6.height);return G6},g=(d,u,b)=>{let{rider:n,board:x}=u,G6=n.onBoard?x.yaw:0;if(n.onBoard&&!x.airborne&&Math.abs(Math.sin(G6))>0.14&&Math.cos(G6)>-0.2)R=Math.sign(Math.sin(G6));if(d==="wave"){let O6=n.pos.z-2.2,b6=b.sample(n.pos.x+3.2,O6,u.t,Z).breaking+Z.foam*0.5,_6=b.sample(n.pos.x-3.2,O6,u.t,Z).breaking+Z.foam*0.5,c6=Math.abs(b6-_6)>0.3?b6<_6?1:-1:R;if(c6!==Q&&(Math.abs(b6-_6)>0.3||u.run.phaseTime<0.05))Q=c6}else if(d!=="air"||H)Q=R},i=(d,u,b)=>{let{rider:n,board:x,run:G6,score:A6}=u,O6=n.onBoard?T6(x.speed/12,0,1):0,b6=T6((A6.multiplier-1)/5+A6.flow*0.2,0,1),_6=n.onBoard?x.yaw:0,c6=A3.camera.fov,y6=0,m6=0;for(let g6 of b.waves(u.t))if(g6.crestZ>n.pos.z+1.5){y6=1-T6((g6.crestZ-n.pos.z-4)/30,0,1),m6=Math.min(g6.height,2.5);break}switch(d){case"runup":{let g6=x.attach==="free";z.az=Math.PI+0.05,z.dist=g6?3.1:3.6,z.height=g6?1.25:1.55,z.lookUp=0.92,z.lookAhead=3,z.fov=c6,z.rate=4;break}case"chase":{let g6=G6.phase==="wipeout",l=g4(_6);z.az=Math.PI+l*(0.45+0.55*s6(1,2.5,Math.abs(l)))+0.05*Math.cos(l),z.dist=2.65+0.8*O6+0.35*b6+(g6?0.6:0),z.height=1.2+0.15*O6+0.32*m6*y6,z.lookUp=g6?0.25:0.55+0.4*m6*y6,z.lookAhead=g6?0.5:3+3*y6,z.fov=c6+3*O6+7*O6*b6,z.rate=G6.phase==="mount"?5:3.2;break}case"wave":{let g6=Math.abs(Math.sin(_6)),l=T6(0.5+0.45*g6,0.5,0.95);z.az=Math.PI-Q*l,z.dist=3.9+0.6*O6+0.4*b6,z.height=1.45+0.15*O6,z.lookUp=0.7,z.lookAhead=1.2,z.fov=c6+2+6*O6*b6,z.rate=2.6;break}case"air":{let g6=x.pos.y-b.heightAt(x.pos.x,x.pos.z,u.t),l=Math.max(q,s6(0.9,1.6,g6)*s6(0.45,0.7,x.airTime));q=l,i(A,u,b),z.az=z.az+g4(Q*1.25-z.az)*l,z.dist=w7(z.dist,4.7,l),z.height=w7(z.height,-1.1,l),z.lookUp=w7(z.lookUp,0.3,l),z.lookAhead=w7(z.lookAhead,0,l),z.fov=w7(z.fov,c6+7,l),z.rate=w7(3.2,4.6,l),F=l;break}case"orbit":case"summary":{z.az=0.85-0.1*(d==="summary"?G6.phaseTime:u.t);let g6=!n.onBoard;z.dist=g6?3.5:4.3,z.height=g6?1.35:1.7,z.lookUp=g6?0.2:0.78,z.lookAhead=0,z.fov=c6-3,z.rate=1.8;break}}return _6};return{name:"camera",init(d){if(D=d,Y=!0,Z=d.water.sample(0,0,0),typeof location<"u"){let u=new URLSearchParams(location.search).get("cam");if(u){let b=u.split(",").map(Number);if(b.length>=3&&b.every(Number.isFinite))k=b}}},update(d,u){if(!D)return;X=u.time;let{water:b,camera:n}=D,x=u.dt;for(let m6 of u.events)if(m6.type==="reset")Y=!0;else if(m6.type==="land"){let g6=m6.grade;if(B>0.5)V=m6.t;f(g6==="perfect"?0.04:g6==="good"?0.06:g6==="sketchy"?0.1:0.15,g6==="perfect"?0.25:0.4),p(-2.5-3.5*s6(0.7,1.5,m6.airTime??0),0.35)}else if(m6.type==="wipeout")f(0.16,0.55);else if(m6.type==="launch")q=s6(0.7,1,2*m6.vel.y/9.81),p(2+3*q,0.4);else if(m6.type==="judgement"&&m6.what==="mount")f(m6.grade==="perfect"?0.02:0.045,0.22);let G6=$??BW[d.run.phase];if(G6==="chase"||G6==="wave")A=G6,q=0;if(B=F,F=0,H=Y,Y&&G6==="air")q=1;g(G6,d,b);let A6=i(G6,d,b);if(k)z.az=(k[0]??180)*Math.PI/180,z.height=k[1]??1.4,z.dist=k[2]??3,z.fov=k[3]??40,z.lookUp=k[4]??0.95,z.lookAhead=0;let O6=d.rider.onBoard?d.board.pos:d.rider.pos;if(K5.valid)M.set(K5.hips.x,O6.y,K5.hips.z);else M.set(O6.x,O6.y,O6.z);let b6=z.height;if(G6==="air"&&!k&&F>0){let m6=M.x+Math.sin(z.az)*z.dist,g6=M.z+Math.cos(z.az)*z.dist,l=Math.max(-0.85,b.heightAt(m6,g6,u.time)+1-M.y);b6=w7(z.height+1.1*F,l,F)}if(Y)N.copy(M),U=z.az,W=z.dist,G=b6,C=z.fov;else if(x>0){let m6=g2(14,x);N.x+=(M.x-N.x)*m6,N.z+=(M.z-N.z)*m6,N.y+=(M.y-N.y)*g2(G6==="air"?9:6,x);let g6=g2(z.rate,x);U=g4(U+g4(z.az-U)*g2(z.rate*(G6==="air"?1:0.3+0.7*s6(0.2,1.6,X-V)),x)),W+=(z.dist-W)*g6,G+=(b6-G)*g6,C+=(z.fov-C)*g2(3,x)}if(J.set(N.x+Math.sin(A6)*z.lookAhead,N.y+z.lookUp,N.z+Math.cos(A6)*z.lookAhead),Y)K.copy(J);else if(x>0)K.lerp(J,g2(7,x));L.set(N.x+Math.sin(U)*W,N.y+G,N.z+Math.cos(U)*W);let _6=a(L.x,L.z,u.time)+0.45-L.y;if(!k){let m6=N.y+0.9;for(let g6=1;g6<=5;g6++){let l=g6*0.15;E.set(w7(L.x,N.x,l),0,w7(L.z,N.z,l));let $6=a(E.x,E.z,u.time)+0.22;_6=Math.max(_6,($6-m6*l)/(1-l)-L.y)}}if(_6=Math.max(0,_6),Y)O=_6;else if(x>0)O+=(_6-O)*g2(_6>O?16:2.2,x);L.y+=Math.max(O,_6>O?w7(O,_6,0.5):O),L.y=Math.max(L.y,a(L.x,L.z,u.time)+0.3),Y=!1,n.position.copy(L);let c6=0;if(u.time<w){let m6=P*s6(0,1,(w-u.time)/j),g6=u.time;n.position.x+=(Math.sin(g6*61.3)+0.6*Math.sin(g6*127.1+1.3))*m6*0.6,n.position.y+=(Math.sin(g6*79.7+0.7)+0.6*Math.sin(g6*143.3+2.1))*m6*0.6,c6=Math.sin(g6*53.9+0.4)*m6*0.22}if(n.up.set(0,1,0),n.lookAt(K),c6!==0)n.rotateZ(c6);let y6=T6(C+(u.time<T?I*s6(0,1,(T-u.time)/_):0),25,85);if(Math.abs(n.fov-y6)>0.01)n.fov=y6,n.updateProjectionMatrix()},shake(d,u){f(d,u)},punchFov(d,u){p(d,u)},setMode(d){$=d},dispose(){D=null}}}var m2=1/A3.sim.hz,UW=new C7;function CW(){let D=(Y)=>Y.preventDefault(),$={passive:!1};for(let Y of["gesturestart","gesturechange","gestureend","contextmenu","dblclick","selectstart","dragstart"])document.addEventListener(Y,D,$);document.addEventListener("touchmove",D,$),document.addEventListener("touchstart",(Y)=>{if(!(Y.target instanceof HTMLElement&&Y.target.closest("button")))Y.preventDefault()},$)}async function FW(){let D=b8(location.search),$=document.getElementById("game"),Y=document.getElementById("hud");CW();let X=hY[D.quality??j8()],N=D.seed,K=A3.world.defaultSpot,M=a8(N,d8(N,K)),J={sample:0,lipAt:0};{let j6=M.sample.bind(M);M.sample=(S,t,U6,L6)=>{return J.sample++,j6(S,t,U6,L6)};let v=M.lipAt?.bind(M);if(v)M.lipAt=(S,t,U6,L6)=>{return J.lipAt++,v(S,t,U6,L6)}}let L={water:M,seed:N,spot:K},E=KK(L),U=E.state,W=D.autopilot?t8(L):MK($),G=[],C=0,O=!1,R=!1,Q=D.freeze?D.warmup:0,Z=!1,q=!0,F=[],B=0,V=[],A=structuredClone(U),H=structuredClone(U),P=()=>{A.t=U.t,Object.assign(A.board.pos,U.board.pos),Object.assign(A.board.quat,U.board.quat),Object.assign(A.rider.pos,U.rider.pos),Object.assign(A.rider.quat,U.rider.quat)},w=()=>{for(let j6 of U.events){G.push(j6);let v=z.eventCounts;if(v)v[j6.type]=(v[j6.type]??0)+1;if(j6.type==="phase")z.phaseLog.push({phase:j6.to,t:j6.t,frame:z.frame});else if(j6.type==="reset")P()}},j=VK($,X);if(D.dpr)j.setDprOverride?.(D.dpr);let I=x8(),T=0,_=0,k={sample:0,lipAt:0},z=h8(D,{getState:()=>U,setPhase(j6,v){if(E.setPhase(j6,v),w(),P(),C=0,z.ready=!1,D.freeze)Q=D.warmup;return new Promise((S)=>F.push(S))},setPaused:(j6)=>{O=j6},renderStats:()=>j.stats(),advance(j6){return B+=Math.max(0,Math.floor(j6)),B>0?new Promise((v)=>V.push(v)):Promise.resolve()}}),f=[],p={track(j6,v){return f.push(j6.catch((S)=>z.errors.push(`asset ${v??"?"}: ${String(S)}`))),j6}},a=kK(),g=gK(),i=K1(),d=[a,wK(),yK(),vK(),N1(),g,i],u={renderer:j,scene:j.scene,camera:j.camera,water:M,sky:a.shader,particles:g,quality:X,assets:p,seed:N},b={modules:{},firstFrame:0,ready:0},n=/[?&]gpu(sync)?=/.test(location.search),x=/[?&]gpusync=1/.test(location.search),G6=0,A6=new Uint8Array(4),O6=new Set((new URLSearchParams(location.search).get("hide")??"").split(",").filter(Boolean)),b6=[],_6=document.getElementById("boot"),c6=0;for(let j6 of d){_6?.style.setProperty("--p",`${Math.round(++c6/(d.length+2)*100)}%`),await new Promise((t)=>setTimeout(t,0));let v=performance.now(),S=new Set(j.scene.children);if(await j6.init(u),O6.has(j6.name)){for(let t of j.scene.children)if(!S.has(t))b6.push(t)}if(n)j.gl.getContext().readPixels(0,0,1,1,6408,5121,A6);b.modules[j6.name]=performance.now()-v}{let j6=performance.now();_6?.style.setProperty("--p","92%");let v=new Y3(1,1,{type:_3}),S=j.gl.getRenderTarget();j.gl.setRenderTarget(v);try{await j.gl.compileAsync(j.scene,j.camera)}catch{}j.gl.setRenderTarget(S),v.dispose(),b.modules.compile=performance.now()-j6}let y6=()=>Math.min(window.devicePixelRatio||1,j.quality.dprCap),g6=g8({maxDpr:y6,setDpr:(j6)=>j.setDprOverride?.(j6>=y6()-0.01?null:j6),tier:()=>X.tier,setTier:(j6)=>{if(j6===X.tier)return;X=hY[j6],u.quality=X,j.setQuality(X);for(let v of d)v.onQualityChange?.(X)}},{enabled:D.adapt!==!1&&!D.dpr&&!!j.setDprOverride,tierPinned:D.quality!==null}),l=PK();if(await l.init(Y),D.nohud)l.setVisible(!1);let $6=QK(),E6=ZK();if(document.fonts?.ready)p.track(document.fonts.ready,"fonts");if(U.t=D.t,D.phase)E.setPhase(D.phase,D.t);else E.restart(N);w(),A=structuredClone(U),H=structuredClone(U),l.onAction((j6)=>{switch(j6){case"pause":O=!0,$6.suspend();break;case"resume":O=!1,$6.resume();break;case"restart":case"skip":if(O)O=!1,$6.resume();E.restart(),w(),P(),C=0;break;default:break}});let r=()=>void $6.unlock();window.addEventListener("pointerup",r,{once:!0}),window.addEventListener("touchend",r,{once:!0});let q6=()=>q=!0;window.addEventListener("resize",q6),window.addEventListener("orientationchange",q6),window.visualViewport?.addEventListener("resize",q6),document.addEventListener("visibilitychange",()=>{if(document.hidden)$6.suspend();else if(!O)$6.resume();h6=performance.now(),C=0,g6.reset(),I.reset()}),window.addEventListener("pageshow",(j6)=>{if(!j6.persisted)return;h6=performance.now(),C=0,q=!0,g6.reset()}),j.onContextLost(()=>{R=!0,T++,$6.suspend()}),j.onContextRestored(()=>{R=!1,_++,q=!0,h6=performance.now(),C=0;for(let j6 of d)j6.onContextRestored?.();if(!O&&!document.hidden)$6.resume();g6.reset()});let R6=D.stats?m8():null,s=new C7;z.perf=()=>{let j6=j.gl.getDrawingBufferSize(s);return{tier:X.tier,dpr:j.gl.getPixelRatio(),width:j6.x,height:j6.y,adaptive:g6.status(),frame:{p50:I.interval(0.5),p95:I.interval(0.95),p99:I.interval(0.99),max:I.interval(1),mean:I.meanInterval(),n:I.count()},cpu:{p50:I.cpu(0.5),p95:I.cpu(0.95),mean:I.meanCpu()},gpu:j.gpuTimes?.()??null,waterCalls:{...k},contextLost:T,contextRestored:_,boot:b}},z.loseContext=async(j6=500)=>{let v=j.gl.getContext().getExtension("WEBGL_lose_context");if(!v)return!1;let S=z.frame;v.loseContext(),await new Promise((U6)=>setTimeout(U6,j6)),v.restoreContext();let t=performance.now();while(performance.now()-t<1e4)if(await new Promise((U6)=>setTimeout(U6,50)),!R&&z.frame>S+5)return!0;return!1};let K6=-1,y=()=>{if(K6===f.length)return;let j6=f.length;K6=j6,Z=!1,Promise.all(f).then(()=>{if(f.length===j6)Z=!0;else y()})},Z6={frame:0,time:U.t,dt:0,alpha:1,events:G,frozen:D.freeze,paused:!1,width:1,height:1,dpr:1},F6=Z6,h6=performance.now(),D6=0,P6=h6;function H6(){P(),E.step(m2,W.poll(U.t,U)),w()}function u6(j6){requestAnimationFrame(u6);let v=j6-h6,S=Math.min(v/1000,0.1);if(h6=j6,R)return;let t=performance.now();if(J.sample=0,J.lipAt=0,q)q=!1,j.resize();y();let U6=0,L6=1;if(D.freeze){if(Q>0)U6=m2}else if(!O){U6=(D.manual?B>0?m2:0:S)*D.timescale*U.timeScale,C+=U6;let o=0,Q6=A3.sim.maxSteps*Math.ceil(D.timescale);while(C>=m2&&o<Q6)H6(),C-=m2,o++;if(C>=m2)C=0;L6=C/m2}y8(A,U,D.freeze||O?1:L6,H);let I6=j.gl.getDrawingBufferSize(UW);F6.frame=z.frame,F6.time=H.t,F6.dt=U6,F6.alpha=L6,F6.events=G,F6.paused=O,F6.dpr=j.gl.getPixelRatio(),F6.width=I6.x/F6.dpr,F6.height=I6.y/F6.dpr,M.updateUniforms(Z6.time);for(let J6 of d)J6.update(H,Z6);for(let J6 of b6)J6.visible=!1;if(l.update(H,Z6),$6.update(H,Z6),E6.update(H,Z6),j.render(Z6,H.rider.pos),x){let J6=performance.now();j.gl.getContext().readPixels(0,0,1,1,6408,5121,A6),G6=performance.now()-J6}if(G=[],z.frame++,B>0&&--B===0){let J6=V;V=[];for(let o of J6)o()}if(D6++,j6-P6>=1000)z.fps=D6*1000/(j6-P6),D6=0,P6=j6;k.sample=J.sample,k.lipAt=J.lipAt;let V6=performance.now()-t-G6;if(I.push(v,V6),z.perfLog?.push(v,V6,G6),!b.firstFrame)b.firstFrame=j6;if(!O&&!D.freeze)g6.frame(v);if(R6){let J6=j.stats();R6.update({fps:z.fps,frame:z.frame,stats:I,tier:X.tier,dpr:F6.dpr,width:I6.x,height:I6.y,adaptive:g6.status(),...J6,gpu:j.gpuTimes?.()??null,phase:`${H.run.phase} t=${H.t.toFixed(1)}`,extra:`water ${J.sample}/${J.lipAt}`})}if(D.freeze&&Q>0)Q--;else if(!z.ready&&Z){if(z.ready=!0,!b.ready)b.ready=performance.now();_6?.remove(),OW();let J6=F;F=[];for(let o of J6)o()}}requestAnimationFrame(u6)}function OW(){if(!document.querySelector('meta[name="skim-sw"]')||!("serviceWorker"in navigator))return;if(location.protocol!=="https:"&&location.hostname!=="localhost"&&location.hostname!=="127.0.0.1")return;navigator.serviceWorker.register("./sw.js").catch(()=>{})}FW().catch((D)=>{let $=String(D?.stack??D);console.error($),document.getElementById("boot")?.remove();let Y=document.getElementById("fatal");if(Y)Y.textContent=/WebGL2/i.test($)?`Skimline needs WebGL 2 (iOS 15+ Safari, current Chrome/Firefox/Edge).

`+$:$});

//# debugId=943DD6B60A0E0F4264756E2164756E21
//# sourceMappingURL=chunk-tmw3xq9g.js.map
